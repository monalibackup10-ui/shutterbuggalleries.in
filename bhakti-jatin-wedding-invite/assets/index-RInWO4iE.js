(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=typeof process<`u`&&{}.VITE_ORDER||`bride-first`,t=e===`groom-first`,n=`Bhakti`,r=`Jatin`,i=`Bhupta & Adhiya Family`,a=`Sadrani Family`,[o,s]=t?[r,n]:[n,r],[c,l]=t?[a,i]:[i,a],u={couple:{bride:{firstName:n},groom:{firstName:r},displayOrder:t?[`groom`,`bride`]:[`bride`,`groom`],monogram:{first:`J`,second:`B`}},timezone:`Asia/Kolkata`,celebration:{startDate:`2027-02-02`,endDate:`2027-02-03`,destination:`Hinganghat`,tagline:`Two Cities. Two Families. One Forever.`},opening:{tapText:`Tap to begin`,monogramStyle:`video`,monogramVideo:{src:`./images/jb-watercolour.mp4`,still:`./images/jb-watercolour.webp`},monogramArt:{ring:`./images/jb-gold-ring.webp`,letters:`./images/jb-gold-letters.webp`,scene:`./images/jb-gold-scene.webp`},background:`./images/sky-blue.webp`,hands:{groom:`./images/hands-shiv.webp`,bride:`./images/hands-parvati.webp`,petals:`./images/hands-petals.webp`},sideFrames:!1},hero:{eyebrow:`The wedding of`,layout:`plate`,image:`./images/temple-pond.webp`,imageAlt:`Shiv and Parvati walking hand in hand by a temple pond at sunset, under blossoming branches, a temple tower beside them`,video:`./images/temple-pond.mp4`,background:null,imageSize:[1152,1632],textArea:{top:`17%`,left:`9%`,width:`82%`},monogram:`./images/jb-watercolour-letters.webp`,tagline:`As they begin their forever`,divider:`./images/rose-divider.webp`,dateText:`3rd February 2027`,showDate:!1,showPlace:!1,sway:[],overlay:null,dream:!1},moments:{title:`Our Moments`,subtitle:`The little moments. The lasting memories.`,photos:[{image:`./photos/moment-4.webp`,focus:`55% 50%`,caption:`A flower for her hair`,alt:`Jatin tucking a flower into Bhakti’s hair in a sunlit forest`},{image:`./photos/moment-8.webp`,focus:`50% 60%`,caption:`Laughing our way to forever`,alt:`${o} and ${s} holding hands on a green hillside`},{image:`./photos/moment-2.webp`,focus:`54% 50%`,caption:`Lost in each other`,alt:`${o} and ${s} close together in a green forest by a waterfall`},{image:`./photos/moment-3.webp`,focus:`50% 70%`,caption:`By the waterfall, just us two`,alt:`${o} and ${s} sitting on a fallen log in front of a waterfall`},{image:`./photos/moment-9.webp`,focus:`50% 45%`,caption:`Wrapped in laughter`,alt:`${o} and ${s} laughing as he hugs her from behind on a grassy field`},{image:`./photos/moment-7.webp`,focus:`64% 50%`,caption:`Under the evening lights`,alt:`${o} and ${s} in silhouette against warm lights at night`}]},family:{inviteLine:`We joyfully invite you`,inviteSub:`to celebrate the wedding of`,bride:{photo:null,relation:`Daughter of`,parents:`Purushottam and Late\xA0Charulata Adhiya`,familyName:i},groom:{photo:null,relation:`Son of`,parents:`Dineshbhai and Rachanaben Sadrani`,familyName:a},blessings:`${c}\n& ${l}`,closingLine:`and all our loved ones`},countdown:{title:`A date to remember`,hint:`Scratch the card to reveal our special day.`,style:`scratch`,openText:`Open me`,foilText:`Scratch Here`,revealTitle:`Wedding Date`,revealLine:`Our forever begins`,timerTitle:`Countdown to Forever`,date:`2027-02-03`,time:`12:30`},celebrationsTitle:`The Celebrations`,celebrationsSub:`Come for the rituals. Stay for the memories.`,events:[{id:`mandap`,only:`bride-first`,name:`Mandap Muhurat`,date:`2027-02-02`,time:`09:30`,card:`./images/fn-mandap.webp`,venue:{name:`Jalaram Resort and Celebrations`,address:`Hinganghat, Wardha, Maharashtra`,mapsUrl:`https://share.google/xW2aTlbt9fZ0xWwaD`},dressCode:null},{id:`haldi`,name:`Phoolon Ki Haldi`,date:`2027-02-02`,time:`15:00`,card:`./images/fn-haldi.webp`,venue:{name:`Jalaram Resort and Celebrations`,address:`Hinganghat, Wardha, Maharashtra`,mapsUrl:`https://share.google/xW2aTlbt9fZ0xWwaD`},dressCode:null},{id:`garba`,name:`Ras Garba`,date:`2027-02-02`,time:`20:00`,onwards:!0,card:`./images/fn-garba.webp`,venue:{name:`Jalaram Resort and Celebrations`,address:`Hinganghat, Wardha, Maharashtra`,mapsUrl:`https://share.google/xW2aTlbt9fZ0xWwaD`},dressCode:null},{id:`baarat`,only:`groom-first`,name:`Baarat`,date:`2027-02-03`,time:`09:00`,onwards:!0,card:`./images/fn-baarat.webp`,venue:{name:`Jalaram Resort and Celebrations`,address:`Hinganghat, Wardha, Maharashtra`,mapsUrl:`https://share.google/xW2aTlbt9fZ0xWwaD`},dressCode:null},{id:`wedding`,name:`Wedding`,date:`2027-02-03`,time:`12:30`,onwards:!0,card:`./images/fn-wedding.webp`,venue:{name:`Jalaram Resort and Celebrations`,address:`Hinganghat, Wardha, Maharashtra`,mapsUrl:`https://share.google/xW2aTlbt9fZ0xWwaD`},dressCode:null}].filter(t=>!t.only||t.only===e),venue:{title:`The Venue`,city:`Hinganghat · Wardha`,message:`Join us as we celebrate our beautiful beginning.`,name:`Jalaram Resort and Celebrations`,address:`Hinganghat, Wardha, Maharashtra`,mapsUrl:`https://share.google/xW2aTlbt9fZ0xWwaD`,buttonText:`Explore Venue`},beginning:{title:`Two Families, One Beautiful Beginning`,line:`The love that raised us. The blessings that bring us together.`},wishes:{title:`Wishes & Blessings`,subtitle:`Leave a few words of love for the couple.`,endpoint:null,maxLength:280},thanks:{eyebrow:`Thank you`,title:`For being a part of our story.`,line:`We cannot wait to celebrate this beautiful beginning with you.`,signoff:`With love`,monogram:`./images/jb-watercolour-letters.webp`},music:{src:`./music/vela-milan-ni.mp3`,volume:.5,startAt:10},placeholders:{time:`Time to be announced`,venue:`Venue to be announced`,address:`Address to be announced`,parents:`Names to be announced`,blessings:`Grandparents’ names to be announced`,brideFamily:`Bride’s Family`,groomFamily:`Groom’s Family`,map:`Map link coming soon`,photo:`Photo coming soon`},site:{title:`${o} & ${s} | Wedding Invitation`,description:`${o} and ${s} invite you to their wedding.`,url:t?`https://shutterbuggalleries.in/jatin-bhakti-wedding-invite/`:`https://shutterbuggalleries.in/bhakti-jatin-wedding-invite/`,shareImage:`images/og-image.jpg`}};function d(e,t){let n=new Intl.DateTimeFormat(`en-US`,{timeZone:t,hourCycle:`h23`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`}).formatToParts(e),r=e=>Number(n.find(t=>t.type===e).value);return Date.UTC(r(`year`),r(`month`)-1,r(`day`),r(`hour`),r(`minute`),r(`second`))-Math.floor(e.getTime()/1e3)*1e3}function f(e,t,n){let[r,i,a]=e.split(`-`).map(Number),[o,s]=(t||`00:00`).split(`:`).map(Number),c=Date.UTC(r,i-1,a,o,s),l=d(new Date(c),n),u=c-l,f=d(new Date(u),n);return f!==l&&(u=c-f),new Date(u)}function p(e){let[t,n,r]=e.split(`-`).map(Number),i=new Date(Date.UTC(t,n-1,r,12)),a=e=>new Intl.DateTimeFormat(`en-GB`,{timeZone:`UTC`,...e}).format(i);return{year:t,day:r,month:a({month:`long`}),monthShort:a({month:`short`}),weekday:a({weekday:`long`})}}function m(e){let t=p(e);return`${t.day} ${t.month} ${t.year}`}function h(e,t){let n=p(e),r=p(t);return e===t?m(e):n.year===r.year&&n.month===r.month?`${n.day}–${r.day} ${n.month} ${n.year}`:n.year===r.year?`${n.day} ${n.month} – ${r.day} ${r.month} ${n.year}`:`${m(e)} – ${m(t)}`}function g(e){if(!e)return null;let[t,n]=e.split(`:`).map(Number),r=t>=12?`PM`:`AM`;return`${t%12==0?12:t%12}:${String(n).padStart(2,`0`)} ${r}`}function _(e){let t=Math.max(0,Math.floor(e/1e3));return{days:Math.floor(t/86400),hours:Math.floor(t%86400/3600),minutes:Math.floor(t%3600/60),seconds:t%60}}var v=e=>String(e==null?``:e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function y(e){if(!e||typeof e!=`string`)return!1;try{let t=new URL(e);return t.protocol===`https:`||t.protocol===`http:`}catch{return!1}}var b=()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,x=`
<svg class="svg-defs" aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden">
  <defs>
    <!-- Watercolour: soft edge wobble -->
    <filter id="wc-edge" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <!-- Watercolour: blooming background wash -->
    <filter id="wc-wash" x="-30%" y="-30%" width="160%" height="160%">
      <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed="3" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="38" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="5"/>
    </filter>
    <!-- Pigment granulation texture -->
    <filter id="wc-grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="g"/>
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0.09 0" result="gc"/>
      <feComposite in="gc" in2="SourceGraphic" operator="in" result="gi"/>
      <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gi"/></feMerge>
    </filter>
    <filter id="cloud-blur" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>

    <!-- Antique gold -->
    <linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#8a6a2f"/>
      <stop offset=".28" stop-color="#d4b067"/>
      <stop offset=".5" stop-color="#f4e3ad"/>
      <stop offset=".72" stop-color="#b98f42"/>
      <stop offset="1" stop-color="#7a5a26"/>
    </linearGradient>
    <linearGradient id="g-gold-ink" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7a5a24"/>
      <stop offset=".35" stop-color="#b8893a"/>
      <stop offset=".55" stop-color="#e2c57e"/>
      <stop offset=".75" stop-color="#a87d34"/>
      <stop offset="1" stop-color="#6c4d1d"/>
    </linearGradient>
    <linearGradient id="g-gold-v" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f1dda0"/>
      <stop offset=".5" stop-color="#c59a4c"/>
      <stop offset="1" stop-color="#8d6a2e"/>
    </linearGradient>

    <!-- Couple palette -->
    <linearGradient id="g-skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d9a07a"/><stop offset="1" stop-color="#c08560"/>
    </linearGradient>
    <linearGradient id="g-ivory" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fffbf2"/><stop offset=".6" stop-color="#f3e8d2"/><stop offset="1" stop-color="#e2d0ac"/>
    </linearGradient>
    <linearGradient id="g-pheta" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e9a46a"/><stop offset="1" stop-color="#c8693f"/>
    </linearGradient>
    <linearGradient id="g-shela" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e2b2b0"/><stop offset="1" stop-color="#c48b8f"/>
    </linearGradient>
    <linearGradient id="g-saree" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#cf7c8a"/><stop offset=".55" stop-color="#b35a6d"/><stop offset="1" stop-color="#8e3f55"/>
    </linearGradient>
    <linearGradient id="g-saree-dark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a24c61"/><stop offset="1" stop-color="#7d3549"/>
    </linearGradient>
    <linearGradient id="g-sage" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#a9bb92"/><stop offset="1" stop-color="#6f8660"/>
    </linearGradient>
    <linearGradient id="g-hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a2620"/><stop offset="1" stop-color="#1f1412"/>
    </linearGradient>

    <!-- Event palettes -->
    <radialGradient id="g-sun" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fff3b8"/><stop offset=".6" stop-color="#f7cf4d"/><stop offset="1" stop-color="#f2b631" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="g-brass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e5c06a"/><stop offset=".5" stop-color="#b98a2e"/><stop offset="1" stop-color="#8a6420"/>
    </linearGradient>
    <radialGradient id="g-flame" cx=".5" cy=".8" r=".7">
      <stop offset="0" stop-color="#fff6c9"/><stop offset=".35" stop-color="#ffc94a"/><stop offset=".7" stop-color="#ef7d2c"/><stop offset="1" stop-color="#c8432a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g-light" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#fff6d6"/><stop offset=".4" stop-color="#f6dc9a" stop-opacity=".8"/><stop offset="1" stop-color="#f6dc9a" stop-opacity="0"/>
    </radialGradient>
  </defs>
</svg>`,S=[736,640];function C({groom:e,bride:t,petals:n,alt:r}){let i=(e,t)=>e?`<img class="hand ${t}" src="${e}" alt="" decoding="async" draggable="false">`:``;return`
<div class="hands-stage" style="aspect-ratio:${S[0]} / ${S[1]}" role="img" aria-label="${r}">
  ${i(e,`hand-him`)}
  ${i(t,`hand-her`)}
  ${i(n,`hand-petals`)}
</div>`}var w=[999,948],T=[`50.15%`,`50.42%`];function ee({art:e,title:t}){let n=(e,t)=>e?`<img class="${t}" src="${e}" alt="" decoding="async" draggable="false">`:``;return`
<div class="op-mono4" style="aspect-ratio:${w[0]} / ${w[1]};--rx:${T[0]};--ry:${T[1]}" role="img" aria-label="${t}">
  ${n(e.ring,`mg4-ring`)}
  ${n(e.scene,`mg4-scene`)}
  ${n(e.letters,`mg4-letters`)}
  ${e.letters?`<span class="mg4-shine" style="-webkit-mask-image:url('${e.letters}');mask-image:url('${e.letters}')"></span>`:``}
</div>`}var E=200,te=128,D=e=>e*Math.PI/180,O=(e,t)=>[E+e*Math.cos(D(t)),E+e*Math.sin(D(t))],k=e=>e.toFixed(1);function ne(){let e=[],t=[];for(let n of[-1,1])for(let r=0;r<15;r++){let i=90+n*(14+r*9.4),a=i+n*90;for(let[t,o]of[[9,-32],[-1,32]]){let[s,c]=O(139+t*.6,i),l=19-r*.36,u=a+n*o,d=(r+ +(t>0))%3==0?`url(#mg-leaf2)`:`url(#mg-leaf)`;e.push(`<path class="mg-leaf" style="--i:${r}" transform="translate(${k(s)} ${k(c)}) rotate(${k(u)})" d="M0 0 C ${k(l*.25)} ${k(-l*.32)}, ${k(l*.75)} ${k(-l*.32)}, ${k(l)} 0 C ${k(l*.75)} ${k(l*.3)}, ${k(l*.25)} ${k(l*.3)}, 0 0Z" fill="${d}"/>`)}if(r%4==2){let[e,a]=O(141,i+n*4);t.push(re(e,a,r,r%8==2?`#f6d2cf`:`#fbeee0`))}}let n=e=>{let t=90+e*8,n=90+e*151.6,[r,i]=O(139,t),[a,o]=O(139,n);return`<path class="mg-draw mg-stem" pathLength="1" d="M${k(r)} ${k(i)} A 139 139 0 0 ${+(e>0)} ${k(a)} ${k(o)}"/>`};return{leaves:e.join(``),flowers:t.join(``),stems:n(-1)+n(1)}}function re(e,t,n,r){let i=Array.from({length:5},(e,t)=>`<ellipse cx="0" cy="-4.2" rx="3.3" ry="4.6" transform="rotate(${t*72-90+90})" fill="${r}" stroke="#d4a94e" stroke-width=".5"/>`).join(``);return`<g class="mg-flower" style="--i:${n}" transform="translate(${k(e)} ${k(t)})">${i}<circle r="2.1" fill="url(#g-gold)"/></g>`}var ie=[`M200 58 C 186 50, 166 52, 160 64 C 155 74, 166 82, 174 75 C 179 70, 174 63, 168 66`,`M200 58 C 214 50, 234 52, 240 64 C 245 74, 234 82, 226 75 C 221 70, 226 63, 232 66`,`M160 64 C 146 68, 130 72, 118 84`,`M240 64 C 254 68, 270 72, 282 84`,`M186 66 C 192 70, 196 70, 200 66 C 204 70, 208 70, 214 66`],ae=ie.map(e=>e.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g,(e,t,n)=>`${t} ${k(400-Number(n))}`));function oe(){let e=[[96,236,14,30],[110,228,10,38],[122,240,16,26],[262,236,14,30],[276,226,11,40],[289,240,16,26]].map(([e,t,n,r])=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="1"/>`).join(``),t=[[84,246,18,22],[102,240,12,28],[138,244,18,24],[244,244,18,24],[286,240,12,28],[298,248,18,20]].map(([e,t,n,r])=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="1"/>`).join(``);return`
  <g class="mg-city" clip-path="url(#mg-clip)">
    <rect x="60" y="150" width="280" height="150" fill="url(#mg-dusk)"/>
    <g filter="url(#mg-wc)">
      <g fill="#b9c8dc" opacity=".7">${e}</g>
      <g fill="#9fb3cf" opacity=".85">
    <rect x="160" y="246" width="80" height="22"/>
    <rect x="176" y="232" width="48" height="16"/>
    <path d="M184 233 C 182 216, 192 206, 200 200 C 208 206, 218 216, 216 233Z"/>
    <path d="M199 200 L200 191 L201 200Z"/>
    ${[163,176,224,237].map(e=>`<rect x="${e-1.6}" y="${e===163||e===237?222:228}" width="3.2" height="${e===163||e===237?26:6}"/><circle cx="${e}" cy="${e===163||e===237?221:227}" r="2.4"/>`).join(``)}</g>
      <g fill="#8fa6c6" opacity=".8">${t}</g>
      <rect x="60" y="266" width="280" height="60" fill="#a9c4dd" opacity=".75"/>
      <path d="M60 262 H 340 V 270 H 60Z" fill="#7d93b4" opacity=".9"/>
      <path d="${[0,1,2,3,4].map(e=>{let t=92+e*46;return`M${t} 290 Q ${t+23} 270, ${t+46} 290`}).join(` `)}" fill="none" stroke="#7d93b4" stroke-width="4.5" opacity=".9"/>
      ${[92,138,184,230,276,322].map(e=>`<rect x="${e-2.5}" y="268" width="5" height="26" fill="#7d93b4" opacity=".85"/>`).join(``)}
      <path d="M70 302 C 110 298, 150 306, 200 302 S 290 298, 330 304" fill="none" stroke="#fff" stroke-width="1.6" opacity=".55"/>
      <path d="M86 312 C 130 309, 170 315, 214 311 S 290 309, 318 313" fill="none" stroke="#fff" stroke-width="1.2" opacity=".4"/>
    </g>
  </g>`}function se({first:e,second:t,title:n}){let r=ne();return`
<div class="op-mono3" role="img" aria-label="${n}">
  <svg viewBox="0 0 400 400" aria-hidden="true">
    <defs>
      <linearGradient id="mg-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f6e2a4"/><stop offset=".35" stop-color="#d2a548"/><stop offset=".6" stop-color="#b88a2c"/><stop offset="1" stop-color="#e9cc84"/>
      </linearGradient>
      <linearGradient id="mg-letter" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f3dc9a"/><stop offset=".45" stop-color="#c9973a"/><stop offset=".55" stop-color="#a87a22"/><stop offset="1" stop-color="#d9b462"/>
      </linearGradient>
      <linearGradient id="mg-leaf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b98c32"/><stop offset="1" stop-color="#ecd28e"/></linearGradient>
      <linearGradient id="mg-leaf2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa77a"/><stop offset="1" stop-color="#cdd3a8"/></linearGradient>
      <linearGradient id="mg-dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fdf6ea" stop-opacity="0"/><stop offset=".45" stop-color="#fbe9dc" stop-opacity=".7"/><stop offset="1" stop-color="#e6eef7" stop-opacity=".9"/>
      </linearGradient>
      <radialGradient id="mg-disc"><stop offset="0" stop-color="#fffdf7" stop-opacity=".92"/><stop offset=".8" stop-color="#fdf8ee" stop-opacity=".85"/><stop offset="1" stop-color="#f6ecd8" stop-opacity=".8"/></radialGradient>
      <clipPath id="mg-clip"><circle cx="${E}" cy="${E}" r="122"/></clipPath>
      <!-- watercolour: wobbly edges, uneven pigment -->
      <filter id="mg-wc" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="7" result="t"/>
        <feDisplacementMap in="SourceGraphic" in2="t" scale="4" result="d"/>
        <feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="2" result="p"/>
        <feColorMatrix in="p" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -.9 .75" result="pa"/>
        <feComposite in="d" in2="pa" operator="in" result="pig"/>
        <feGaussianBlur in="d" stdDeviation=".6" result="soft"/>
        <feMerge><feMergeNode in="soft"/><feMergeNode in="pig"/></feMerge>
      </filter>
      <filter id="mg-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.4"/><feOffset dy="1.2"/>
        <feColorMatrix type="matrix" values="0 0 0 0 .45  0 0 0 0 .32  0 0 0 0 .1  0 0 0 .45 0"/>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    <circle class="mg-disc" cx="${E}" cy="${E}" r="${te}" fill="url(#mg-disc)"/>
    ${oe()}
    <circle class="mg-draw mg-ring" pathLength="1" cx="${E}" cy="${E}" r="${te}" transform="rotate(-90 ${E} ${E})"/>
    <circle class="mg-draw mg-ring2" pathLength="1" cx="${E}" cy="${E}" r="122" transform="rotate(90 ${E} ${E})"/>

    <g class="mg-flourish">
      ${[...ie,...ae].map(e=>`<path class="mg-draw mg-scroll" pathLength="1" d="${e}"/>`).join(``)}
      <path class="mg-gem" d="M200 40 C 205 47, 207 51, 200 58 C 193 51, 195 47, 200 40Z" fill="url(#mg-gold)"/>
      <path class="mg-gem" d="M200 360 C 205 353, 207 349, 200 342 C 193 349, 195 353, 200 360Z" fill="url(#mg-gold)"/>
    </g>

    <g class="mg-laurel">${r.stems}${r.leaves}${r.flowers}</g>

    <g class="mg-letters" filter="url(#mg-glow)" fill="url(#mg-letter)" text-anchor="middle">
      <text class="mg-l mg-l1" x="152" y="198">${e}</text>
      <path class="mg-l mg-dot" d="M200 158 l5 6 -5 6 -5 -6Z"/>
      <text class="mg-l mg-l2" x="250" y="198">${t}</text>
    </g>
  </svg>
</div>`}function ce({src:e,still:t,title:n}){return`
<div class="op-mono5" role="img" aria-label="${n}" data-still="${t||``}">
  <canvas class="mg5-canvas" width="720" height="720" aria-hidden="true"></canvas>
  <video class="mg5-video" src="${e}" muted playsinline preload="auto" disablepictureinpicture aria-hidden="true"></video>
</div>`}var le=`attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`,ue=`precision mediump float;uniform sampler2D t;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb;float a=clamp((1.-min(min(c.r,c.g),c.b)-.02)*2.6,0.,1.);gl_FragColor=vec4(clamp(c-1.+a,0.,1.),a);}`;function de(e){let t;try{t=e.getContext(`webgl`,{premultipliedAlpha:!0,alpha:!0,antialias:!1})}catch{return null}if(!t)return null;let n=(e,n)=>{let r=t.createShader(e);return t.shaderSource(r,n),t.compileShader(r),t.getShaderParameter(r,t.COMPILE_STATUS)?r:null},r=n(t.VERTEX_SHADER,le),i=n(t.FRAGMENT_SHADER,ue);if(!r||!i)return null;let a=t.createProgram();if(t.attachShader(a,r),t.attachShader(a,i),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))return null;t.useProgram(a);let o=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let s=t.getAttribLocation(a,`p`);t.enableVertexAttribArray(s),t.vertexAttribPointer(s,2,t.FLOAT,!1,0,0);let c=t.createTexture();return t.bindTexture(t.TEXTURE_2D,c),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.clearColor(0,0,0,0),e=>{try{return t.texImage2D(t.TEXTURE_2D,0,t.RGB,t.RGB,t.UNSIGNED_BYTE,e),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_STRIP,0,4),!0}catch{return!1}}}function fe(e,{calm:t=!1}={}){let n=e==null?void 0:e.querySelector(`.op-mono5`);if(!n)return null;let r=n.querySelector(`.mg5-canvas`),i=n.querySelector(`.mg5-video`),a=de(r),o=()=>{let e=n.dataset.still;if(!e){n.classList.add(`no-gl`);return}let t=new Image;t.decoding=`async`,t.onload=()=>{a&&a(t)?n.classList.add(`is-on`):(t.className=`mg5-still`,t.alt=``,n.append(t),n.classList.add(`no-gl`,`is-on`))},t.src=e};if(a||n.classList.add(`no-gl`),t)return i.remove(),o(),{play(){}};let s=0,c=()=>{a&&a(i),!i.paused&&!i.ended&&(s=i.requestVideoFrameCallback?i.requestVideoFrameCallback(c):requestAnimationFrame(c))};return i.addEventListener(`ended`,()=>{a&&a(i)}),{play(){var e;n.classList.add(`is-on`);let t=(e=i.play)==null?void 0:e.call(i);t&&t.then?t.then(c,()=>{cancelAnimationFrame(s),i.remove(),o()}):c()}}}var A=e=>Math.round(e*10)/10;function pe(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}function me(e,t,n,r){let i=Array.from({length:Math.floor(e/26)},(n,r)=>{let i=-18-r*26,a=Math.sin((r+1)/(e/26+1)*Math.PI);return`M0 ${i} q ${A(t*.5*a)} -10 ${A(t*.86*a)} -24 M0 ${i} q ${A(-t*.5*a)} -10 ${A(-t*.86*a)} -24`}).join(` `);return`
    <path d="M0 0 C ${t} ${A(-e*.25)}, ${A(t*1.05)} ${A(-e*.75)}, 0 ${-e} C ${A(-t*1.05)} ${A(-e*.75)}, ${-t} ${A(-e*.25)}, 0 0Z" fill="${n}"/>
    <path d="${i}" stroke="${r}" stroke-width="1.1" fill="none" opacity=".35"/>
    <path d="M0 0 Q 3 ${A(-e*.5)} 0 ${-e}" stroke="${r}" stroke-width="2.4" fill="none" opacity=".7"/>`}function he(e=`op-side op-side-l`){let t=pe(7);return`
<svg class="${e}" viewBox="0 0 170 1000" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="g-leaf-a" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#4d8a2c"/><stop offset=".55" stop-color="#8dbf45"/><stop offset="1" stop-color="#c9e27a"/></linearGradient>
    <linearGradient id="g-leaf-b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3f7a26"/><stop offset=".6" stop-color="#74ab3b"/><stop offset="1" stop-color="#b4d66a"/></linearGradient>
  </defs>
  <g filter="url(#wc-edge)">${[[10,1030,18,600,86,`g-leaf-a`],[-30,880,38,470,78,`g-leaf-b`],[40,800,10,420,70,`g-leaf-a`],[-20,660,44,380,72,`g-leaf-b`],[0,540,26,360,66,`g-leaf-a`],[-30,420,50,320,62,`g-leaf-b`],[-10,330,20,300,58,`g-leaf-a`],[-30,200,46,260,54,`g-leaf-b`],[-20,110,28,200,46,`g-leaf-a`]].map(([e,n,r,i,a,o])=>`<g transform="translate(${e} ${n}) rotate(${r+A(t()*6-3)})">${me(i,a,`url(#${o})`,`#2f6a22`)}</g>`).join(``)}</g>
</svg>`}function ge(e=`op-side op-side-r`){return`
<svg class="${e}" viewBox="0 0 130 1000" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="g-saree-r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c22d3d"/><stop offset=".5" stop-color="#a51d32"/><stop offset="1" stop-color="#8a1528"/></linearGradient>
    <pattern id="p-lace" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect x="12" width="28" height="24" fill="#f6e3b0"/>
      <circle cx="12" cy="12" r="11" fill="#f6e3b0" stroke="#c49a3c" stroke-width="1.6"/>
      <circle cx="12" cy="12" r="5" fill="none" stroke="#c49a3c" stroke-width="1"/>
      <circle cx="12" cy="12" r="1.8" fill="#b8862c"/>
      <circle cx="27" cy="0" r="2.2" fill="#c49a3c"/><circle cx="27" cy="24" r="2.2" fill="#c49a3c"/>
      <path d="M34 0 V24" stroke="#b8862c" stroke-width="1.4"/>
    </pattern>
  </defs>
  <g filter="url(#wc-edge)">
    <rect x="38" y="-10" width="180" height="1020" fill="url(#g-saree-r)"/>
    ${[56,70,84,98,112,126].map((e,t)=>`<path d="M${e} 0 C ${e+(t%2?8:-6)} 260, ${e+(t%2?-6:10)} 620, ${e+4} 1000" stroke="${t%2?`#7d1426`:`#e2575f`}" stroke-width="${t%2?7:4}" fill="none" opacity="${t%2?.35:.25}"/>`).join(``)}
    <g fill="#e9be5c" opacity=".8">${Array.from({length:16},(e,t)=>`<path d="M${72+t%2*34} ${40+t*62-7} c 5 4, 5 10, 0 14 c -5 -4, -5 -10, 0 -14Z" />`).join(``)}</g>
    <!-- gold lace border with scallops facing the sky -->
    <rect x="0" y="-10" width="40" height="1020" fill="url(#p-lace)"/>
    <path d="M40 -10 V 1010" stroke="#9b7322" stroke-width="2"/>
    <path d="M46 -10 V 1010" stroke="#e8c770" stroke-width="3"/>
  </g>
</svg>`}var j=e=>Math.round(e*100)/100;function M(e,t,n,r){let i=[];for(let a=0;a<r;a++){let o=r===1?.5:a/(r-1),s=(1-o)**2*e[0]+2*(1-o)*o*t[0]+o*o*n[0],c=(1-o)**2*e[1]+2*(1-o)*o*t[1]+o*o*n[1];i.push([s,c])}return i}var N=(e,t,n,r=``)=>e.map(([e,i])=>`<circle cx="${j(e)}" cy="${j(i)}" r="${t}" fill="${n}" ${r}/>`).join(``);function P(e,t,n,r){let i=M([e-n,t+4],[e,t-4],[e+n,t+4],13),a=M([e-n,t+4],[e-n-4,t+r/2],[e-n+1,t+r],9),o=M([e+n,t+4],[e+n+4,t+r/2],[e+n-1,t+r],9),s=M([e-n+3,t+5],[e-n+1,t+r/2],[e-n+5,t+r-4],8),c=M([e+n-3,t+5],[e+n-1,t+r/2],[e+n-5,t+r-4],8);return`<g class="mundavalya" stroke="#b8a98a" stroke-width=".3">
    ${N(i,1.9,`#fffdf6`)}${N(a,1.7,`#fffdf6`)}${N(o,1.7,`#fffdf6`)}
    ${N(s,1.4,`#f7efdc`)}${N(c,1.4,`#f7efdc`)}
    <circle cx="${e-n+1}" cy="${t+r+3}" r="2.4" fill="url(#g-gold)" stroke="none"/>
    <circle cx="${e+n-1}" cy="${t+r+3}" r="2.4" fill="url(#g-gold)" stroke="none"/>
  </g>`}function _e(e,t,n,r=7){let i=``;for(let n=0;n<r;n++){let a=n===0||n===r-1||n===Math.floor(r/2);i+=`<ellipse cx="${j(e)}" cy="${j(t+n*2.6)}" rx="8.4" ry="2.6" fill="none" stroke="${a?`url(#g-gold)`:`#2f8a4c`}" stroke-width="${a?1.7:2}"/>`,a||(i+=`<ellipse cx="${j(e-2)}" cy="${j(t+n*2.6-.6)}" rx="3" ry=".6" fill="#9fe0b0" opacity=".7"/>`)}return`<g transform="rotate(${n} ${e} ${t})">${i}</g>`}function ve(){let e=M([115,170],[135,268],[156,170],24);return`
  <g class="groom">
    <!-- pheta tail (shemla) behind -->
    <path d="M110 96 C 96 120, 104 150, 92 182 C 88 196, 96 206, 100 196 C 108 168, 116 132, 118 104Z" fill="url(#g-pheta)" opacity=".95"/>
    <path d="M104 150 l-6 30" stroke="#d9b36a" stroke-width="2" opacity=".8"/>

    <!-- legs: churidar -->
    <path d="M110 380 L106 498 L128 498 L134 386Z" fill="url(#g-ivory)" stroke="#d8c6a2" stroke-width=".8"/>
    <path d="M140 386 L144 498 L166 498 L162 380Z" fill="url(#g-ivory)" stroke="#d8c6a2" stroke-width=".8"/>
    <g stroke="#dccaa6" stroke-width=".8" fill="none">
      <path d="M108 470 q 9 4 19 0 M108 478 q 9 4 19 0 M107 486 q 9 4 20 0"/>
      <path d="M145 470 q 9 4 19 0 M145 478 q 9 4 19 0 M146 486 q 9 4 20 0"/>
    </g>
    <!-- mojari -->
    <path d="M104 496 h26 c 2 8 -4 12 -14 12 c -8 0 -18 -2 -22 -6 c 2 -4 6 -6 10 -6Z" fill="url(#g-gold)"/>
    <path d="M142 496 h26 c 4 0 8 2 10 6 c -4 4 -14 6 -22 6 c -10 0 -16 -4 -14 -12Z" fill="url(#g-gold)"/>

    <!-- sherwani -->
    <path d="M100 166 C 112 158, 158 158, 170 166 L184 206 L176 262 L190 392 L80 392 L94 262 L86 206Z" fill="url(#g-ivory)" stroke="#d6c29b" stroke-width="1"/>
    <path d="M80 392 L190 392 L188 380 L82 380Z" fill="url(#g-gold)" opacity=".9"/>
    <path d="M84 376 L186 376" stroke="#c9a45c" stroke-width=".8" stroke-dasharray="2 3"/>
    <!-- side folds -->
    <path d="M110 270 C 106 320, 104 350, 100 378 M162 270 C 166 320, 170 350, 172 378" stroke="#e2d2b2" stroke-width="1.4" fill="none"/>
    <!-- placket + buttons -->
    <path d="M135 166 L135 380" stroke="#c9a45c" stroke-width="1.6"/>
    ${[190,210,230,250,270].map(e=>`<circle cx="135" cy="${e}" r="2.6" fill="url(#g-gold)"/>`).join(``)}
    <!-- brocade motifs -->
    <g fill="#d9bf86" opacity=".55">
      ${[[112,300],[158,300],[104,340],[166,340],[120,360],[150,360]].map(([e,t])=>`<path d="M${e} ${t-4} l3 4 -3 4 -3 -4Z"/>`).join(``)}
    </g>

    <!-- shela (stole) draped diagonally -->
    <path d="M166 166 C 150 200, 120 236, 98 262 L 92 250 C 112 226, 140 196, 156 164Z" fill="url(#g-shela)" opacity=".9"/>
    <path d="M98 262 L 92 250 L 88 300 L 98 302Z" fill="url(#g-shela)" opacity=".85"/>
    <path d="M88 296 L 98 298" stroke="url(#g-gold)" stroke-width="3"/>

    <!-- arms -->
    <path d="M100 168 C 88 178, 84 230, 84 292 L 98 294 C 100 240, 102 200, 106 184Z" fill="url(#g-ivory)" stroke="#d6c29b" stroke-width="1"/>
    <path d="M84 286 L 98 288" stroke="url(#g-gold)" stroke-width="3"/>
    <ellipse cx="91" cy="300" rx="7.5" ry="9" fill="url(#g-skin)"/>
    <path d="M170 168 C 184 182, 192 230, 196 284 L 182 288 C 178 238, 172 204, 164 186Z" fill="url(#g-ivory)" stroke="#d6c29b" stroke-width="1"/>
    <path d="M182 282 L 196 280" stroke="url(#g-gold)" stroke-width="3"/>

    <!-- neck & collar -->
    <path d="M128 140 L128 162 L142 162 L142 140Z" fill="url(#g-skin)"/>
    <path d="M122 160 C 128 166, 142 166, 148 160 L148 168 C 142 174, 128 174, 122 168Z" fill="url(#g-ivory)" stroke="#c9a45c" stroke-width="1"/>

    <!-- rudraksha mala -->
    <g>${N(e,3,`#7a4428`,`stroke="#4e2a18" stroke-width=".6"`)}</g>
    <circle cx="135.5" cy="222" r="4.2" fill="#8a4c2a" stroke="url(#g-gold)" stroke-width="1.2"/>
    <path d="M135.5 226 l-2 8 h4Z" fill="#c9a45c"/>

    <!-- head -->
    <ellipse cx="111" cy="122" rx="4" ry="7" fill="#c98c66"/>
    <ellipse cx="159" cy="122" rx="4" ry="7" fill="#c98c66"/>
    <ellipse cx="135" cy="122" rx="23" ry="27" fill="url(#g-skin)"/>
    <path d="M113 108 C 112 118, 113 124, 115 128 L 117 110Z M157 108 C 158 118, 157 124, 155 128 L 153 110Z" fill="#2a1a15"/>
    <!-- face -->
    <path d="M122 117 q 5 -3 10 0 M138 117 q 5 -3 10 0" stroke="#2a1a15" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M123 123 q 4 3 8 0 M139 123 q 4 3 8 0" stroke="#3a2520" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M135 124 q -2 8 1 10" stroke="#a86e4e" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M126 138 C 130 134, 134 136, 135 137 C 136 136, 140 134, 144 138 C 140 137, 136 139, 135 139 C 134 139, 130 137, 126 138Z" fill="#2a1a15"/>
    <path d="M129 142 q 6 4 12 0" stroke="#8f4a3e" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="124" cy="131" rx="4" ry="2.5" fill="#e08f80" opacity=".35"/>
    <ellipse cx="146" cy="131" rx="4" ry="2.5" fill="#e08f80" opacity=".35"/>
    <path d="M135 104 v6" stroke="#c0392b" stroke-width="2.2" stroke-linecap="round"/>

    <!-- pheta (turban) -->
    <path d="M108 110 C 102 86, 114 66, 135 64 C 158 64, 170 84, 163 110 C 150 102, 122 102, 108 110Z" fill="url(#g-pheta)"/>
    <g fill="none" stroke="#f2c98e" stroke-width="1.6" opacity=".9">
      <path d="M110 100 C 124 84, 150 80, 164 96"/>
      <path d="M109 90 C 124 74, 150 72, 162 84"/>
      <path d="M114 78 C 126 68, 146 66, 156 72"/>
    </g>
    <path d="M108 110 C 122 102, 150 102, 163 110" stroke="url(#g-gold)" stroke-width="3" fill="none"/>
    <!-- turra (fan crest) -->
    <path d="M152 70 C 150 56, 158 46, 168 44 C 166 54, 164 62, 158 72Z" fill="url(#g-pheta)" stroke="url(#g-gold)" stroke-width="1.4"/>
    <circle cx="154" cy="78" r="3.4" fill="url(#g-gold)"/>
    <circle cx="154" cy="78" r="1.4" fill="#c98b8f"/>

    ${P(135,106,24,40)}
  </g>`}function ye(){let e=M([253,170],[265,180],[277,170],11),t=M([249,176],[265,236],[281,176],15);return`
  <g class="bride">
    <!-- pallu flowing behind (right) -->
    <path d="M286 186 C 306 220, 312 300, 318 400 L 298 404 C 296 320, 290 240, 278 196Z" fill="url(#g-saree-dark)"/>
    <path d="M318 400 L 298 404 L 297 392 L 316 388Z" fill="url(#g-gold)"/>

    <!-- hair bun + gajra (behind head) -->
    <ellipse cx="289" cy="122" rx="15" ry="16" fill="url(#g-hair)"/>
    ${N(M([281,108],[300,112],[298,136],9),3.1,`#fffdf6`,`stroke="#e6dcc6" stroke-width=".6"`)}

    <!-- nauvari lower drape -->
    <path d="M240 250 L 290 250 L 306 500 L 224 500Z" fill="url(#g-saree)"/>
    <!-- kashta pleats (centre) -->
    <path d="M258 252 L 250 500 L 272 500 L 270 252Z" fill="url(#g-saree-dark)" opacity=".85"/>
    <g stroke="#e9b8b8" stroke-width=".9" opacity=".6"><path d="M256 300 L252 500 M262 300 L 260 500 M268 300 L 268 500"/></g>
    <!-- gold borders -->
    <path d="M224 500 L 306 500 L 305 486 L 225 486Z" fill="url(#g-gold)"/>
    <path d="M226 482 L 304 482" stroke="#f1dda0" stroke-width="1" stroke-dasharray="3 2"/>
    <path d="M259 256 C 256 330, 252 420, 250 486" stroke="url(#g-gold)" stroke-width="2.2" fill="none"/>
    <path d="M270 256 C 271 330, 272 420, 272 486" stroke="#e8c98a" stroke-width="1" fill="none" opacity=".8"/>
    <!-- paithani motifs -->
    <g fill="#f0cf86" opacity=".75">
      ${[[236,320],[292,320],[232,380],[296,380],[236,440],[292,440],[282,280],[244,280]].map(([e,t])=>`<path d="M${e} ${t-5} c 3 3, 3 7, 0 10 c -3 -3, -3 -7, 0 -10Z"/><circle cx="${e}" cy="${t+8}" r="1.2"/>`).join(``)}
    </g>
    <!-- feet -->
    <ellipse cx="252" cy="506" rx="11" ry="4.5" fill="url(#g-skin)"/>
    <ellipse cx="280" cy="506" rx="11" ry="4.5" fill="url(#g-skin)"/>
    <path d="M242 503 h20 M270 503 h20" stroke="url(#g-gold)" stroke-width="1.6"/>

    <!-- torso: sage blouse with midriff covered by pallu -->
    <path d="M244 178 C 252 172, 278 172, 286 178 L 292 222 L 288 252 L 242 252 L 238 222Z" fill="url(#g-sage)"/>
    <path d="M246 176 C 256 186, 274 186, 284 176" stroke="url(#g-gold)" stroke-width="2.4" fill="none"/>
    <!-- pallu across the torso over left shoulder -->
    <path d="M238 232 C 254 222, 272 204, 288 176 L 294 190 C 282 214, 266 238, 244 256 L 238 254Z" fill="url(#g-saree)"/>
    <path d="M288 176 L 294 190" stroke="url(#g-gold)" stroke-width="3"/>
    <path d="M240 236 C 256 226, 272 208, 288 182" stroke="url(#g-gold)" stroke-width="1.6" fill="none"/>
    <!-- waist band -->
    <path d="M240 248 L 290 248 L 290 256 L 240 256Z" fill="url(#g-gold)"/>
    <circle cx="265" cy="252" r="3" fill="#c98b8f"/>

    <!-- arms -->
    <!-- left (towards groom) -->
    <path d="M244 180 C 234 186, 230 204, 230 224 L 242 226 C 242 210, 244 196, 248 188Z" fill="url(#g-sage)"/>
    <path d="M230 222 L 242 224" stroke="url(#g-gold)" stroke-width="2.4"/>
    <path d="M231 224 C 226 250, 216 272, 208 288 L 218 294 C 226 278, 238 254, 242 226Z" fill="url(#g-skin)"/>
    ${_e(214,278,30,7)}
    <!-- right -->
    <path d="M286 180 C 296 186, 300 204, 300 224 L 288 226 C 288 210, 286 196, 282 188Z" fill="url(#g-sage)"/>
    <path d="M288 224 L 300 222" stroke="url(#g-gold)" stroke-width="2.4"/>
    <path d="M289 226 C 292 250, 296 272, 298 290 L 308 288 C 306 268, 302 248, 299 224Z" fill="url(#g-skin)"/>
    ${_e(303,270,-6,7)}
    <ellipse cx="303" cy="296" rx="6.5" ry="8" fill="url(#g-skin)"/>
    <path d="M300 300 q 3 4 7 0" stroke="#a86e4e" stroke-width=".8" fill="none"/>

    <!-- neck -->
    <path d="M259 156 L 259 176 L 271 176 L 271 156Z" fill="url(#g-skin)"/>
    <!-- saaj (long necklace) -->
    <path d="M249 176 Q 265 236 281 176" stroke="url(#g-gold)" stroke-width="1.6" fill="none"/>
    ${N(t.slice(1,-1),2.1,`url(#g-gold)`)}
    <path d="M265 204 l-5 7 5 8 5 -8Z" fill="url(#g-gold)"/><circle cx="265" cy="211" r="2" fill="#2f8a4c"/>
    <!-- thushi (choker) -->
    ${N(e,2.4,`url(#g-gold)`,`stroke="#8d6a2e" stroke-width=".4"`)}

    <!-- face -->
    <ellipse cx="265" cy="136" rx="21" ry="25" fill="url(#g-skin)"/>
    <!-- hair (centre parted, framing face) -->
    <path d="M243 138 C 240 112, 252 98, 265 98 C 280 98, 292 112, 287 138 C 284 124, 278 114, 265 112 C 252 114, 246 124, 243 138Z" fill="url(#g-hair)"/>
    <path d="M265 99 L 265 112" stroke="#c0392b" stroke-width="1.4"/>
    <!-- eyes, brows -->
    <path d="M252 128 q 5 -3 9 0 M269 128 q 5 -3 9 0" stroke="#2a1a15" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M252 134 q 4.5 3 9 0 M269 134 q 4.5 3 9 0" stroke="#2a1a15" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M251 134 l-2 -1.5 M279 134 l2 -1.5" stroke="#2a1a15" stroke-width="1"/>
    <!-- chandrakor (crescent bindi) -->
    <path d="M261 120 a 4.5 4.5 0 0 0 8 0 a 4 3.4 0 0 1 -8 0Z" fill="#b0262f"/>
    <circle cx="265" cy="116" r="1" fill="#fffdf6"/>
    <!-- nose, lips, blush -->
    <path d="M265 136 q -2 6 1 8" stroke="#a86e4e" stroke-width="1.1" fill="none" stroke-linecap="round"/>
    <path d="M259 150 q 6 4 12 0 q -6 1.6 -12 0Z" fill="#b5485a"/>
    <ellipse cx="254" cy="144" rx="4" ry="2.4" fill="#e08f80" opacity=".4"/>
    <ellipse cx="276" cy="144" rx="4" ry="2.4" fill="#e08f80" opacity=".4"/>
    <!-- nath (Maharashtrian pearl nose ring) -->
    <g>
      <path d="M268 143 C 275 144, 276 151, 271 154 C 268 156, 264 155, 263 151" fill="none" stroke="url(#g-gold)" stroke-width="1"/>
      ${N(M([268,143],[278,149],[264,154],7),1.2,`#fffdf6`,`stroke="#c8b88f" stroke-width=".3"`)}
      <circle cx="271" cy="149.5" r="1.4" fill="#c2185b"/>
      <circle cx="269" cy="152.5" r="1" fill="#2f8a4c"/>
    </g>
    <!-- earrings (bugadi + jhumka) -->
    <circle cx="245" cy="140" r="2" fill="url(#g-gold)"/><path d="M242 146 h6 l-3 7Z" fill="url(#g-gold)"/>
    <circle cx="285" cy="140" r="2" fill="url(#g-gold)"/><path d="M282 146 h6 l-3 7Z" fill="url(#g-gold)"/>

    ${P(265,112,22,42)}
  </g>`}function be(){return`
  <g class="hands">
    <ellipse cx="199" cy="296" rx="8" ry="8.5" fill="url(#g-skin)"/>
    <ellipse cx="208" cy="293" rx="7.5" ry="8" fill="#cf9470"/>
    <path d="M202 290 q 4 4 2 10" stroke="#a86e4e" stroke-width=".8" fill="none"/>
    <circle cx="206" cy="290" r="1.4" fill="#b0262f" opacity=".7"/>
  </g>`}function xe(e){let t={hero:[`#f3e2c6`,`#e9c9c3`,`#cfdcc0`],family:[`#f1e3cc`,`#dfe6d2`,`#efcfcc`],closing:[`#f6e8cf`,`#e6c7c2`,`#d7e1c8`],opening:[`#f6ead2`,`#ecd3cd`,`#dbe4cd`]},[n,r,i]=t[e]||t.hero;return`<g filter="url(#wc-wash)" opacity=".85">
    <ellipse cx="200" cy="300" rx="170" ry="210" fill="${n}"/>
    <ellipse cx="120" cy="230" rx="90" ry="120" fill="${r}" opacity=".7"/>
    <ellipse cx="290" cy="360" rx="100" ry="120" fill="${i}" opacity=".7"/>
  </g>
  <ellipse cx="200" cy="512" rx="140" ry="12" fill="#b99a6a" opacity=".18"/>`}function Se({variant:e=`hero`,background:t=!0,className:n=`couple`}={}){let{bride:r,groom:i}=u.couple;return`
<svg class="${n}" viewBox="0 0 400 540" role="img"
  aria-label="Watercolour illustration of ${r.firstName} in a Maharashtrian bridal nauvari saree with green bangles, nath and mundavalya, and ${i.firstName} in an ivory sherwani, pheta and rudraksha mala, holding hands">
  ${t?xe(e):``}
  <g filter="url(#wc-edge)">
    ${ve()}
    ${ye()}
    ${be()}
  </g>
</svg>`}var F=e=>Math.round(e*100)/100;function I(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}function L(e,t,n,r=`#f2a7b8`,i=`#f7d47a`){let a=``;for(let r=0;r<5;r++){let i=(r*72-90)*(Math.PI/180),o=e+Math.cos(i)*n*.55,s=t+Math.sin(i)*n*.55;a+=`<ellipse cx="${F(o)}" cy="${F(s)}" rx="${F(n*.48)}" ry="${F(n*.36)}" transform="rotate(${r*72} ${F(o)} ${F(s)})"/>`}return`<g><g fill="${r}">${a}</g><circle cx="${F(e)}" cy="${F(t)}" r="${F(n*.22)}" fill="${i}"/></g>`}var R=(e,t,n,r,i=`#7ea06a`)=>`<path d="M0 0 C ${n*.35} ${-n*.3}, ${n*.75} ${-n*.25}, ${n} 0 C ${n*.75} ${n*.25}, ${n*.35} ${n*.3}, 0 0Z" fill="${i}" transform="translate(${F(e)} ${F(t)}) rotate(${F(r)})"/>`;function Ce({className:e=`blossom`,seed:t=4}={}){let n=I(t),r=[`M60 48 C 70 80, 66 110, 80 140`,`M120 80 C 130 60, 150 40, 176 34`,`M170 98 C 178 126, 196 146, 214 170`,`M20 20 C 10 60, 14 100, 6 140`],i=``,a=[[30,22],[60,48],[92,68],[120,80],[150,90],[180,100],[210,108],[238,120],[70,96],[76,132],[140,58],[170,36],[186,128],[210,166],[12,70],[8,120]];return a.forEach(([e,t],r)=>{i+=R(e,t,18+n()*8,n()*360,r%3?`#86a873`:`#a7c08f`)}),a.forEach(([e,t],r)=>{let a=(n()-.5)*18,o=(n()-.5)*18,s=[`#f2a7b8`,`#f7c3cf`,`#e98aa3`,`#fbe1e7`][r%4];i+=L(e+a,t+o,9+n()*7,s),r%2&&(i+=`<circle cx="${F(e-a)}" cy="${F(t-o+8)}" r="3" fill="#f7c3cf"/>`)}),`<svg class="${e}" viewBox="0 0 260 190" aria-hidden="true" focusable="false">
    <g filter="url(#wc-edge)">
      <path d="M-10 -10 C 40 30, 70 60, 120 80 C 160 96, 200 100, 240 120" stroke="#7a5a44" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${r.map(e=>`<path d="${e}" stroke="#7a5a44" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join(``)}
      ${i}
    </g>
  </svg>`}function we(e,t,n){let r=`<path d="M${e-13} ${t} L ${e-9} ${t-n} L ${e+9} ${t-n} L ${e+13} ${t}Z" fill="url(#g-stone)"/>`;for(let i=0;i<7;i++){let a=t-18-i*((n-26)/6),o=20-i*1.4;r+=`<path d="M${F(e-o)} ${F(a)} h${F(o*2)} l -3 4 h${F(-(o*2-6))}Z" fill="#c79e74"/>`;for(let t of[-1,1]){let n=e+t*(o-2);r+=`<circle cx="${F(n)}" cy="${F(a-6)}" r="6" fill="url(#g-light)"/><path d="M${F(n)} ${F(a-11)} c 2.4 3, 2 5, 0 6 c -2 -1, -2.4 -3, 0 -6Z" fill="#ffb02e"/>`}}return r+=`<path d="M${e-8} ${t-n} h16 l -8 -12Z" fill="#c79e74"/><circle cx="${e}" cy="${t-n-14}" r="3" fill="url(#g-gold)"/>`,r+=`<path d="M${e-20} ${t} h40 v6 h-40Z" fill="#b98c62"/>`}function Te(){let e=``;for(let t=0;t<9;t++){let n=330-t*22,r=92-t*7.5-(t>6?(t-6)*6:0);if(e+=`<path d="M${F(300-r)} ${n} C ${F(300-r+4)} ${n-12}, ${F(300-r+6)} ${n-18}, ${F(300-r+8)} ${n-22} L ${F(300+r-8)} ${n-22} C ${F(300+r-6)} ${n-18}, ${F(300+r-4)} ${n-12}, ${F(300+r)} ${n}Z" fill="${t%2?`#e2bd92`:`#d8ae80`}"/>`,e+=`<path d="M${F(300-r+6)} ${n-4} H ${F(300+r-6)}" stroke="#b98c62" stroke-width="1.2"/>`,t<4)for(let t of[-1,1])e+=`<path d="M${F(300+t*(r-6))} ${n-2} l ${t*-8} 0 l ${t*4} -14Z" fill="#cfa274"/>`}return`
  <g class="temple">
    <!-- central rib of the spire -->
    ${e}
    <path d="M286 334 L 292 140 H 308 L 314 334Z" fill="#cf9f6f" opacity=".55"/>
    <!-- amalaka + kalash + flag -->
    <ellipse cx="300" cy="134" rx="24" ry="8" fill="#c99868"/>
    ${Array.from({length:9},(e,t)=>`<path d="M${280+t*5} 128 v 12" stroke="#a97c52" stroke-width="1"/>`).join(``)}
    <path d="M286 126 h28 l -6 -8 h-16Z" fill="#d8ae80"/>
    <path d="M300 92 C 312 100, 312 112, 300 118 C 288 112, 288 100, 300 92Z" fill="url(#g-gold)"/>
    <path d="M300 92 v -10" stroke="url(#g-gold)" stroke-width="2"/>
    <path d="M306 120 L 330 40" stroke="#7a5a44" stroke-width="2"/>
    <path d="M330 40 L 368 54 L 326 68Z" fill="#f08a24"/>
    <path d="M330 40 L 368 54 L 352 56Z" fill="#f5a64a"/>
    <!-- sanctum walls -->
    <path d="M198 334 H 402 V 400 H 198Z" fill="url(#g-stone)"/>
    <!-- mandapa (front hall) -->
    <path d="M168 330 H 432 L 420 318 H 180Z" fill="#c99868"/>
    <path d="M176 340 C 210 306, 390 306, 424 340Z" fill="#dcb488"/>
    <path d="M168 340 H 432 V 350 H 168Z" fill="#c79e74"/>
    ${[186,226,266,334,374,414].map(e=>`<rect x="${e-6}" y="350" width="12" height="62" fill="#e8c9a0"/><rect x="${e-9}" y="350" width="18" height="6" fill="#c79e74"/><rect x="${e-9}" y="404" width="18" height="8" fill="#c79e74"/>`).join(``)}
    <!-- garbhagriha door with toran -->
    <path d="M276 412 V 372 C 276 356, 324 356, 324 372 V 412Z" fill="#7a4a2c"/>
    <path d="M282 412 V 374 C 282 362, 318 362, 318 374 V 412Z" fill="#a7663a"/>
    <circle cx="300" cy="392" r="10" fill="url(#g-light)"/>
    <path d="M300 384 c 3 4, 3 7, 0 9 c -3 -2, -3 -5, 0 -9Z" fill="#ffb02e"/>
    <path d="M172 356 C 200 370, 240 370, 266 356 M334 356 C 360 370, 400 370, 428 356" stroke="#f39c1e" stroke-width="5" stroke-dasharray="1 5" stroke-linecap="round" fill="none"/>
    <!-- plinth & steps -->
    <path d="M150 412 H 450 V 426 H 150Z" fill="#c79e74"/>
    <path d="M250 426 H 350 V 434 H 250Z M240 434 H 360 V 442 H 240Z" fill="#d8ae80"/>
  </g>`}function Ee(){let e=I(9),t=``;for(let[n,r]of[[40,1],[560,-1]]){for(let i=0;i<16;i++){let i=n+r*e()*90,a=470+e()*46;t+=R(i,a,16+e()*10,e()*360,e()>.5?`#7ea06a`:`#9cba84`)}for(let i=0;i<9;i++){let a=n+r*e()*86,o=468+e()*44;t+=i%3?L(a,o,9+e()*4,e()>.5?`#f2a7b8`:`#fbe1e7`):`<g>${Array.from({length:10},(e,t)=>{let n=t/10*Math.PI*2;return`<circle cx="${F(a+Math.cos(n)*5)}" cy="${F(o+Math.sin(n)*5)}" r="3.6" fill="#f39c1e"/>`}).join(``)}<circle cx="${F(a)}" cy="${F(o)}" r="4.5" fill="#f7c53b"/></g>`}}let n=Se({variant:`hero`,background:!1}).replace(`<svg class="couple"`,`<svg class="couple" x="200" y="226" width="200" height="270"`);return`
<svg class="hero-scene" viewBox="0 0 600 520" role="img" aria-label="Watercolour scene of a stone temple with a saffron flag and lamp towers, flowering branches, and the bride and groom standing in the courtyard">
  <defs>
    <linearGradient id="g-stone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8ae80"/><stop offset=".5" stop-color="#ecd1ac"/><stop offset="1" stop-color="#c99868"/></linearGradient>
    <linearGradient id="g-court" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e4cc"/><stop offset="1" stop-color="#e6cfa9"/></linearGradient>
  </defs>
  <g filter="url(#wc-wash)" opacity=".7">
    <ellipse cx="300" cy="300" rx="260" ry="170" fill="#fdf1dc"/>
    <ellipse cx="300" cy="470" rx="900" ry="70" fill="#f1dcc0"/>
  </g>
  <path d="M-1400 446 C -400 430, 120 424, 300 424 C 480 424, 1000 430, 2000 446 V 560 H -1400Z" fill="url(#g-court)"/>
  <path d="M200 520 L 250 442 H 350 L 400 520Z" fill="#ead6b6" opacity=".9"/>
  <g filter="url(#wc-edge)">
    ${we(110,446,190)}
    ${we(490,446,190)}
    ${Te()}
  </g>
  <ellipse cx="300" cy="494" rx="80" ry="9" fill="#a88a64" opacity=".25"/>
  ${n}
  <g filter="url(#wc-edge)">${t}</g>
</svg>`}function De(){let e=I(21),t=``;for(let n=0;n<460;n++){let r=e()*Math.PI,i=Math.sqrt(e()),a=300+Math.cos(r)*230*i*(e()>.5?1:-1),o=190-Math.sin(r)*140*i+e()*30,s=[`url(#g-gold)`,`#e9d29a`,`#c9a45c`,`#f4e3ad`,`#a7c08f`][n%5];t+=R(a,o,10+e()*9,e()*360,s)}for(let n=0;n<44;n++){let r=e()*Math.PI,i=Math.sqrt(e())*.95;t+=L(300+Math.cos(r)*220*i*(e()>.5?1:-1),180-Math.sin(r)*130*i+e()*30,6+e()*4,n%2?`#f7c3cf`:`#ffffff`,`#c9a45c`)}return`
<svg class="tree-art" viewBox="0 0 600 440" role="img" aria-label="A golden tree with two intertwined trunks and deep roots, symbolising two families growing together">
  <g filter="url(#wc-edge)">
    <!-- roots -->
    <g stroke="url(#g-gold)" fill="none" stroke-linecap="round">
      <path d="M296 380 C 260 396, 200 402, 140 412" stroke-width="4"/><path d="M304 380 C 340 396, 400 402, 460 412" stroke-width="4"/>
      <path d="M298 384 C 280 404, 250 420, 220 430" stroke-width="3"/><path d="M302 384 C 320 404, 350 420, 380 430" stroke-width="3"/>
      <path d="M300 386 V 432" stroke-width="2.5"/>
    </g>
    <!-- two trunks twisting together -->
    <path d="M276 384 C 262 340, 318 316, 300 272 C 290 248, 280 230, 284 200 L 296 200 C 294 228, 302 246, 312 270 C 332 320, 276 340, 292 384Z" fill="url(#g-gold)"/>
    <path d="M324 384 C 338 340, 282 316, 300 272 C 310 248, 320 230, 316 200 L 304 200 C 306 228, 298 246, 288 270 C 268 320, 324 340, 308 384Z" fill="url(#g-gold-ink)" opacity=".95"/>
    <g stroke="url(#g-gold)" fill="none" stroke-linecap="round">${[`M296 300 C 280 250, 240 220, 170 200`,`M300 290 C 300 240, 310 190, 300 110`,`M304 300 C 330 250, 370 220, 440 196`,`M250 228 C 220 200, 190 170, 150 150`,`M350 228 C 380 200, 410 170, 452 150`,`M300 200 C 270 170, 250 140, 236 100`,`M300 200 C 330 170, 350 140, 366 100`,`M210 210 C 180 214, 140 220, 100 214`,`M390 210 C 420 214, 460 220, 500 214`].map((e,t)=>`<path d="${e}" stroke-width="${t<3?7:4}"/>`).join(``)}</g>
    ${t}
    <path d="M200 386 H 400" stroke="url(#g-gold)" stroke-width="1.5"/>
  </g>
</svg>`}var z=(e,t,n,r,i,a=.32,o=`rgba(255,255,255,.35)`)=>`<g transform="translate(${F(e)} ${F(t)}) rotate(${F(r)})"><path d="M0 0 C ${F(n*.3)} ${F(-n*a)}, ${F(n*.72)} ${F(-n*a*.9)}, ${n} 0 C ${F(n*.72)} ${F(n*a*.9)}, ${F(n*.3)} ${F(n*a)}, 0 0Z" fill="${i}"/><path d="M${F(n*.08)} 0 L${F(n*.9)} 0" stroke="${o}" stroke-width=".7"/></g>`,Oe=(e,t=`#6f7f78`)=>`<path d="${e}" stroke="${t}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;function B(e,t,n,r=`#f3c9bd`,i=`#e3a594`){let a=``;for(let r=0;r<5;r++){let i=(r*72-90)*Math.PI/180,o=e+Math.cos(i)*n*.5,s=t+Math.sin(i)*n*.5;a+=`<ellipse cx="${F(o)}" cy="${F(s)}" rx="${F(n*.46)}" ry="${F(n*.38)}" transform="rotate(${r*72} ${F(o)} ${F(s)})"/>`}return`<g><g fill="${r}" stroke="${i}" stroke-width=".5">${a}</g><circle cx="${F(e)}" cy="${F(t)}" r="${F(n*.2)}" fill="#e7b85c"/></g>`}function ke(e,t,n){let r=``,i=(i,a,o,s,c,l,u=.86)=>{for(let d=0;d<i;d++){let f=(d*360/i+s)*Math.PI/180,p=e+Math.cos(f)*n*a,m=t+Math.sin(f)*n*a*u;r+=`<circle cx="${F(p)}" cy="${F(m)}" r="${F(n*o)}" fill="${c}" stroke="${l}" stroke-width=".7"/>`}};i(8,.6,.44,10,`url(#orn-rose-o)`,`#1c2a4d`),i(6,.36,.38,35,`url(#orn-rose-m)`,`#22335d`),i(5,.17,.3,0,`url(#orn-rose-i)`,`#25375f`),r+=`<circle cx="${e}" cy="${F(t-n*.02)}" r="${F(n*.2)}" fill="#22325a"/>`;let a=(r,i,a,o,s,c,l)=>`<path d="M${F(e+n*r)} ${F(t+n*i)} Q ${F(e+n*(r+a)/2)} ${F(t+n*(Math.min(i,o)-s))} ${F(e+n*a)} ${F(t+n*o)}" stroke="${c}" stroke-width="${l}" fill="none" stroke-linecap="round"/>`;return r+=a(-.2,.06,.2,.04,.26,`#8ea4cf`,1.1)+a(-.1,.1,.12,.08,.16,`#7d95c4`,1)+a(-.3,.2,.32,.18,.12,`rgba(160,182,222,.55)`,.9),r+=a(-.78,-.12,.05,-.8,.12,`rgba(176,196,232,.55)`,1)+a(.12,-.8,.8,-.1,.1,`rgba(176,196,232,.45)`,1)}function V(e=`ornament`){let t=e=>{let t=t=>160+e*t,n=t=>e===1?t:180-t,r=Oe(`M${t(8)} 45 C ${t(50)} 41, ${t(96)} 47, ${t(150)} 43`);for(let[e,i,a,o,s,c]of[[142,-1,18,-10,`#4a5772`],[140,1,16,16,`#5b6883`],[130,-2,20,-32,`#66728d`],[128,2,19,34,`#56637e`],[114,-3,22,-44,`#7fa79a`],[112,3,21,46,`#e8bca9`,.34],[100,-3,24,-58,`#e3b19d`,.34],[98,3,22,56,`#5f8f84`],[84,-4,26,-66,`#4e5b77`],[82,4,25,64,`#6e9a8e`],[66,-4,28,-74,`#e6b6a3`,.34],[64,4,27,70,`#4a5772`],[50,-3,28,-82,`#5f8f84`],[48,4,28,80,`#ebc2b0`,.34],[34,-3,28,-94,`#e2ab96`,.34],[32,3,26,96,`#3f4b66`]])r+=z(t(e),44+i,a,n(o*.62),s,c||.3);return r+=B(t(76),35,10)+B(t(90),52,9.5,`#f6d6cb`)+B(t(62),54,8,`#f6d6cb`)+B(t(104),37,7.5)+B(t(118),50,6,`#f6d6cb`),r+=`<circle cx="${t(126)}" cy="35" r="2.3" fill="#eebfae"/><circle cx="${t(132)}" cy="52" r="1.9" fill="#eebfae"/><circle cx="${t(96)}" cy="26" r="1.8" fill="#eebfae"/>`};return`<svg class="${e}" viewBox="0 0 320 88" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="orn-rose-o" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#5a74a8"/><stop offset=".6" stop-color="#34497a"/><stop offset="1" stop-color="#1f2f55"/></radialGradient>
    <radialGradient id="orn-rose-m" cx="50%" cy="25%" r="75%"><stop offset="0" stop-color="#7189bb"/><stop offset="1" stop-color="#2b3e6b"/></radialGradient>
    <radialGradient id="orn-rose-i" cx="50%" cy="20%" r="80%"><stop offset="0" stop-color="#6880b3"/><stop offset="1" stop-color="#26385f"/></radialGradient>
    <filter id="orn-wc" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale=".9"/></filter>
  </defs>
  <g filter="url(#orn-wc)">
  <g opacity=".93">${t(1)}${t(-1)}</g>
  ${z(152,28,22,-116,`#e9bba8`,.34)}${z(168,28,22,-64,`#e9bba8`,.34)}${z(158,24,18,-96,`#5f8f84`)}${z(154,62,22,114,`#3f4b66`)}${z(166,62,22,66,`#4b5873`)}${z(160,64,18,92,`#56637e`)}
  ${ke(160,44,25)}
  </g>
</svg>`}function Ae(e=1,t=`cloud`){let n=I(e),r=``;for(let e=0;e<9;e++){let t=40+e*22+n()*10,i=70-Math.sin(e/8*Math.PI)*26+n()*10;r+=`<circle cx="${F(t)}" cy="${F(i)}" r="${F(22+n()*18)}"/>`}return`<svg class="${t}" viewBox="0 0 280 130" aria-hidden="true" focusable="false">
    <g fill="#ffffff" filter="url(#cloud-blur)">${r}<ellipse cx="140" cy="92" rx="118" ry="24"/></g>
    <g fill="#dbeaf6" opacity=".55" filter="url(#cloud-blur)"><ellipse cx="150" cy="104" rx="100" ry="12"/></g>
  </svg>`}function H(e,t,n,r){let i=Math.ceil(e/n)+2,a=Math.ceil(t/n)+2,o=new Float32Array(i*a).map(()=>r()),s=new Float32Array(e*t);for(let r=0;r<t;r++){let t=r/n,a=Math.floor(t),c=t-a,l=c*c*(3-2*c);for(let t=0;t<e;t++){let c=t/n,u=Math.floor(c),d=c-u,f=d*d*(3-2*d),p=o[a*i+u],m=o[a*i+u+1],h=o[(a+1)*i+u],g=o[(a+1)*i+u+1];s[r*e+t]=(p+(m-p)*f)*(1-l)+(h+(g-h)*f)*l}}return s}function je({frames:e=28,w:t=160,h:n=284,cx:r=.5,cy:i=.55,seed:a=7}={}){let o=a>>>0,s=()=>(o=o*1664525+0x3c6ef35f>>>0)/4294967296,c=H(t,n,46,s),l=H(t,n,18,s),u=H(t,n,5,s),d=new Float32Array(t*n),f=Math.hypot(Math.max(r,1-r),Math.max(i,1-i)*(n/t)),p=1/0,m=-1/0;for(let e=0;e<n;e++)for(let a=0;a<t;a++){let o=e*t+a,s=.5*(Math.hypot(a/t-r,(e/n-i)*n/t)/f)+.3*c[o]+.15*l[o]+.05*u[o];d[o]=s,s<p&&(p=s),s>m&&(m=s)}let h=document.createElement(`canvas`);h.width=t,h.height=n*e;let g=h.getContext(`2d`);if(!g)return null;let _=g.createImageData(t,n*e),v=.075;for(let r=0;r<e;r++){let i=r/(e-1),a=p-v+(m-p+2*v)*(i*i*(3-2*i)*.6+i*.4),o=r*t*n*4;for(let i=0;i<t*n;i++){let t=(d[i]-(a-v))/(2*v),n=t<=0?0:t>=1?1:t*t*(3-2*t);_.data[o+i*4+3]=r===e-1?0:Math.round(n*255)}}return g.putImageData(_,0,0),new Promise(e=>h.toBlob(t=>e(t?URL.createObjectURL(t):null),`image/png`))}var Me=60,Ne=2400;function Pe(){let e=Math.min(Math.max(innerWidth/Math.max(innerHeight,1),.4),2.4);return e<1?{w:150,h:Math.round(150/e)}:{w:Math.round(200*e),h:200}}function Fe({music:e}){let t=document.getElementById(`opening`);if(!t)return;let n=document.getElementById(`main`),r=document.documentElement;r.classList.add(`is-locked`),n==null||n.setAttribute(`inert`,``);let i=b(),a=[],o=fe(t,{calm:i}),s=(e,n)=>a.push(setTimeout(()=>t.classList.add(`stage-${e}`),i?0:n)),c=()=>{s(0,0),s(1,80),s(2,1600),o&&a.push(setTimeout(()=>o.play(),i?0:1600));let e=o?5600:4e3;s(3,e);let n=t.querySelector(`.op-type`);if(!n)return;let r=n.dataset.text||``;n.innerHTML=[...r].map((e,t)=>`<span class="dl" style="--i:${t}">${e===` `?`&nbsp;`:e.replace(/[<&>]/g,``)}</span>`).join(``);let c=()=>{var e;return(e=n.closest(`.op-tap`))==null?void 0:e.classList.add(`is-typed`)};i?c():a.push(setTimeout(c,e+r.length*60+900))},l=[...t.querySelectorAll(`img`)],u=!1,d=()=>{u||(u=!0,requestAnimationFrame(()=>requestAnimationFrame(c)))};if(Promise.all(l.map(e=>e.decode?e.decode().catch(()=>{}):Promise.resolve())).then(d),a.push(setTimeout(d,1500)),!i){let e=()=>{var e;return(e=je({frames:Me,...Pe()}))==null?void 0:e.then(e=>{e&&t.isConnected&&(t.style.setProperty(`--wc-mask`,`url("${e}")`),t.style.setProperty(`--wc-frames`,Me),t.style.setProperty(`--wc-steps`,59),t.style.setProperty(`--wc-dur`,`${Ne}ms`),t.classList.add(`has-wc`))})};(window.requestIdleCallback||(e=>setTimeout(e,200)))(()=>{try{e()}catch{}})}let f=(e,t)=>{if(i)return;let n=document.createElement(`div`);n.className=`tap-splash`,n.setAttribute(`aria-hidden`,`true`),n.style.left=`${e}px`,n.style.top=`${t}px`,n.innerHTML=`<i class="ts-blot"></i><i class="ts-ring"></i>`+Array.from({length:9},(e,t)=>`<i class="ts-drop" style="--a:${t*40+Math.round(Math.random()*18)}deg;--d:${(.75+Math.random()*.5).toFixed(2)}"></i>`).join(``),document.body.appendChild(n),setTimeout(()=>n.remove(),1400)},p=!1,m=()=>{if(p)return;p=!0,a.forEach(clearTimeout),t.classList.add(`stage-0`,`stage-1`,`stage-2`,`stage-3`,`is-leaving`),e==null||e.start(),r.classList.remove(`is-locked`),n==null||n.removeAttribute(`inert`),document.body.classList.add(`is-open`);let o=document.querySelector(`.hf-video`);o&&(i?o.remove():(o.addEventListener(`ended`,()=>{o.classList.add(`is-done`),setTimeout(()=>o.remove(),1200)},{once:!0}),setTimeout(()=>{var e;return(e=o.play)==null||(e=e.call(o))==null?void 0:e.catch(()=>o.remove())},800))),window.scrollTo(0,0),setTimeout(()=>t.remove(),i?0:3e3)};t.addEventListener(`click`,e=>{if(!e.target.closest(`.music-btn`)){if(!p){var n;let r=(n=t.querySelector(`.op-type`))==null?void 0:n.getBoundingClientRect(),i=!e.clientX&&!e.clientY;f(i&&r?r.left+r.width/2:e.clientX,i&&r?r.top+r.height/2:e.clientY)}m()}}),t.addEventListener(`keydown`,e=>{if(e.key===`Enter`||e.key===` `||e.key===`Escape`){var n;e.preventDefault();let r=(n=t.querySelector(`.op-type`))==null?void 0:n.getBoundingClientRect();!p&&r&&f(r.left+r.width/2,r.top+r.height/2),m()}})}var Ie=[`#f7c3cf`,`#f2a7b8`,`#fbe1e7`,`#ffffff`,`#fff6dc`,`#f1dca0`,`#e98aa3`];function Le(){let e=document.getElementById(`petals`);if(!e)return;let t=e.getContext(`2d`),n=0,r=0,i=1,a=[],o=!0,s=b(),c=(e,t,i=!1)=>({x:e==null?Math.random()*n:e,y:t==null?-20-Math.random()*r:t,s:6+Math.random()*8,vy:i?-2-Math.random()*3:.35+Math.random()*.7,vx:i?(Math.random()-.5)*6:(Math.random()-.3)*.5,rot:Math.random()*Math.PI*2,vr:(Math.random()-.5)*.03,sway:Math.random()*Math.PI*2,flip:Math.random()*Math.PI*2,color:Ie[Math.random()*Ie.length|0],burst:i,life:i?260:1/0});function l(){i=Math.min(window.devicePixelRatio||1,2),n=window.innerWidth,r=window.innerHeight,e.width=n*i,e.height=r*i,t.setTransform(i,0,0,i,0,0);let o=s?0:n<640?12:22;for(;a.filter(e=>!e.burst).length<o;)a.push(c())}function u(e){t.save(),t.translate(e.x,e.y),t.rotate(e.rot),t.scale(1,.55+.45*Math.abs(Math.cos(e.flip))),t.globalAlpha=e.burst?Math.min(1,e.life/80)*.9:.78,t.fillStyle=e.color,t.beginPath(),t.moveTo(0,-e.s),t.bezierCurveTo(e.s*.9,-e.s*.6,e.s*.7,e.s*.7,0,e.s),t.bezierCurveTo(-e.s*.7,e.s*.7,-e.s*.9,-e.s*.6,0,-e.s),t.fill(),t.globalAlpha*=.35,t.strokeStyle=`#ffffff`,t.lineWidth=.8,t.beginPath(),t.moveTo(0,-e.s*.6),t.lineTo(0,e.s*.6),t.stroke(),t.restore()}function d(){if(o){t.clearRect(0,0,n,r);for(let e of a)e.sway+=.012,e.flip+=.02,e.burst&&(e.vy+=.06,e.vx*=.985,e.life--),e.x+=e.vx+(e.burst?0:Math.sin(e.sway)*.45),e.y+=e.vy,e.rot+=e.vr,!e.burst&&(e.y>r+20||e.x<-30||e.x>n+30)&&Object.assign(e,c(void 0,-20)),u(e);a=a.filter(e=>e.life>0),requestAnimationFrame(d)}}window.addEventListener(`resize`,l),window.addEventListener(`petal-burst`,e=>{let{x:t=n/2,y:i=r/2}=e.detail||{};for(let e=0;e<(s?0:40);e++)a.push(c(t,i,!0))}),document.addEventListener(`visibilitychange`,()=>{o=!document.hidden,o&&requestAnimationFrame(d)}),l(),requestAnimationFrame(d)}function Re(){let e=document.querySelectorAll(`.reveal`);if(!(`IntersectionObserver`in window)){e.forEach(e=>e.classList.add(`in`));return}let t=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`in`),t.unobserve(e.target))})},{rootMargin:`0px 0px -8% 0px`,threshold:.08});e.forEach(e=>t.observe(e))}function ze(e){let t=e.querySelector(`.car-track`),n=e.querySelector(`.prev`),r=e.querySelector(`.next`),i=e.querySelector(`.car-count`);if(!t)return{refresh(){}};let a=[],o=e=>String(e).padStart(2,`0`),s=()=>{let e=t.scrollLeft+t.clientWidth/2,n=0,r=1/0;return a.forEach((t,i)=>{let a=Math.abs(t.offsetLeft+t.offsetWidth/2-e);a<r&&([n,r]=[i,a])}),n},c=e=>{let n=a[Math.max(0,Math.min(a.length-1,e))];n&&t.scrollTo({left:n.offsetLeft-(t.clientWidth-n.offsetWidth)/2,behavior:`smooth`})},l=()=>{let e=s();a.forEach((t,n)=>t.classList.toggle(`is-active`,n===e)),i&&(i.innerHTML=`<b>${o(a.length?e+1:0)}</b> / <i>${o(a.length)}</i>`),n&&(n.disabled=e<=0),r&&(r.disabled=e>=a.length-1)},u=()=>{a=[...t.querySelectorAll(`.slide`)],e.classList.toggle(`is-single`,a.length<=1),l()};n==null||n.addEventListener(`click`,()=>c(s()-1)),r==null||r.addEventListener(`click`,()=>c(s()+1));let d=0;t.addEventListener(`scroll`,()=>{cancelAnimationFrame(d),d=requestAnimationFrame(l)},{passive:!0}),t.addEventListener(`keydown`,e=>{e.key===`ArrowRight`&&(e.preventDefault(),c(s()+1)),e.key===`ArrowLeft`&&(e.preventDefault(),c(s()-1))});let f=null;t.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&e.button===0&&(f={x:e.clientX,left:t.scrollLeft,moved:0,from:s()},t.classList.add(`is-dragging`),t.setPointerCapture(e.pointerId))}),t.addEventListener(`pointermove`,e=>{f&&(f.moved=e.clientX-f.x,t.scrollLeft=f.left-f.moved)});let p=()=>{if(!f)return;let{moved:e,from:n}=f;f=null,t.classList.remove(`is-dragging`),c(Math.abs(e)>50?n+(e<0?1:-1):n)};return t.addEventListener(`pointerup`,p),t.addEventListener(`pointercancel`,p),t.addEventListener(`click`,e=>t.classList.contains(`was-dragged`)&&e.preventDefault(),!0),window.addEventListener(`resize`,l),u(),{refresh:u,go:c}}function Be({onReveal:e}={}){var t,n;let r=document.getElementById(`scratch-card`);if(r!=null&&r.classList.contains(`envelope`))return Ve(r,e);let i=r==null?void 0:r.querySelector(`canvas`);if(!r||!i)return;let a=i.getContext(`2d`,{willReadFrequently:!0}),o=!1,s=!1,c=null,l=0,u=1;function d(){let e=r.getBoundingClientRect();u=Math.min(window.devicePixelRatio||1,2),i.width=Math.round(e.width*u),i.height=Math.round(e.height*u),a.setTransform(u,0,0,u,0,0);let t=e.width,n=e.height,o=t/520;a.globalCompositeOperation=`source-over`,a.setLineDash([]);let s=a.createLinearGradient(0,0,t,n);s.addColorStop(0,`#c99a45`),s.addColorStop(.3,`#f4dc98`),s.addColorStop(.55,`#d4a752`),s.addColorStop(.8,`#f1d48a`),s.addColorStop(1,`#c39236`),a.fillStyle=`#163a73`,a.fillRect(0,0,t,n);let c=Math.max(8,14*o);a.strokeStyle=`rgba(246, 228, 180, 0.85)`,a.lineWidth=1,a.strokeRect(c,c,t-2*c,n-2*c);let l=Math.max(16,30*o),d=t-2*l,f=n-2*l,p=a.createRadialGradient(t/2,n/2,0,t/2,n/2,Math.max(d,f)*.62);p.addColorStop(0,`#4a8ad6`),p.addColorStop(.55,`#2c66b3`),p.addColorStop(1,`#1b4589`),a.fillStyle=p,a.fillRect(l,l,d,f);for(let e=0;e<t*n/90;e++)a.fillStyle=`rgba(255,255,255,${Math.random()*.07})`,a.fillRect(l+Math.random()*d,l+Math.random()*f,1,1);let m=Math.min(d,f)*.44,h=(e,t,n,r,i=.36)=>{a.save(),a.translate(e,t),a.rotate(r),a.beginPath(),a.moveTo(0,0),a.bezierCurveTo(n*.35,-n*i,n*.8,-n*i*.5,n,0),a.bezierCurveTo(n*.8,n*i*.5,n*.35,n*i,0,0),a.fill(),a.restore()},g=(e,t,n,r,i,o)=>{a.beginPath();for(let s=0;s<=60;s++){let c=s/60*i*Math.PI*2,l=n*(1-s/60*.82),u=r+o*c,d=e+Math.cos(u)*l,f=t+Math.sin(u)*l;s?a.lineTo(d,f):a.moveTo(d,f)}a.stroke()},_=e=>e.forEach(([e,t,n])=>{a.beginPath(),a.arc(e,t,n,0,Math.PI*2),a.fill()}),v=()=>{a.lineWidth=Math.max(1,1.4*o),a.beginPath(),a.moveTo(0,0),a.lineTo(m*.92,0),a.stroke(),h(m*.92,0,m*.1,0,.3),h(m*.84,0,m*.07,-.9,.3),a.lineWidth=Math.max(1.6,2.6*o),a.beginPath(),a.moveTo(m*.06,m*.06),a.bezierCurveTo(m*.3,m*.02,m*.55,m*.12,m*.64,m*.3),a.stroke(),g(m*.58,m*.38,m*.1,-.6,.85,1),a.lineWidth=Math.max(1.2,1.8*o),a.beginPath(),a.moveTo(m*.12,m*.1),a.bezierCurveTo(m*.28,m*.14,m*.36,m*.22,m*.36,m*.34),a.stroke(),g(m*.31,m*.37,m*.06,-.3,.9,1),h(m*.26,m*.06,m*.13,-.5),h(m*.42,m*.1,m*.13,-.25),h(m*.52,m*.17,m*.11,.25),h(m*.7,m*.24,m*.12,-.15),h(m*.72,m*.44,m*.1,.55),h(m*.2,m*.17,m*.09,.85),_([[m*.36,m*.03,1.6*o+.6],[m*.46,m*.04,1.4*o+.6],[m*.55,m*.07,1.3*o+.5],[m*.62,m*.12,1.2*o+.5],[m*.44,m*.26,1.3*o+.5],[m*.48,m*.32,1.2*o+.5],[m*.5,m*.39,1.1*o+.5]])},y=(e,t,n,r)=>{a.save(),a.translate(e,t),a.scale(n,r),a.strokeStyle=s,a.fillStyle=s,a.lineCap=`round`,v(),a.save(),a.transform(0,1,1,0,0,0),v(),a.restore(),h(m*.03,m*.03,m*.16,Math.PI/4,.42),a.restore()},b=l+Math.max(6,10*o);y(b,b,1,1),y(t-b,b,-1,1),y(b,n-b,1,-1),y(t-b,n-b,-1,-1);let x=t/2,S=x,C=n*.44,w=Math.min(t,n)*.22,T=(e,t,n)=>{a.save(),a.translate(S,C),a.rotate(e),a.beginPath(),a.moveTo(0,0),a.bezierCurveTo(n,-t*.3,n*.8,-t*.8,0,-t),a.bezierCurveTo(-n*.8,-t*.8,-n,-t*.3,0,0),a.fillStyle=s,a.fill(),a.lineWidth=Math.max(1,1.5*o),a.strokeStyle=`#2a5ea8`,a.stroke(),a.beginPath(),a.moveTo(0,-t*.18),a.bezierCurveTo(n*.42,-t*.38,n*.36,-t*.7,0,-t*.82),a.bezierCurveTo(-n*.36,-t*.7,-n*.42,-t*.38,0,-t*.18),a.fillStyle=`#2c66b3`,a.fill(),a.restore()};T(-1.25,w*.7,w*.2),T(1.25,w*.7,w*.2),T(-.62,w*.86,w*.24),T(.62,w*.86,w*.24),T(0,w,w*.28),a.fillStyle=s,a.beginPath(),a.ellipse(S,C+1,w*.5,w*.07,0,0,Math.PI*2),a.fill(),a.textAlign=`center`,a.textBaseline=`middle`,a.shadowColor=`rgba(10, 30, 70, 0.45)`,a.shadowBlur=8*o,a.shadowOffsetY=1,a.fillStyle=`#fbf1d6`,a.font=`500 ${Math.max(30,54*o)}px "Cormorant Garamond", serif`,a.fillText(i.dataset.foilText||`Scratch Here`,x,n*.6),a.shadowBlur=0,a.shadowOffsetY=0,a.shadowColor=`transparent`,a.fillStyle=`#f0d48a`,a.font=`600 ${Math.max(8,10*o)}px Cinzel, serif`,`letterSpacing`in a&&(a.letterSpacing=`${2.6*o}px`),a.fillText(`TO REVEAL THE DATE`,x,n*.71),`letterSpacing`in a&&(a.letterSpacing=`0px`)}function f(e,t){a.globalCompositeOperation=`destination-out`,a.strokeStyle=`#000`,a.setLineDash([]);let n=Math.max(18,r.clientWidth/14);a.lineCap=`round`,a.lineJoin=`round`,a.lineWidth=n*2,a.beginPath(),c?a.moveTo(c.x,c.y):a.moveTo(e-.1,t),a.lineTo(e,t),a.stroke(),c={x:e,y:t},++l%8==0&&p()}function p(){let{width:e,height:t}=i;if(!e||!t)return;let n=a.getImageData(0,0,e,t).data,r=0,o=0;for(let e=3;e<n.length;e+=96)o++,n[e]<40&&r++;r/o>.5&&m()}function m(){var t;if(o)return;o=!0,r.classList.add(`is-revealed`);let n=r.getBoundingClientRect();window.dispatchEvent(new CustomEvent(`petal-burst`,{detail:{x:n.left+n.width/2,y:n.top+n.height/2}})),(t=document.getElementById(`scratch-reveal`))==null||t.setAttribute(`hidden`,``),setTimeout(()=>e==null?void 0:e(),500)}let h=e=>{let t=i.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}};r.addEventListener(`pointerdown`,e=>{var t;if(o)return;e.preventDefault(),s=!0,r.classList.add(`is-scratching`),c=null,(t=r.setPointerCapture)==null||t.call(r,e.pointerId);let n=h(e);f(n.x,n.y)}),r.addEventListener(`pointermove`,e=>{if(!s||o)return;let t=h(e);f(t.x,t.y)});let g=()=>{s&&p(),s=!1,c=null};r.addEventListener(`pointerup`,g),r.addEventListener(`pointercancel`,g),(t=document.getElementById(`scratch-reveal`))==null||t.addEventListener(`click`,m);let _=0;new ResizeObserver(()=>{if(o||s)return;let e=r.clientWidth;Math.abs(e-_)>2&&(_=e,d())}).observe(r),(n=document.fonts)==null||n.ready.then(()=>!o&&l===0&&!s&&d())}function Ve(e,t){let n=!1,r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=()=>{n||(n=!0,e.classList.add(`is-opening`),e.removeAttribute(`role`),e.removeAttribute(`tabindex`),setTimeout(()=>{e.classList.add(`is-revealed`);let n=e.getBoundingClientRect();window.dispatchEvent(new CustomEvent(`petal-burst`,{detail:{x:n.left+n.width/2,y:n.top+n.height/2}})),setTimeout(()=>t==null?void 0:t(),500)},r?300:3100))};e.addEventListener(`click`,i),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),i())})}function He(e){let t=document.createElement(`span`);return t.className=`flip`,t.innerHTML=`<span class="f-half f-top"><span>${e}</span></span><span class="f-half f-bot"><span>${e}</span></span>`,t.dataset.v=e,t}function Ue(e,t){let n=e.dataset.v;if(n===t)return;e.dataset.v=t;let r=e.querySelector(`.f-top span`),i=e.querySelector(`.f-bot span`);if(b()){r.textContent=i.textContent=t;return}r.textContent=t;let a=document.createElement(`span`);a.className=`f-half f-top f-flap-top`,a.innerHTML=`<span>${n}</span>`;let o=document.createElement(`span`);o.className=`f-half f-bot f-flap-bot`,o.innerHTML=`<span>${t}</span>`,e.append(a,o),o.addEventListener(`animationend`,()=>{i.textContent=t,a.remove(),o.remove()},{once:!0})}var We=!1;function Ge(e){let t=document.getElementById(`countdown-wrap`),n=document.getElementById(`flipclock`);if(!t||!n||We)return;We=!0,t.hidden=!1,requestAnimationFrame(()=>t.classList.add(`is-in`));let{date:r,time:i}=e.countdown,a=f(r,i,e.timezone);n.dataset.target=a.toISOString();let o=document.getElementById(`fc-target`);o&&(o.textContent=i?`${m(r)} · ${g(i)} IST`:`${m(r)} · ${e.celebration.destination}`);let s=[...n.querySelectorAll(`.fc-unit`)].map(e=>({key:e.dataset.unit,box:e.querySelector(`.fc-digits`),digits:[]})),c,l=()=>{let e=a.getTime()-Date.now(),t=_(e);for(let e of s){let n=String(t[e.key]).padStart(2,`0`);for(;e.digits.length<n.length;){let t=He(n[e.digits.length]);e.digits.push(t),e.box.appendChild(t)}n.split(``).forEach((t,n)=>Ue(e.digits[n],t))}if(n.setAttribute(`aria-label`,`${t.days} days, ${t.hours} hours, ${t.minutes} minutes and ${t.seconds} seconds until the wedding ceremony`),e<=0){var r;clearInterval(c),(r=document.getElementById(`fc-done`))==null||r.removeAttribute(`hidden`)}};l(),c=setInterval(l,1e3)}var Ke=`snehal-rohan-wishes`,qe=()=>{try{let e=JSON.parse(localStorage.getItem(Ke)||`[]`);return Array.isArray(e)?e:[]}catch{return[]}},Je=e=>{try{localStorage.setItem(Ke,JSON.stringify(e.slice(0,100)))}catch{}};function Ye(e){let t=document.getElementById(`wish-form`),n=document.getElementById(`wish-track`),r=document.getElementById(`wish-carousel`);if(!t||!n)return;let i=ze(r),a=document.getElementById(`wish-status`),o=document.getElementById(`wish-count`),s=t.elements.message,c=t.elements.name,l=qe(),u=e=>{try{return new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`}).format(new Date(e))}catch{return``}},d=()=>{var e;n.innerHTML=l.length?l.map((e,t)=>`<figure class="wish-card slide" aria-label="Wish ${t+1} of ${l.length}">
              <svg class="wish-orn" viewBox="0 0 40 16" aria-hidden="true"><path d="M20 1 C 23 5, 27 7, 20 15 C 13 7, 17 5, 20 1Z" fill="url(#g-gold)"/></svg>
              <blockquote>${v(e.message)}</blockquote>
              <figcaption>${v(e.name)}<span>${v(u(e.createdAt))}</span></figcaption>
            </figure>`).join(``):`<figure class="wish-card slide is-empty"><blockquote>Be the first to bless the couple ✦</blockquote><figcaption>Your wish will appear here</figcaption></figure>`,i.refresh(),(e=i.go)==null||e.call(i,0)};s.addEventListener(`input`,()=>o.textContent=`${s.value.length} / ${e.maxLength}`),t.addEventListener(`submit`,async n=>{n.preventDefault();let r={name:c.value.trim(),message:s.value.trim(),createdAt:new Date().toISOString()};if(a.className=`wish-status`,!r.name||!r.message){a.textContent=`Please add your name and a wish.`,a.classList.add(`err`),(r.name?s:c).focus();return}let i=t.querySelector(`button[type=submit]`);i.disabled=!0;let u=!0;if(e.endpoint)try{u=(await fetch(e.endpoint,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify(r)})).ok}catch{u=!1}l=[r,...l],Je(l),d(),t.reset(),o.textContent=`0 / ${e.maxLength}`,i.disabled=!1,a.textContent=u?`Thank you, ${r.name}! Your wishes mean the world to us.`:`Saved on this device. We could not reach the server, so please try again later.`,u||a.classList.add(`err`);let f=i.getBoundingClientRect();window.dispatchEvent(new CustomEvent(`petal-burst`,{detail:{x:f.left+f.width/2,y:f.top}}))}),d(),e.endpoint&&fetch(e.endpoint,{headers:{Accept:`application/json`}}).then(e=>e.ok?e.json():null).then(e=>{let t=Array.isArray(e)?e:Array.isArray(e==null?void 0:e.wishes)?e.wishes:null;if(!t)return;let n=new Set(l.map(e=>e.createdAt+e.name));l=[...l,...t.filter(e=>e&&e.name&&e.message&&!n.has(e.createdAt+e.name))].sort((e,t)=>String(t.createdAt).localeCompare(String(e.createdAt))),d()}).catch(()=>{})}function Xe(e){let t=document.getElementById(`music-btn`),n=!1,r=!1,i=null,a=()=>{document.documentElement.dataset.music=r?`on`:`off`,t&&(t.setAttribute(`aria-pressed`,String(r)),t.setAttribute(`aria-label`,r?`Pause music`:`Play music`),t.classList.toggle(`is-muted`,n),t.classList.toggle(`is-playing`,r))},o=()=>i||(i=e.src?Ze(e):Qe(e));async function s(){if(!(n||r)){r=!0,a();try{await o().play()}catch{r=!1,a()}}}function c(){i==null||i.pause(),r=!1,a()}t==null||t.addEventListener(`click`,e=>{e.stopPropagation(),r?(n=!0,c()):(n=!1,s())});let l=e=>{t&&t.contains(e.target)||s().then(()=>{r&&[`pointerdown`,`keydown`,`touchend`].forEach(e=>window.removeEventListener(e,l,!0))})};[`pointerdown`,`keydown`,`touchend`].forEach(e=>window.addEventListener(e,l,!0));let u=!1;return document.addEventListener(`visibilitychange`,()=>{document.hidden&&r?(u=!0,i==null||i.pause()):!document.hidden&&u&&!n&&(u=!1,i==null||i.play())}),a(),e.src&&s(),{start:s,get playing(){return r},get muted(){return n}}}function Ze(e){var t;let n=Math.max(0,Number(e.startAt)||0),r=new Audio(n?`${e.src}#t=${n}`:e.src);r.loop=!n,r.volume=(t=e.volume)==null?.5:t,r.preload=`auto`;let i=!1;return n&&r.addEventListener(`ended`,()=>{r.currentTime=n,r.play().catch(()=>{})}),{play:()=>{if(!i&&n){i=!0;try{r.currentTime<n&&(r.currentTime=n)}catch{}}return r.play()},pause:()=>r.pause()}}function Qe(e){let t=window.AudioContext||window.webkitAudioContext;if(!t)return{play:()=>Promise.reject(Error(`no audio`)),pause(){}};let n=new t,r=n.createGain();r.gain.value=0;let i=n.createDynamicsCompressor();r.connect(i).connect(n.destination);let a=n.createConvolver(),o=n.sampleRate*2.8,s=n.createBuffer(2,o,n.sampleRate);for(let e=0;e<2;e++){let t=s.getChannelData(e);for(let e=0;e<o;e++)t[e]=(Math.random()*2-1)*(1-e/o)**3}a.buffer=s;let c=n.createGain();c.gain.value=.35,a.connect(c).connect(r);let l=n.createGain();l.gain.value=.75,l.connect(r);let u=e=>293.66*2**(e/12);function d(e,t,r,i){let o=n.createGain(),s=n.createBiquadFilter();s.type=`lowpass`,s.frequency.setValueAtTime(3200,t),s.frequency.exponentialRampToValueAtTime(900,t+r),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(i,t+.006),o.gain.exponentialRampToValueAtTime(i*.35,t+.35),o.gain.exponentialRampToValueAtTime(1e-4,t+r);for(let[i,a,o]of[[`sine`,1,1],[`triangle`,1.002,.3],[`sine`,2,.14]]){let c=n.createOscillator(),l=n.createGain();c.type=i,c.frequency.value=e*a,l.gain.value=o,c.connect(l).connect(s),c.start(t),c.stop(t+r+.05)}s.connect(o),o.connect(l),o.connect(a)}function f(e,t,r){let i=n.createGain(),o=n.createBiquadFilter();o.type=`lowpass`,o.frequency.value=850,i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.022,t+r*.35),i.gain.linearRampToValueAtTime(1e-4,t+r+.4);for(let i of e)for(let e of[-4,4]){let a=n.createOscillator();a.type=`sawtooth`,a.frequency.value=u(i-12),a.detune.value=e,a.connect(o),a.start(t),a.stop(t+r+.5)}o.connect(i),i.connect(a),i.connect(l)}let p=[[0,4,7],[-5,-1,2],[-3,2,6],[-7,-3,2]],m=e=>[e[0]-12,e[0],e[1],e[2],e[0]+12,e[2],e[1],e[0]],h=[[[16,3],[14,1],[12,4]],[[11,2],[12,2],[14,4]],[[14,2],[16,2],[11,4]],[[12,3],[11,1],[7,4]],[[7,2],[9,2],[12,4]],[[11,3],[9,1],[7,4]],[[9,2],[11,2],[14,4]],[[12,2],[11,2],[12,4]]],g=.36,_=g*8,v=0,y=0,b=null;function x(){let e=n.currentTime+1.2;for(;v<e;){let e=p[y%4];f(e,v,_),m(e).forEach((e,t)=>d(u(e-12),v+t*g,2.6,t===0?.07:.045));let t=v;for(let[e,n]of h[y%h.length])d(u(e),t,Math.min(3.2,n*g+1.4),.11),t+=n*g;v+=_,y++}}return{async play(){var t;await n.resume();let i=n.currentTime;v<i&&(v=i+.1),r.gain.cancelScheduledValues(i),r.gain.setTargetAtTime((t=e.volume)==null?.5:t,i,.6),clearInterval(b),b=setInterval(x,120),x()},pause(){let e=n.currentTime;r.gain.cancelScheduledValues(e),r.gain.setTargetAtTime(0,e,.15),clearInterval(b),setTimeout(()=>{b||n.suspend()},500),b=null}}}var U=u,W=U.placeholders,G=U.couple.displayOrder.map(e=>U.couple[e].firstName),$e=h(U.celebration.startDate,U.celebration.endDate),K=m(U.countdown.date),q=(e,t,n=``)=>e?`<span class="${n}">${v(e)}</span>`:`<span class="${n} tba" data-pending="true">${v(t)}</span>`,J=(e,t,n,r=!1)=>`
  <header class="sec-head reveal ${r?`light`:``}">
    ${V()}
    ${e?`<p class="eyebrow">${v(e)}</p>`:``}
    <h2 class="sec-title">${v(t)}</h2>
    ${n?`<p class="sec-sub">${v(n)}</p>`:``}
  </header>`,et=(e,t,n=W.photo)=>e?`<img src="${v(e)}" alt="${v(t)}" loading="lazy" draggable="false">`:`<div class="ph" role="img" aria-label="${v(n)}"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 16h8l3-5h10l3 5h8v22H8Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="24" cy="26" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/></svg><span>${v(n)}</span></div>`,Y=e=>`
  <div class="car-nav">
    <button class="car-btn prev" type="button" aria-label="Previous ${e}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7M8 12h12"/></svg></button>
    <span class="car-count" aria-live="polite"><b>01</b> / <i>01</i></span>
    <button class="car-btn next" type="button" aria-label="Next ${e}"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7M16 12H4"/></svg></button>
  </div>`,tt=`
<div class="opening" id="opening" role="dialog" aria-modal="true" aria-label="Wedding invitation of ${v(G[0])} and ${v(G[1])}">
  <div class="sky sky-photo" aria-hidden="true" style="background-image:url('${v(U.opening.background)}')"></div>
  <div class="op-stage">
    <div class="op-center">
      ${U.opening.monogramStyle===`video`?ce({src:v(U.opening.monogramVideo.src),still:v(U.opening.monogramVideo.still||``),title:`${v(U.couple.monogram.first)} & ${v(U.couple.monogram.second)} monogram`}):U.opening.monogramStyle===`layers`?ee({art:Object.fromEntries(Object.entries(U.opening.monogramArt).map(([e,t])=>[e,v(t)])),title:`${v(U.couple.monogram.first)} & ${v(U.couple.monogram.second)} monogram`}):se({first:v(U.couple.monogram.first),second:v(U.couple.monogram.second),title:`${v(U.couple.monogram.first)} & ${v(U.couple.monogram.second)} monogram`})}
      <button class="op-tap" id="open-invite" type="button" aria-label="${v(U.opening.tapText)}">
        <span class="op-type" data-text="${v(U.opening.tapText)}" aria-hidden="true"></span>
        <svg class="op-lotus" viewBox="0 0 120 24" aria-hidden="true">
          <path d="M4 15 H 40 M80 15 H 116" stroke="url(#g-gold)" stroke-width="1" fill="none"/>
          <circle cx="40" cy="15" r="1.6" fill="url(#g-gold)"/><circle cx="80" cy="15" r="1.6" fill="url(#g-gold)"/>
          <path d="M60 2 C 66 8, 66 14, 60 19 C 54 14, 54 8, 60 2Z" fill="url(#g-gold)"/>
          <path d="M60 19 C 52 16, 47 10, 46 6 C 52 7, 58 12, 60 19Z M60 19 C 68 16, 73 10, 74 6 C 68 7, 62 12, 60 19Z" fill="url(#g-gold)" opacity=".85"/>
          <path d="M60 20 C 50 20, 43 16, 40 12 C 48 12, 55 15, 60 20Z M60 20 C 70 20, 77 16, 80 12 C 72 12, 65 15, 60 20Z" fill="url(#g-gold)" opacity=".65"/>
        </svg>
      </button>
    </div>
    <div class="op-hands">${C({groom:v(U.opening.hands.groom),bride:v(U.opening.hands.bride),petals:v(U.opening.hands.petals||``),alt:`Shiv’s hand with a rudraksha mala and Parvati’s hand with mehendi and jasmine bangles, reaching for each other`})}</div>
    ${U.opening.sideFrames?he()+ge():``}
  </div>
</div>`,nt=`
    <p class="eyebrow h-in" style="--i:0">${v(U.hero.eyebrow)}</p>
    <h1 class="hero-names">
      <span class="h-in" style="--i:1">${v(G[0])}</span>
      <span class="amp h-in" style="--i:2">&amp;</span>
      <span class="h-in" style="--i:3">${v(G[1])}</span>
    </h1>`,rt=`<a class="scroll-cue" href="#moments"><span>Scroll</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a>`,it=e=>`
      ${e.monogram?`<img class="hfp-mono h-in" style="--i:0" src="${v(e.monogram)}" alt="" aria-hidden="true" decoding="async">`:``}
      <h1 class="hero-names">
        <span class="h-in" style="--i:1">${v(G[0])}</span>
        <span class="amp h-in" style="--i:2">&amp;</span>
        <span class="h-in" style="--i:3">${v(G[1])}</span>
      </h1>
      ${e.tagline?`<p class="hfp-tag h-in" style="--i:3.6">${v(e.tagline)}</p>`:``}
      ${e.divider?`<img class="hfp-div h-in" style="--i:4.3" src="${v(e.divider)}" alt="" aria-hidden="true" decoding="async">`:V(`hf-orn h-in`)}`;function at(e){let[t,n]=e.imageSize||[736,1308],r=e.textArea||{},i=e.layout===`plate`;return`
<section class="hero hero-frame${i?` hf-plate`:``}${e.video?` hf-has-video`:``}" id="home" aria-label="Invitation" style="--ar:${t} / ${n}; --arn:${(t/n).toFixed(4)}">
  ${e.background?`<div class="hf-backdrop hf-sky-photo" aria-hidden="true" style="background-image:url('${v(e.background)}')"></div>`:`<div class="hf-backdrop" aria-hidden="true" style="background-image:url('${v(e.image)}')"></div>`}
  <div class="sky sky-static hf-sky" aria-hidden="true">${[2,5,8,3].map((e,t)=>`<div class="cl cl-h${t+1}">${Ae(e)}</div>`).join(``)}</div>
  <div class="hf">
    <div class="hf-reveal"><div class="hf-art">
      <img class="hf-img" src="${v(e.image)}" width="${t}" height="${n}" alt="${v(e.imageAlt||``)}" decoding="async" fetchpriority="high">
      ${e.video?`<video class="hf-img hf-video" src="${v(e.video)}" muted playsinline preload="auto" aria-hidden="true"></video>`:``}
      ${(e.sway||[]).map(e=>`<img class="hf-sway" src="${v(e.image)}" alt="" aria-hidden="true" decoding="async" style="--o:${v(e.origin)}; --a:${Number(e.angle)||1.5}deg; --d:${Number(e.duration)||5}s; --dl:${Number(e.delay)||0}s">`).join(``)}
    </div></div>
    ${e.overlay?`<img class="hf-overlay" src="${v(e.overlay.image)}" alt="${v(e.overlay.alt||``)}" decoding="async" style="left:${v(e.overlay.left)};width:${v(e.overlay.width)};bottom:${v(e.overlay.bottom||`0`)}">`:``}
    <div class="hf-text" style="--t:${v(r.top||`15%`)}; --l:${v(r.left||`20%`)}; --w:${v(r.width||`52%`)}">
      ${i?it(e):`${nt}
      ${V(`hf-orn h-in`)}`}
      ${e.showDate===!1?``:`<p class="hero-date h-in" style="--i:5">${v((e.dateText||K).toUpperCase())}</p>`}
      ${e.showPlace===!1?``:`<p class="hero-place h-in" style="--i:6">${v(U.celebration.destination.toUpperCase())}</p>`}
    </div>
  </div>
  ${e.dream===!1?``:`<div class="hf-dream" aria-hidden="true"><i></i><i></i><i></i></div>`}
  ${rt}
</section>`}var ot=U.hero.image?at(U.hero):`
<section class="hero" id="home" aria-label="Invitation">
  <div class="sky sky-static" aria-hidden="true">${[2,5,8,3].map((e,t)=>`<div class="cl cl-h${t+1}">${Ae(e)}</div>`).join(``)}</div>
  ${Ce({className:`blossom bl-left`})}
  ${Ce({className:`blossom bl-right`,seed:11})}
  <div class="hero-text">
    ${nt}
    <p class="hero-date h-in" style="--i:4">${v(K.toUpperCase())}</p>
    <p class="hero-place h-in" style="--i:5">${v(U.celebration.destination.toUpperCase())}</p>
  </div>
  <div class="hero-art h-in" style="--i:3">${Ee()}</div>
  ${rt}
</section>`,st=`
<section class="sec moments" id="moments">
  ${J(`Moments to treasure`,U.moments.title,U.moments.subtitle)}
  <div class="carousel reveal" data-carousel aria-roledescription="carousel" aria-label="${v(U.moments.title)}">
    <div class="car-track" tabindex="0">
      ${U.moments.photos.map((e,t)=>`
        <figure class="polaroid slide" style="--tilt:${[-2,1.5,-1,2][t%4]}deg" aria-label="Photo ${t+1} of ${U.moments.photos.length}">
          <div class="pol-img"${e.focus?` style="--focus:${v(e.focus)}"`:``}>${et(e.image,e.alt||e.caption)}</div>
          <figcaption>${v(e.caption)}</figcaption>
        </figure>`).join(``)}
    </div>
    ${Y(`photo`)}
  </div>
</section>`,ct=e=>{let t=U.family[e],n=U.couple[e].firstName;return`
  <div class="person reveal">
    ${t.photo?`<div class="portrait">${et(t.photo,n)}</div>`:``}
    <p class="person-role">${e===`bride`?`The Bride`:`The Groom`}</p>
    <h3 class="person-name">${v(n)}</h3>
    <p class="person-rel">${v(t.relation)}</p>
    <p class="person-parents">${q(t.parents,W.parents)}</p>
  </div>`},lt=`
<section class="sec family" id="family">
  ${J(``,U.family.inviteLine,U.family.inviteSub)}
  <div class="family-grid">
    ${ct(U.couple.displayOrder[0])}
    <div class="family-amp reveal" aria-hidden="true">&amp;</div>
    ${ct(U.couple.displayOrder[1])}
  </div>
  <div class="blessings reveal">
    <p class="eyebrow">With the blessings of</p>
    <p class="blessings-names">${q(U.family.blessings,W.blessings).replace(/\n/g,`<br>`)}</p>
    <p class="muted">${v(U.family.closingLine)}</p>
  </div>
</section>`,X=U.countdown,Z=e=>`
    <div class="${e}" aria-live="polite">
      <p class="eyebrow">${v(X.revealTitle)}</p>
      <p class="scratch-date">${v(m(X.date))}</p>
      <p class="scratch-line">${v(X.revealLine)}</p>
    </div>`,ut=`
<section class="sec date-sec" id="date">
  ${J(`A little secret awaits`,X.title,X.hint)}
  ${X.style===`envelope`?`
  <div class="scratch envelope reveal" id="scratch-card" role="button" tabindex="0" aria-label="${v(X.openText||`Open me`)}: open the envelope to see the wedding date">
    <img class="env-inside" src="./images/env-inside.webp" alt="" draggable="false" />
    ${Z(`scratch-under env-letter`)}
    <img class="env-pocket" src="./images/env-pocket.webp" alt="" draggable="false" />
    <div class="env-flap-wrap" aria-hidden="true">
      <div class="env-flap">
        <img class="env-flap-front" src="./images/env-flap.webp" alt="" draggable="false" />
        <img class="env-flap-back" src="./images/env-flap-in.webp" alt="" draggable="false" />
      </div>
    </div>
    <img class="env-seal" src="./images/env-seal.webp" alt="" draggable="false" />
    <p class="env-open" aria-hidden="true">${v(X.openText||`Open me`)}</p>
  </div>`:`
  <div class="scratch reveal" id="scratch-card">
    ${Z(`scratch-under`)}
    <canvas aria-hidden="true" data-foil-text="${v(X.foilText)}" data-mono="${v(U.couple.monogram.first)} ✦ ${v(U.couple.monogram.second)}"></canvas>
    <span class="scratch-sheen" aria-hidden="true"></span>
  </div>
  <button class="link-btn" id="scratch-reveal" type="button">Reveal without scratching</button>`}
  <div class="countdown-wrap" id="countdown-wrap" hidden>
    ${V()}
    <h3 class="sec-title small">${v(X.timerTitle)}</h3>
    <div class="flipclock" id="flipclock" role="timer" aria-label="Time until the wedding ceremony">
      ${[`days`,`hours`,`minutes`,`seconds`].map(e=>`<div class="fc-unit" data-unit="${e}"><div class="fc-digits"></div><span class="fc-label">${e}</span></div>`).join(``)}
    </div>
    <p class="fc-target" id="fc-target"></p>
    <p class="fc-done" id="fc-done" hidden>The celebrations have begun. Thank you for being part of our forever.</p>
  </div>
</section>`,dt=`
<section class="sec celebrations" id="celebrations">
  ${J($e,U.celebrationsTitle,U.celebrationsSub,!0)}
  <div class="carousel reveal" data-carousel aria-roledescription="carousel" aria-label="${v(U.celebrationsTitle)}">
    <div class="car-track" tabindex="0">${U.events.map((e,t)=>{let n=p(e.date),r=e.time?`${g(e.time)}${e.onwards?` onwards`:``}`:null,i=e.card?`<img class="fn-art" src="${v(e.card)}" alt="" loading="lazy" decoding="async" draggable="false">`:`${e.image?`<img class="fn-bg" src="${v(e.image)}" alt="" loading="lazy" draggable="false">`:``}
      <div class="fn-text" aria-hidden="true">
        <p class="fn-name">${v(e.name)}</p>
        <span class="fn-rule"></span>
        <p class="fn-day">${v(n.weekday)}</p>
        <p class="fn-date">${v(m(e.date))}</p>
        ${r?`<p class="fn-time">${v(r)}</p>`:``}
      </div>`;return`
  <article class="fn-card slide" aria-label="${v(e.name)}, ${t+1} of ${U.events.length}">
    <div class="fn-frame${e.card?``:` fn-drawn`}">${i}</div>
    <div class="fn-info">
      <h3 class="sr-only">${v(e.name)}</h3>
      <p class="sr-only">${v(n.weekday)}, ${v(m(e.date))}${r?`, ${v(r)}`:``}</p>
      ${e.dressCode?`<p class="fn-dress">${v(e.dressCode)}</p>`:``}
    </div>
  </article>`}).join(``)}</div>
    ${Y(`event`)}
  </div>
</section>`,Q=U.venue,ft=`
<section class="sec venue" id="venue">
  <div class="venue-card reveal">
    ${V()}
    <p class="eyebrow">${v(Q.city)}</p>
    <h2 class="sec-title">${v(Q.title)}</h2>
    <p class="venue-name">${q(Q.name,W.venue)}</p>
    <p class="venue-addr">${q(Q.address,W.address)}</p>
    <p class="venue-msg">“${v(Q.message)}”</p>
    ${y(Q.mapsUrl)?`<a class="btn btn-blue" href="${v(Q.mapsUrl)}" target="_blank" rel="noopener noreferrer">${v(Q.buttonText)} <span aria-hidden="true">→</span></a>`:`<button class="btn btn-blue" type="button" disabled>${v(W.map)}</button>`}
  </div>
</section>`,pt=`
<section class="sec beginning" id="beginning">
  <div class="tree reveal">${De()}</div>
  <h2 class="sec-title reveal">${v(U.beginning.title)}</h2>
  <p class="sec-sub reveal">${v(U.beginning.line)}</p>
</section>`,mt=`
<section class="sec wishes" id="wishes">
  ${J(`Blessings & love`,U.wishes.title,U.wishes.subtitle,!0)}
  <form class="wish-form reveal" id="wish-form" novalidate>
    <label><span>Your name</span><input name="name" type="text" maxlength="60" autocomplete="name" required placeholder="Your name"></label>
    <label><span>Your wish</span><textarea name="message" rows="4" maxlength="${U.wishes.maxLength}" required placeholder="Write your blessings…"></textarea></label>
    <div class="wish-row"><span class="wish-count" id="wish-count">0 / ${U.wishes.maxLength}</span><button class="btn btn-gold" type="submit">Send your wish ✦</button></div>
    <p class="wish-status" id="wish-status" role="status"></p>
  </form>
  <div class="carousel wish-carousel reveal" id="wish-carousel" aria-roledescription="carousel" aria-label="Guest wishes">
    <div class="car-track" id="wish-track" tabindex="0"></div>
    ${Y(`wish`)}
  </div>
</section>`,$=U.thanks,ht=`
<footer class="thanks" id="thanks">
  ${V()}
  <p class="eyebrow">${v($.eyebrow)}</p>
  <h2 class="thanks-title">${v($.title)}</h2>
  <p class="thanks-line">${v($.line)}</p>
  <p class="eyebrow">${v($.signoff)}</p>
  <p class="thanks-fam">${U.couple.displayOrder.map(e=>q(U.family[e].familyName,W[`${e}Family`],`fam`)).join(`<span class="amp">&amp;</span>`)}</p>
  ${$.monogram?`<div class="thanks-mono"><img src="${v($.monogram)}" alt="${v(U.couple.monogram.first)} &amp; ${v(U.couple.monogram.second)} monogram" decoding="async" draggable="false"></div>`:``}
  <p class="thanks-meta">${v(G[0])} &amp; ${v(G[1])} · ${v(K)}</p>
</footer>`,gt=`
<button class="music-btn" id="music-btn" type="button" aria-pressed="false" aria-label="Play music">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18.5a2.5 2.5 0 1 1-2.5-2.5c.5 0 1 .1 1.5.4V5.6l11-2.1v12a2.5 2.5 0 1 1-2.5-2.5c.5 0 1 .1 1.5.4V7.7l-9 1.7v9.1z" fill="currentColor"/><path class="mb-slash" d="M4 4l16 16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
</button>`;document.body.insertAdjacentHTML(`afterbegin`,x),document.getElementById(`app`).innerHTML=`
  ${tt}
  <canvas class="petals" id="petals" aria-hidden="true"></canvas>
  <main id="main">${ot}${st}${lt}${ut}${dt}${ft}${pt}${mt}</main>
  ${ht}
  ${gt}`,Fe({music:Xe(U.music)}),Le(),Re(),document.querySelectorAll(`[data-carousel]`).forEach(e=>ze(e)),Be({onReveal:()=>Ge(U)}),Ye(U.wishes);