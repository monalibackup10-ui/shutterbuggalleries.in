/* Shutterbug Galleries – website editor.
 *
 * A small editor made for this website. It reads and saves the files in
 * content/ through the GitHub API, using the owner's GitHub access key
 * (kept only in this browser). One "Publish" makes one commit; a GitHub
 * Action then rebuilds the pages (build/build.py) and Hostinger and GitHub
 * Pages publish them.
 */
(function () {
  "use strict";

  var OWNER = "monalibackup10-ui", REPO = "shutterbuggalleries.in", BRANCH = "main";
  var API = "https://api.github.com/repos/" + OWNER + "/" + REPO;
  var RAW = "https://raw.githubusercontent.com/" + OWNER + "/" + REPO + "/" + BRANCH + "/";
  var KEY_URL = "https://github.com/settings/personal-access-tokens/new?name=Shutterbug+website+editor" +
    "&description=Lets+the+website+editor+save+photos+and+posts&target_name=" + OWNER + "&expires_in=366&contents=write";
  var CATS = [["wedding", "Wedding"], ["bride", "Bride"], ["baarat", "Baarat"], ["haldi", "Haldi"],
              ["sangeet", "Sangeet & Engagement"], ["pre-wedding", "Pre-wedding"]];
  var CAT_LABEL = {}; CATS.forEach(function (c) { CAT_LABEL[c[0]] = c[1]; });
  var TOKEN_KEY = "sbg-editor-key";

  var token = localStorage.getItem(TOKEN_KEY) || "";
  var app = document.getElementById("app");

  /* ---------- Data ---------- */
  var M = null;            // the content being edited
  var ORIG = {};           // path -> text as loaded (to find what changed)
  var UPLOADS = {};        // path -> { b64, url } new photos waiting to be published
  var PATHS = {};          // every file in the repository
  var view = { tab: "photos", cat: null, post: null, previewing: false };
  var busy = false;

  /* ---------- Small helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function slug(s) {
    return String(s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  }
  function today() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function toast(msg) {
    var t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200);
  }
  function clean(p) { return String(p || "").replace(/^\/+/, ""); }
  function thumb(path) {
    path = clean(path);
    if (UPLOADS[path]) return UPLOADS[path].url;
    return "../" + path.replace(/\.[^./]+$/, "") + "-1000.jpg";
  }
  function imgTag(path, alt) {
    path = clean(path);
    return '<img src="' + esc(thumb(path)) + '" alt="' + esc(alt || "") + '" loading="lazy" data-raw="' + esc(RAW + path) + '">';
  }
  // If the small website copy of a photo doesn't exist yet, show the original.
  document.addEventListener("error", function (e) {
    var el = e.target;
    if (el.tagName === "IMG" && el.dataset.raw && el.src !== el.dataset.raw) el.src = el.dataset.raw;
  }, true);

  /* ---------- GitHub API ---------- */
  function gh(path, opt) {
    opt = opt || {};
    var headers = { "Authorization": "Bearer " + token, "X-GitHub-Api-Version": "2022-11-28",
                    "Accept": opt.raw ? "application/vnd.github.raw+json" : "application/vnd.github+json" };
    if (opt.body) headers["Content-Type"] = "application/json";
    return fetch(path.indexOf("https://") === 0 ? path : API + path, {
      method: opt.method || "GET", headers: headers, cache: "no-store",
      body: opt.body ? JSON.stringify(opt.body) : undefined
    }).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) {
          var msg = t; try { msg = JSON.parse(t).message; } catch (e) {}
          var err = new Error(msg || ("GitHub said " + r.status)); err.status = r.status; throw err;
        });
      }
      if (r.status === 204) return null;
      return opt.raw ? r.text() : r.json();
    });
  }

  /* Check the key and explain exactly what to fix. */
  function checkKey() {
    return gh("https://api.github.com/user").catch(function (e) {
      if (e.status === 401) throw friendly("This key doesn’t work.", [
        "It may have been copied with a missing character, or it has expired.",
        "Make a new key with the button below and paste it again."]);
      throw e;
    }).then(function () {
      return gh("").catch(function (e) {
        if (e.status === 404 || e.status === 403) throw friendly("This key can’t see the website’s files.", [
          "On GitHub open the key and press Edit.",
          "Under “Repository access” choose “Only select repositories” and pick shutterbuggalleries.in.",
          "Press Update, then try again here."]);
        throw e;
      });
    }).then(function () {
      // A harmless test write: stores a tiny piece of data that no page uses.
      return gh("/git/blobs", { method: "POST", body: { content: "editor key check", encoding: "utf-8" } }).catch(function (e) {
        if (e.status === 403 || e.status === 404) throw friendly("This key can read the website but isn’t allowed to save.", [
          "On GitHub open the key and press Edit.",
          "Under “Permissions”, find “Contents” and change “Read-only” to “Read and write”.",
          "Press Update, then try again here."]);
        throw e;
      });
    });
  }
  function friendly(title, steps) { var e = new Error(title); e.steps = steps; return e; }

  /* ---------- Load ---------- */
  function parseFrontMatter(text) {
    var m = /^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/.exec(text);
    var fm = {}, body = text;
    if (m) {
      body = m[2];
      m[1].split("\n").forEach(function (line) {
        var mm = /^([A-Za-z_]+):\s?(.*)$/.exec(line);
        if (!mm) return;
        var v = mm[2].trim();
        if (v.charAt(0) === '"') { try { v = JSON.parse(v); } catch (e) { v = v.slice(1, -1); } }
        else if (v.charAt(0) === "'") v = v.slice(1, -1).replace(/''/g, "'");
        else if (v === "true") v = true; else if (v === "false") v = false;
        fm[mm[1]] = v;
      });
    }
    return { fm: fm, body: body.replace(/^\n+/, "") };
  }

  function load() {
    app.innerHTML = '<p class="loading">Opening your website…</p>';
    return gh("/git/trees/" + BRANCH + "?recursive=1").then(function (tree) {
      PATHS = {};
      tree.tree.forEach(function (t) { if (t.type === "blob") PATHS[t.path] = true; });
      var get = function (p) { return gh("/contents/" + p.split("/").map(encodeURIComponent).join("/") + "?ref=" + BRANCH, { raw: true }); };
      var jobs = [];
      var data = { portfolio: {}, posts: [] };
      CATS.forEach(function (c) {
        var p = "content/portfolio/" + c[0] + ".json";
        jobs.push(PATHS[p] ? get(p).then(function (t) { data.portfolio[c[0]] = (JSON.parse(t).photos || []).filter(Boolean); })
                           : Promise.resolve(data.portfolio[c[0]] = []));
      });
      jobs.push(get("content/testimonials.json").then(function (t) { data.testimonials = JSON.parse(t).testimonials || []; }));
      jobs.push(get("content/settings.json").then(function (t) { data.settings = JSON.parse(t); }));
      Object.keys(PATHS).filter(function (p) { return /^content\/journal\/[^/]+\.md$/.test(p); }).forEach(function (p) {
        jobs.push(get(p).then(function (t) {
          var r = parseFrontMatter(t), f = r.fm;
          data.posts.push({ path: p, title: f.title || "", date: String(f.date || today()).slice(0, 10), category: f.category || "",
            cover: f.cover || "", cover_description: f.cover_description || "", excerpt: f.excerpt || "",
            author: f.author || "Sankesh Rawal", draft: !!f.draft, body: r.body });
        }));
      });
      return Promise.all(jobs).then(function () {
        M = data;
        sortPosts();
        ORIG = files();
        UPLOADS = {};
      });
    });
  }
  function sortPosts() { M.posts.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; }); }

  /* ---------- Turning the content back into files ---------- */
  function q(s) { return JSON.stringify(String(s == null ? "" : s)); }
  function postText(p) {
    var t = "---\ntitle: " + q(p.title) + "\ndate: " + (p.date || today()) + "\ncategory: " + q(p.category) + "\n";
    if (p.cover) t += "cover: " + q(clean(p.cover)) + "\n";
    if (p.cover_description) t += "cover_description: " + q(p.cover_description) + "\n";
    t += "excerpt: " + q(p.excerpt) + "\nauthor: " + q(p.author || "Sankesh Rawal") + "\n";
    if (p.draft) t += "draft: true\n";
    return t + "---\n" + String(p.body || "").replace(/\s+$/, "") + "\n";
  }
  function files() {
    var out = {};
    CATS.forEach(function (c) {
      out["content/portfolio/" + c[0] + ".json"] = JSON.stringify({ photos: M.portfolio[c[0]] }, null, 2) + "\n";
    });
    out["content/testimonials.json"] = JSON.stringify({ testimonials: M.testimonials }, null, 2) + "\n";
    out["content/settings.json"] = JSON.stringify(M.settings, null, 2) + "\n";
    M.posts.forEach(function (p) { out[p.path] = postText(p); });
    return out;
  }
  function changes() {
    var now = files(), changed = [], deleted = [];
    Object.keys(now).forEach(function (p) { if (now[p] !== ORIG[p]) changed.push(p); });
    Object.keys(ORIG).forEach(function (p) { if (!(p in now)) deleted.push(p); });
    var uploads = Object.keys(UPLOADS).filter(function (u) { return JSON.stringify(now).indexOf(u) !== -1; });
    return { now: now, changed: changed, deleted: deleted, uploads: uploads };
  }
  function describe(p) {
    var m = /^content\/portfolio\/(.+)\.json$/.exec(p);
    if (m) return (CAT_LABEL[m[1]] || m[1]) + " photos";
    if (p === "content/testimonials.json") return "Testimonials";
    if (p === "content/settings.json") return "Contact details";
    var post = M.posts.filter(function (x) { return x.path === p; })[0];
    return "Post: " + (post ? post.title.replace(/\*/g, "") : p.replace(/^.*\//, "").replace(/\.md$/, ""));
  }

  /* ---------- Photos: make them web-sized in the browser ---------- */
  function prepareImage(file) {
    var open = window.createImageBitmap ? createImageBitmap(file, { imageOrientation: "from-image" }) : Promise.reject();
    return open.catch(function () {
      throw new Error("“" + file.name + "” can’t be opened. Please use a JPEG or PNG photo. " +
        "(On iPhone: Settings → Camera → Formats → Most Compatible.)");
    }).then(function (bmp) {
      var s = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
      var w = Math.round(bmp.width * s), h = Math.round(bmp.height * s);
      var cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      var cx = cv.getContext("2d"); cx.imageSmoothingQuality = "high"; cx.drawImage(bmp, 0, 0, w, h);
      return new Promise(function (res) { cv.toBlob(res, "image/jpeg", 0.86); });
    }).then(function (blob) {
      return new Promise(function (res) {
        var fr = new FileReader();
        fr.onload = function () { res({ b64: String(fr.result).split(",")[1], url: URL.createObjectURL(blob) }); };
        fr.readAsDataURL(blob);
      });
    });
  }
  function uploadPath(name) {
    var base = (slug(String(name).replace(/\.[^.]+$/, "")) || "photo").replace(/-1000$/, "").slice(0, 40), p;
    do { p = "photos/uploads/" + base + "-" + Math.random().toString(36).slice(2, 6) + ".jpg"; }
    while (PATHS[p] || UPLOADS[p]);
    return p;
  }
  function titleFrom(name, fallback) {
    var t = String(name).replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
    if (!/[a-z]{3}/i.test(t) || /\d{3,}/.test(t) || /^(img|dsc|dji|pxl|vid|wa|image|photo|screenshot)\b/i.test(t)) return fallback;
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  function addFiles(list, onEach) {
    var arr = Array.prototype.slice.call(list).filter(function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name); });
    if (!arr.length) return Promise.resolve(0);
    var done = 0, errors = [];
    showWorking("Preparing " + arr.length + (arr.length === 1 ? " photo…" : " photos…"));
    return arr.reduce(function (chain, f) {
      return chain.then(function () {
        return prepareImage(f).then(function (r) {
          var p = uploadPath(f.name); UPLOADS[p] = r; onEach(p, f); done++;
        }).catch(function (e) { errors.push(e.message); });
      });
    }, Promise.resolve()).then(function () {
      hideWorking();
      if (errors.length) alert(errors.join("\n\n"));
      return done;
    });
  }
  function showWorking(msg) {
    var w = $("#working"); if (!w) { w = document.createElement("div"); w.id = "working"; w.className = "toast"; document.body.appendChild(w); }
    w.textContent = msg;
  }
  function hideWorking() { var w = $("#working"); if (w) w.remove(); }

  /* ---------- Screens ---------- */
  function signIn(error) {
    app.innerHTML = '<div class="signin">' +
      '<p class="muted small" style="letter-spacing:.25em;text-transform:uppercase">Shutterbug Galleries</p>' +
      '<h1>Website editor</h1>' +
      '<p>Add photos, write journal posts and change testimonials, all without touching code. ' +
      'To keep the website safe, the editor needs a private key from GitHub (the place where the website is stored). You only do this once on each device.</p>' +
      (error ? '<div class="note bad"><b>' + esc(error.message) + '</b>' + (error.steps ? '<ol>' + error.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ol>' : "") + '</div>' : "") +
      '<ol class="steps">' +
      '<li><b>Open the key page on GitHub</b><br><span class="muted">Sign in as <b>' + OWNER + '</b> if GitHub asks.</span><br>' +
      '<a class="btn gold" style="margin-top:.7rem" href="' + KEY_URL + '" target="_blank" rel="noopener">Create my key on GitHub ↗</a></li>' +
      '<li><b>Check three settings</b> (some may already be filled in):<br>' +
      '• Repository access: <span class="choice">Only select repositories</span> → <span class="choice">shutterbuggalleries.in</span><br>' +
      '• Permissions → Contents: <span class="choice">Read and write</span><br>' +
      '• Expiration: <span class="choice">1 year</span> (you’ll make a new key next year)</li>' +
      '<li><b>Press “Generate token”, copy the key</b> (it starts with <code>github_pat_</code>) and paste it here:' +
      '<form id="keyform" style="margin-top:.7rem;display:flex;gap:.6rem;flex-wrap:wrap">' +
      '<input class="input" id="key" type="password" autocomplete="off" placeholder="Paste your key here" style="flex:1;min-width:240px" value="">' +
      '<button class="btn big" type="submit">Connect</button></form>' +
      '<p class="small muted">The key stays only in this browser. Never share it: anyone with it can change the website.</p></li>' +
      '</ol></div>';
    $("#keyform").addEventListener("submit", function (e) {
      e.preventDefault();
      var k = $("#key").value.trim();
      if (!k) return;
      token = k;
      var btn = $("#keyform button"); btn.disabled = true; btn.textContent = "Checking…";
      checkKey().then(function () {
        localStorage.setItem(TOKEN_KEY, token);
        return start();
      }).catch(function (err) {
        token = ""; signIn(err.steps ? err : friendly("Couldn’t connect to GitHub.", ["Check your internet connection and try again.", "Details: " + err.message]));
      });
    });
  }

  function start() {
    return load().then(render).catch(function (e) {
      if (e.status === 401) { localStorage.removeItem(TOKEN_KEY); token = ""; signIn(friendly("Your key has expired or was removed.", ["Make a new key below and paste it."])); return; }
      app.innerHTML = '<div class="signin"><div class="note bad"><b>Couldn’t open the website files.</b>' + esc(e.message) +
        '</div><button class="btn" onclick="location.reload()">Try again</button></div>';
    });
  }

  function shell(inner) {
    var tabs = [["photos", "Photos"], ["journal", "Journal"], ["kind", "Testimonials"], ["contact", "Contact details"]];
    return '<header class="top"><div class="wrap">' +
      '<div class="brand">Shutterbug<small>Website editor</small></div>' +
      '<a class="link" href="../" target="_blank" rel="noopener">View website ↗</a>' +
      '<button class="link" id="signout" type="button">Sign out</button>' +
      '</div><div class="wrap"><nav class="tabs" aria-label="Sections">' +
      tabs.map(function (t) { return '<button class="tab" type="button" data-tab="' + t[0] + '"' + (view.tab === t[0] ? ' aria-current="page"' : "") + '>' + t[1] + '</button>'; }).join("") +
      '</nav></div></header><main><div class="wrap">' + inner + '</div></main>' +
      '<div class="bar" id="bar"><div class="wrap"><p id="barText"></p>' +
      '<button class="btn light" id="discard" type="button">Undo all changes</button>' +
      '<button class="btn gold big" id="publish" type="button">Publish to website</button></div></div>';
  }

  function render() {
    var html;
    if (view.tab === "photos") html = view.cat ? chapterView() : chaptersView();
    else if (view.tab === "journal") html = view.post !== null ? postView() : journalView();
    else if (view.tab === "kind") html = kindView();
    else html = contactView();
    app.innerHTML = shell((window.__status || "") + html);
    bind();
    updateBar();
  }

  function chaptersView() {
    return '<div class="page-head"><div><h1>Photos</h1><p class="muted">Choose a chapter to add, remove or reorder its photos.</p></div></div>' +
      '<div class="chapters">' + CATS.map(function (c) {
        var list = M.portfolio[c[0]], first = list[0], ch = changes().changed.indexOf("content/portfolio/" + c[0] + ".json") !== -1;
        return '<button class="chapter" type="button" data-cat="' + c[0] + '">' + (first ? imgTag(first.image, "") : "") +
          (ch ? '<i class="dot">Not published yet</i>' : "") +
          '<span><b>' + esc(c[1]) + '</b><em>' + list.length + (list.length === 1 ? " photo" : " photos") + '</em></span></button>';
      }).join("") + '</div>';
  }

  function chapterView() {
    var c = view.cat, list = M.portfolio[c];
    return '<button class="back" type="button" data-back>← All chapters</button>' +
      '<div class="page-head"><div><h1>' + esc(CAT_LABEL[c]) + '</h1><p class="muted">The first photo is shown first on the website. ' +
      'Drag photos to change the order (or use the arrows). Give each photo a short title.</p></div></div>' +
      '<label class="drop" id="drop"><input type="file" id="files" accept="image/*" multiple hidden>' +
      '<span class="plus">+</span><strong>Add photos</strong><span class="muted">Drop photos here, or click to choose. You can pick many at once.</span></label>' +
      (list.length ? '<div class="grid" id="grid">' + list.map(function (it, i) {
        var isNew = !!UPLOADS[clean(it.image)];
        return '<div class="tile" draggable="true" data-i="' + i + '">' +
          '<div class="pic">' + imgTag(it.image, it.title) + '<span class="num">' + (i + 1) + '</span>' + (isNew ? '<span class="new">New</span>' : "") + '</div>' +
          '<div class="body"><input class="title" data-title="' + i + '" value="' + esc(it.title) + '" placeholder="Title, e.g. Petals at night" aria-label="Title of photo ' + (i + 1) + '">' +
          '<div class="row"><button class="icon-btn" type="button" data-move="' + i + '" data-d="-1" aria-label="Move earlier"' + (i === 0 ? " disabled" : "") + '>←</button>' +
          '<button class="icon-btn" type="button" data-move="' + i + '" data-d="1" aria-label="Move later"' + (i === list.length - 1 ? " disabled" : "") + '>→</button>' +
          '<span class="grow"></span><button class="edit" type="button" data-edit="' + i + '">More…</button>' +
          '<button class="icon-btn danger" type="button" data-del="' + i + '" aria-label="Remove photo">✕</button></div></div></div>';
      }).join("") + '</div>' : '<p class="muted">No photos in this chapter yet.</p>');
  }

  function journalView() {
    return '<div class="page-head"><div><h1>Journal</h1><p class="muted">The newest post (by date) is shown first. The three newest also appear on the home page.</p></div>' +
      '<button class="btn big" type="button" id="newpost">+ Write a new post</button></div>' +
      '<div class="posts">' + (M.posts.length ? M.posts.map(function (p, i) {
        return '<button class="post-row" type="button" data-post="' + i + '">' + (p.cover ? imgTag(p.cover, "") : '<img alt="">') +
          '<div><b>' + esc(p.title.replace(/\*/g, "") || "Untitled post") + (p.draft ? '<span class="badge draft">Hidden (draft)</span>' : "") + '</b>' +
          '<span class="muted small">' + esc(p.date) + (p.category ? " · " + esc(p.category) : "") + '</span></div></button>';
      }).join("") : '<p class="muted">No posts yet.</p>') + '</div>';
  }

  function postView() {
    var p = M.posts[view.post];
    return '<button class="back" type="button" data-back>← All posts</button>' +
      '<div class="page-head"><h1>' + (p.title ? "Edit post" : "New post") + '</h1>' +
      '<button class="btn danger" type="button" id="delpost">Delete this post</button></div>' +
      '<div class="card">' +
      '<label class="field"><span>Title</span><input class="input" data-pf="title" value="' + esc(p.title) + '" placeholder="e.g. A haldi full of colour">' +
      '<small>Tip: put *stars* around words to show them in the elegant italic style, e.g. A haldi *full of colour*</small></label>' +
      '<div class="two"><label class="field"><span>Date</span><input class="input" type="date" data-pf="date" value="' + esc(p.date) + '"></label>' +
      '<label class="field"><span>Category</span><input class="input" data-pf="category" value="' + esc(p.category) + '" placeholder="e.g. Guide, Real wedding, Haldi"></label></div>' +
      '<div class="field"><span style="display:block;font-weight:500;margin-bottom:.35rem">Cover photo</span><div class="cover-pick">' +
      (p.cover ? imgTag(p.cover, "") : '<img alt="">') +
      '<label class="btn light"><input type="file" accept="image/*" id="coverfile" hidden>' + (p.cover ? "Change cover photo" : "Choose cover photo") + '</label></div></div>' +
      '<label class="field"><span>What is in the cover photo? <span class="muted">(optional)</span></span><input class="input" data-pf="cover_description" value="' + esc(p.cover_description) + '" placeholder="e.g. A bride smiling behind yellow flowers"><small>Helps Google and people who use screen readers.</small></label>' +
      '<label class="field"><span>Short summary</span><textarea class="input" data-pf="excerpt" style="min-height:5rem" placeholder="One or two sentences shown on the post cards.">' + esc(p.excerpt) + '</textarea></label>' +
      '<div class="field"><span style="display:block;font-weight:500;margin-bottom:.35rem">Article</span>' +
      '<div class="toolbar"><button type="button" data-md="h">Heading</button><button type="button" data-md="b"><b>Bold</b></button>' +
      '<button type="button" data-md="i"><i>Italic</i></button><button type="button" data-md="q">Quote</button><button type="button" data-md="l">• List</button>' +
      '<label class="toolbar-photo"><input type="file" accept="image/*" id="bodyphoto" hidden><button type="button" data-md="p">+ Photo</button></label>' +
      '<span class="sep"></span><button type="button" id="previewbtn">' + (view.previewing ? "Back to writing" : "Preview") + '</button></div>' +
      (view.previewing ? '<div class="preview">' + mdPreview(p.body) + '</div>'
        : '<textarea class="input article" id="body" data-pf="body" placeholder="Write your article here. Leave an empty line between paragraphs.">' + esc(p.body) + '</textarea>') +
      '</div>' +
      '<div class="two"><label class="field"><span>Author</span><input class="input" data-pf="author" value="' + esc(p.author) + '"></label>' +
      '<label class="check" style="margin-top:2rem"><input type="checkbox" data-pf="draft"' + (p.draft ? " checked" : "") + '> Hide from the website for now (draft)</label></div>' +
      '</div>';
  }

  function mdPreview(md) {
    var inline = function (s) {
      return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
    };
    return String(md || "").split(/\n{2,}/).map(function (b) {
      b = b.trim(); if (!b) return "";
      var img = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/.exec(b);
      if (img) return '<figure>' + imgTag(img[2], img[1]) + (img[3] ? '<figcaption>' + esc(img[3]) + '</figcaption>' : "") + '</figure>';
      if (/^#{1,3}\s/.test(b)) return '<h2>' + inline(b.replace(/^#+\s*/, "")) + '</h2>';
      if (/^>\s?/.test(b)) return '<blockquote>' + inline(b.replace(/^>\s?/gm, "")) + '</blockquote>';
      if (/^[-*]\s/.test(b)) return '<ul>' + b.split("\n").map(function (l) { return "<li>" + inline(l.replace(/^[-*]\s/, "")) + "</li>"; }).join("") + '</ul>';
      return '<p>' + inline(b).replace(/\n/g, "<br>") + '</p>';
    }).join("") || '<p class="muted">Nothing written yet.</p>';
  }

  function kindView() {
    return '<div class="page-head"><div><h1>Testimonials</h1><p class="muted">Kind words from couples, shown on the home page. With more than one, they take turns every few seconds.</p></div>' +
      '<button class="btn big" type="button" id="addtm">+ Add a testimonial</button></div>' +
      (M.testimonials.length ? M.testimonials.map(function (t, i) {
        return '<div class="card tm"><label class="field"><span>What they said</span><textarea class="input" data-tf="quote" data-i="' + i + '">' + esc(t.quote) + '</textarea></label>' +
          '<div class="two"><label class="field"><span>Names</span><input class="input" data-tf="names" data-i="' + i + '" value="' + esc(t.names) + '" placeholder="e.g. Shweta & Aatish"></label>' +
          '<label class="field"><span>Venue or city <span class="muted">(optional)</span></span><input class="input" data-tf="place" data-i="' + i + '" value="' + esc(t.place || "") + '"></label></div>' +
          '<div class="row"><button class="icon-btn" type="button" data-tmove="' + i + '" data-d="-1" aria-label="Move up"' + (i === 0 ? " disabled" : "") + '>↑</button>' +
          '<button class="icon-btn" type="button" data-tmove="' + i + '" data-d="1" aria-label="Move down"' + (i === M.testimonials.length - 1 ? " disabled" : "") + '>↓</button>' +
          '<button class="btn danger" type="button" data-tdel="' + i + '">Remove</button></div></div>';
      }).join("") : '<p class="muted">No testimonials yet.</p>');
  }

  function contactView() {
    var s = M.settings;
    return '<div class="page-head"><div><h1>Contact details</h1><p class="muted">Used in the footer, on the contact page and in the WhatsApp buttons on every page.</p></div></div>' +
      '<div class="card">' +
      '<label class="field"><span>Email</span><input class="input" type="email" data-sf="email" value="' + esc(s.email) + '"></label>' +
      '<label class="field"><span>WhatsApp number, as shown on the website</span><input class="input" data-sf="whatsapp_display" value="' + esc(s.whatsapp_display) + '" placeholder="+91 90966 80666"></label>' +
      '<label class="field"><span>WhatsApp number for the buttons</span><input class="input" inputmode="numeric" data-sf="whatsapp_number" value="' + esc(s.whatsapp_number) + '" placeholder="919096680666">' +
      '<small>Country code and number, digits only (no + or spaces), e.g. 919096680666</small></label>' +
      '<label class="field"><span>Based in (city)</span><input class="input" data-sf="city" value="' + esc(s.city) + '"></label></div>';
  }

  /* ---------- Photo details dialog ---------- */
  function details(i) {
    var c = view.cat, it = M.portfolio[c][i];
    var d = document.createElement("dialog");
    var focus = it.focus == null ? 50 : it.focus;
    d.innerHTML = '<form method="dialog" class="dlg"><h2>Photo details</h2>' +
      '<label class="field"><span>Title</span><input class="input" name="title" value="' + esc(it.title) + '"></label>' +
      '<label class="field"><span>What is in the photo? <span class="muted">(optional)</span></span><textarea class="input" name="description" style="min-height:4.5rem">' + esc(it.description || "") + '</textarea><small>One sentence. Helps Google and people who use screen readers.</small></label>' +
      '<div class="field"><span style="display:block;font-weight:500">Which part to keep when the photo is cropped</span>' +
      '<div class="crop"><div class="tall">' + imgTag(it.image, "") + '</div><div class="wide">' + imgTag(it.image, "") + '</div></div>' +
      '<input type="range" name="focus" min="0" max="100" value="' + focus + '" aria-label="Crop position"><small class="muted">Slide left or right until the important part is in both boxes.</small></div>' +
      '<label class="check"><input type="checkbox" name="keep_wide"' + (it.keep_wide ? " checked" : "") + '> Always show this photo wide (turn on if it has writing on it)</label>' +
      '<label class="field"><span>Chapter</span><select class="input" name="cat">' + CATS.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === c ? " selected" : "") + '>' + esc(x[1]) + '</option>'; }).join("") + '</select></label>' +
      '<div class="actions"><button class="btn danger" value="delete" type="submit">Remove photo</button>' +
      '<span><button class="btn light" value="cancel" type="submit">Cancel</button> <button class="btn" value="ok" type="submit">Done</button></span></div></form>';
    document.body.appendChild(d);
    var range = $("input[name=focus]", d);
    var setFocus = function () { $$(".crop img", d).forEach(function (im) { im.style.objectPosition = range.value + "% 50%"; }); };
    range.addEventListener("input", setFocus); setFocus();
    d.addEventListener("close", function () {
      var f = $("form", d), v = d.returnValue;
      if (v === "ok") {
        it.title = f.title.value.trim() || it.title;
        var desc = f.description.value.trim(); if (desc) it.description = desc; else delete it.description;
        it.focus = parseInt(range.value, 10);
        if (f.keep_wide.checked) it.keep_wide = true; else delete it.keep_wide;
        if (f.cat.value !== c) { M.portfolio[c].splice(i, 1); M.portfolio[f.cat.value].unshift(it); toast("Moved to " + CAT_LABEL[f.cat.value]); }
      } else if (v === "delete") {
        M.portfolio[c].splice(i, 1); toast("Photo removed (it stays on the website until you publish)");
      }
      d.remove(); render();
    });
    d.showModal();
  }

  /* ---------- Events ---------- */
  function bind() {
    $$("[data-tab]").forEach(function (b) { b.addEventListener("click", function () { view.tab = b.dataset.tab; view.cat = null; view.post = null; view.previewing = false; render(); window.scrollTo(0, 0); }); });
    $("#signout").addEventListener("click", function () {
      if (changes().changed.length && !confirm("You have changes that are not published. Sign out anyway?")) return;
      localStorage.removeItem(TOKEN_KEY); token = ""; M = null; signIn();
    });
    $$("[data-back]").forEach(function (b) { b.addEventListener("click", function () { view.cat = null; view.post = null; view.previewing = false; if (view.tab === "journal") sortPosts(); render(); window.scrollTo(0, 0); }); });
    $("#publish").addEventListener("click", publish);
    $("#discard").addEventListener("click", function () {
      if (!confirm("Undo all changes since you last published?")) return;
      load().then(function () { view.cat = null; view.post = null; render(); toast("Changes undone"); });
    });

    // Chapters
    $$("[data-cat]").forEach(function (b) { b.addEventListener("click", function () { view.cat = b.dataset.cat; render(); window.scrollTo(0, 0); }); });
    var drop = $("#drop");
    if (drop) {
      var list = M.portfolio[view.cat];
      var add = function (files) {
        var fresh = [];
        addFiles(files, function (p, f) { fresh.push({ image: p, title: titleFrom(f.name, CAT_LABEL[view.cat]), description: "", focus: 50 }); })
          .then(function (n) { if (n) { Array.prototype.unshift.apply(list, fresh); render(); toast(n + (n === 1 ? " photo added" : " photos added") + ". Give them titles, then press Publish."); } });
      };
      $("#files").addEventListener("change", function (e) { add(e.target.files); e.target.value = ""; });
      ["dragenter", "dragover"].forEach(function (t) { drop.addEventListener(t, function (e) { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types, "Files") !== -1) { e.preventDefault(); drop.classList.add("over"); } }); });
      drop.addEventListener("dragleave", function () { drop.classList.remove("over"); });
      drop.addEventListener("drop", function (e) { e.preventDefault(); drop.classList.remove("over"); add(e.dataTransfer.files); });
      $$("[data-title]").forEach(function (inp) { inp.addEventListener("input", function () { list[+inp.dataset.title].title = inp.value; updateBar(); }); });
      $$("[data-move]").forEach(function (b) { b.addEventListener("click", function () { move(list, +b.dataset.move, +b.dataset.d); render(); }); });
      $$("[data-del]").forEach(function (b) { b.addEventListener("click", function () { list.splice(+b.dataset.del, 1); render(); toast("Photo removed (it stays on the website until you publish)"); }); });
      $$("[data-edit]").forEach(function (b) { b.addEventListener("click", function () { details(+b.dataset.edit); }); });
      // Drag to reorder
      var from = null;
      $$(".tile").forEach(function (t) {
        t.addEventListener("dragstart", function (e) { from = +t.dataset.i; t.classList.add("dragging"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", "x"); });
        t.addEventListener("dragend", function () { t.classList.remove("dragging"); $$(".drop-before").forEach(function (x) { x.classList.remove("drop-before"); }); });
        t.addEventListener("dragover", function (e) { if (from === null) return; e.preventDefault(); $$(".drop-before").forEach(function (x) { x.classList.remove("drop-before"); }); t.classList.add("drop-before"); });
        t.addEventListener("drop", function (e) {
          if (from === null) return; e.preventDefault(); e.stopPropagation();
          var to = +t.dataset.i, it = list.splice(from, 1)[0]; if (from < to) to--; list.splice(to, 0, it); from = null; render();
        });
      });
    }

    // Journal
    var np = $("#newpost");
    if (np) np.addEventListener("click", function () {
      M.posts.unshift({ path: null, title: "", date: today(), category: "", cover: "", cover_description: "", excerpt: "", author: "Sankesh Rawal", draft: false, body: "" });
      view.post = 0; render(); window.scrollTo(0, 0); $("[data-pf=title]").focus();
    });
    $$("[data-post]").forEach(function (b) { b.addEventListener("click", function () { view.post = +b.dataset.post; view.previewing = false; render(); window.scrollTo(0, 0); }); });
    if (view.tab === "journal" && view.post !== null) bindPost();

    // Testimonials
    var at = $("#addtm");
    if (at) at.addEventListener("click", function () { M.testimonials.unshift({ quote: "", names: "" }); render(); $("[data-tf=quote]").focus(); });
    $$("[data-tf]").forEach(function (el) { el.addEventListener("input", function () {
      var t = M.testimonials[+el.dataset.i]; if (el.dataset.tf === "place" && !el.value.trim()) delete t.place; else t[el.dataset.tf] = el.value; updateBar(); }); });
    $$("[data-tmove]").forEach(function (b) { b.addEventListener("click", function () { move(M.testimonials, +b.dataset.tmove, +b.dataset.d); render(); }); });
    $$("[data-tdel]").forEach(function (b) { b.addEventListener("click", function () { if (confirm("Remove this testimonial?")) { M.testimonials.splice(+b.dataset.tdel, 1); render(); } }); });

    // Contact
    $$("[data-sf]").forEach(function (el) { el.addEventListener("input", function () { M.settings[el.dataset.sf] = el.value.trim(); updateBar(); }); });
  }

  function bindPost() {
    var p = M.posts[view.post];
    $$("[data-pf]").forEach(function (el) {
      el.addEventListener(el.type === "checkbox" ? "change" : "input", function () {
        p[el.dataset.pf] = el.type === "checkbox" ? el.checked : el.value; updateBar();
      });
    });
    $("#delpost").addEventListener("click", function () {
      if (!confirm("Delete this post? It disappears from the website when you publish.")) return;
      M.posts.splice(view.post, 1); view.post = null; render(); toast("Post deleted");
    });
    $("#coverfile").addEventListener("change", function (e) {
      addFiles(e.target.files, function (path) { p.cover = path; }).then(function (n) { if (n) render(); });
    });
    $("#previewbtn").addEventListener("click", function () { view.previewing = !view.previewing; render(); });
    var ta = $("#body");
    if (ta) {
      if (p._caret == null) p._caret = ta.value.length;
      ["keyup", "click", "input", "select"].forEach(function (ev) { ta.addEventListener(ev, function () { p._caret = ta.selectionEnd; }); });
    }
    var wrap = function (before, after, ph) {
      if (!ta) return;
      var s = ta.selectionStart, e = ta.selectionEnd, sel = ta.value.slice(s, e) || ph;
      ta.value = ta.value.slice(0, s) + before + sel + after + ta.value.slice(e);
      ta.focus(); ta.selectionStart = s + before.length; ta.selectionEnd = s + before.length + sel.length;
      p.body = ta.value; p._caret = ta.selectionEnd + after.length; updateBar();
    };
    var block = function (prefix, ph) {
      if (!ta) return;
      var s = ta.selectionStart, e = ta.selectionEnd, sel = ta.value.slice(s, e) || ph;
      var lines = sel.split("\n").map(function (l) { return prefix + l; }).join("\n");
      var pre = ta.value.slice(0, s), post = ta.value.slice(e);
      var lead = pre && !/\n\n$/.test(pre) ? (/\n$/.test(pre) ? "\n" : "\n\n") : "";
      ta.value = pre + lead + lines + "\n\n" + post.replace(/^\n+/, "");
      ta.focus(); p.body = ta.value; p._caret = (pre + lead + lines + "\n\n").length; updateBar();
    };
    $$("[data-md]").forEach(function (b) { b.addEventListener("click", function () {
      var k = b.dataset.md;
      if (k === "b") wrap("**", "**", "bold words");
      if (k === "i") wrap("*", "*", "italic words");
      if (k === "h") block("## ", "A new section");
      if (k === "q") block("> ", "A sentence to highlight");
      if (k === "l") block("- ", "First point\nSecond point");
      if (k === "p") $("#bodyphoto").click();
    }); });
    $("#bodyphoto").addEventListener("change", function (e) {
      var pos = Math.min(p._caret == null ? p.body.length : p._caret, p.body.length);
      var brk = p.body.indexOf("\n\n", pos); pos = brk === -1 ? p.body.length : brk;   // after the paragraph the cursor is in
      addFiles(e.target.files, function (path) {
        var cap = prompt("Caption under the photo (optional):", "") || "";
        var md = "\n\n![" + cap.replace(/[\[\]"]/g, "") + "](" + path + (cap ? ' "' + cap.replace(/"/g, "") + '"' : "") + ")\n\n";
        p.body = p.body.slice(0, pos).replace(/\s+$/, "") + md + p.body.slice(pos).replace(/^\s+/, "");
        p._caret = p.body.length - p.body.slice(pos).replace(/^\s+/, "").length; pos = p._caret;
      }).then(function (n) { if (n) { render(); toast("Photo added to the article"); } });
      e.target.value = "";
    });
  }

  function move(arr, i, d) { var j = i + d; if (j < 0 || j >= arr.length) return; var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }

  /* ---------- Unpublished changes bar ---------- */
  function updateBar() {
    var bar = $("#bar"); if (!bar || !M) return;
    assignPostPaths();
    var c = changes(), items = c.changed.concat(c.deleted).map(function (p) { return ORIG[p] === undefined ? describe(p) + " (new)" : (c.deleted.indexOf(p) !== -1 ? describe(p).replace("Post:", "Deleted post:") : describe(p)); });
    if (busy) return;
    bar.classList.toggle("show", items.length > 0);
    $("#barText").innerHTML = items.length ? "<b>Not published yet:</b> " + esc(items.slice(0, 4).join(", ")) + (items.length > 4 ? " and " + (items.length - 4) + " more" : "") : "";
  }
  // Give a new post its file name from its title (once).
  function assignPostPaths() {
    M.posts.forEach(function (p) {
      if (p.path && ORIG[p.path] !== undefined) return;
      var base = slug(String(p.title).replace(/\*/g, "")) || "new-post", path, n = 0;
      do { path = "content/journal/" + base + (n ? "-" + n : "") + ".md"; n++; }
      while ((PATHS[path] && ORIG[path] !== undefined) || M.posts.some(function (o) { return o !== p && o.path === path; }));
      p.path = path;
    });
  }

  /* ---------- Publish ---------- */
  function validate() {
    var problems = [];
    CATS.forEach(function (c) { M.portfolio[c[0]].forEach(function (it, i) { if (!String(it.title || "").trim()) problems.push(c[1] + ": photo " + (i + 1) + " needs a title."); }); });
    M.posts.forEach(function (p) {
      var n = p.title.replace(/\*/g, "").trim() || "A new post";
      if (!p.title.trim()) problems.push("A journal post needs a title.");
      if (!p.cover) problems.push("“" + n + "” needs a cover photo.");
      if (!p.excerpt.trim()) problems.push("“" + n + "” needs a short summary.");
    });
    M.testimonials.forEach(function (t, i) { if (!String(t.quote || "").trim() || !String(t.names || "").trim()) problems.push("Testimonial " + (i + 1) + " needs the words and the names."); });
    if (!/^\d{10,15}$/.test(M.settings.whatsapp_number || "")) problems.push("Contact details: the WhatsApp number for the buttons must be 10–15 digits, e.g. 919096680666.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(M.settings.email || "")) problems.push("Contact details: the email address doesn’t look right.");
    return problems;
  }

  function publish() {
    assignPostPaths();
    var problems = validate();
    if (problems.length) { alert("Almost there! Please fix these first:\n\n• " + problems.join("\n• ")); return; }
    var c = changes();
    if (!c.changed.length && !c.deleted.length) return;
    busy = true;
    var btn = $("#publish"); btn.disabled = true; btn.textContent = "Publishing…"; $("#discard").disabled = true;
    var names = c.changed.concat(c.deleted).map(describe);
    var message = "Website editor: " + names.join(", ");
    if (message.length > 120) message = message.slice(0, 117) + "…";

    var attempt = function (n) {
      return gh("/git/ref/heads/" + BRANCH).then(function (ref) {
        var head = ref.object.sha;
        return gh("/git/commits/" + head).then(function (commit) {
          var entries = [];
          return c.uploads.reduce(function (chain, path, i) {
            return chain.then(function () {
              btn.textContent = "Uploading photo " + (i + 1) + " of " + c.uploads.length + "…";
              return gh("/git/blobs", { method: "POST", body: { content: UPLOADS[path].b64, encoding: "base64" } })
                .then(function (b) { entries.push({ path: path, mode: "100644", type: "blob", sha: b.sha }); });
            });
          }, Promise.resolve()).then(function () {
            btn.textContent = "Publishing…";
            c.changed.forEach(function (p) { entries.push({ path: p, mode: "100644", type: "blob", content: c.now[p] }); });
            c.deleted.forEach(function (p) { entries.push({ path: p, mode: "100644", type: "blob", sha: null }); });
            return gh("/git/trees", { method: "POST", body: { base_tree: commit.tree.sha, tree: entries } });
          }).then(function (tree) {
            return gh("/git/commits", { method: "POST", body: { message: message, tree: tree.sha, parents: [head] } });
          }).then(function (nc) {
            return gh("/git/refs/heads/" + BRANCH, { method: "PATCH", body: { sha: nc.sha, force: false } }).then(function () { return nc.sha; });
          });
        });
      }).catch(function (e) {
        if (e.status === 422 && n < 3) return attempt(n + 1);   // someone else saved at the same moment: try again
        throw e;
      });
    };

    attempt(1).then(function (sha) {
      c.uploads.forEach(function (p) { PATHS[p] = true; });
      ORIG = c.now; busy = false;
      watch(sha, names);
    }).catch(function (e) {
      busy = false; btn.disabled = false; btn.textContent = "Publish to website"; $("#discard").disabled = false;
      if (e.status === 401) { alert("Your key has expired. Please sign in again with a new key. Your changes are still here until you close this page."); return; }
      if (e.status === 403 || e.status === 404) { alert("GitHub didn’t allow the save. Your key needs “Contents: Read and write” for shutterbuggalleries.in.\n\nOn GitHub: Settings → Developer settings → Fine-grained tokens → your key → Edit → Permissions → Contents → Read and write → Update. Then press Publish again."); return; }
      alert("Publishing didn’t work: " + e.message + "\n\nYour changes are still here. Please try again in a minute.");
    });
  }

  /* After publishing, follow the website update until it is live. */
  function watch(sha, names) {
    var started = Date.now(), pct = 15;
    var status = function (html) { window.__status = html; var el = $("#status"); if (el) el.outerHTML = html; else render(); };
    var box = function (cls, title, text, p) {
      return '<div class="note ' + cls + '" id="status"><b>' + title + '</b>' + text +
        (p != null ? '<div class="progress"><i style="width:' + p + '%"></i></div>' : "") + '</div>';
    };
    status(box("warn", "Saved! Updating your website…", "This takes about 2–3 minutes. You can keep working.", pct));
    var tick = function () {
      gh("/commits?sha=" + BRANCH + "&per_page=5").then(function (list) {
        var done = list.some(function (cm) { return cm.parents.some(function (pp) { return pp.sha === sha; }) && /^Rebuild pages/.test(cm.commit.message); });
        if (done) {
          status(box("ok", "Your website is updated ✓", "Published: " + esc(names.join(", ")) + '. It may take one more minute to appear everywhere. <a href="../" target="_blank" rel="noopener">View website ↗</a>'));
          setTimeout(function () { window.__status = ""; var el = $("#status"); if (el) el.remove(); }, 60000);
          return;
        }
        if (Date.now() - started > 8 * 60000) {
          status(box("warn", "Saved. The website update is taking longer than usual.", "It should appear soon. If it hasn’t after 15 minutes, let your web person know."));
          return;
        }
        pct = Math.min(92, pct + 7);
        status(box("warn", "Saved! Updating your website…", "This takes about 2–3 minutes. You can keep working.", pct));
        setTimeout(tick, 10000);
      }).catch(function () { setTimeout(tick, 15000); });
    };
    setTimeout(tick, 15000);
  }

  window.addEventListener("beforeunload", function (e) {
    if (M && (busy || changes().changed.length || changes().deleted.length)) { e.preventDefault(); e.returnValue = ""; }
  });

  /* ---------- Go ---------- */
  if (token) start(); else signIn();
})();
