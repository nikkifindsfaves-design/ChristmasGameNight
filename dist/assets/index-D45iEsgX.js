(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const O={id:1,label:"The Smith Sleigh-Off",games:[{id:"trivia",name:"Christmas Trivia",icon:"❓"},{id:"jar",name:"Guess the Jar",icon:"🫙"},{id:"tune",name:"Name That Tune",icon:"🎵"},{id:"placeholder",name:"Mystery Game",icon:"🎁"}],trivia:[{question:"What is the name of the Grinch's dog?",answer:"Max"},{question:"In Home Alone, what city are the McCallisters flying to when they leave Kevin behind?",answer:"Paris"},{question:"What color is Rudolph's nose?",answer:"Red"},{question:"What ghostly gift-giver trains on the Polar Express?",answer:"Santa Claus"},{question:"What do people traditionally put on top of a Christmas tree?",answer:"A star or angel (either is fine)"}]},P={id:2,label:"The Kustanborter Kringle Klash",games:[{id:"trivia",name:"Christmas Trivia",icon:"❓"},{id:"jar",name:"Guess the Jar",icon:"🫙"},{id:"pictionary",name:"Christmas Pictionary",icon:"🎨"},{id:"placeholder",name:"Mystery Game",icon:"🎁"}],trivia:[{question:"What is Frosty the Snowman's nose made of?",answer:"A button"},{question:"In A Christmas Carol, who was Scrooge's business partner?",answer:"Jacob Marley"},{question:"Which country started the tradition of putting up a Christmas tree?",answer:"Germany"},{question:"What Christmas plant do people kiss under?",answer:"Mistletoe"},{question:"How many ghosts visit Scrooge in A Christmas Carol?",answer:"Four (Marley plus three spirits)"}]},H="christmasgamenight-v1",A={triviaCorrect:100},f=()=>({players:[],scores:{},triviaIndex:0});function B(){try{const e=localStorage.getItem(H);return e?JSON.parse(e):{night:null,nights:{1:f(),2:f()}}}catch{return{night:null,nights:{1:f(),2:f()}}}}let u=B();function b(){localStorage.setItem(H,JSON.stringify(u))}function w(){return u}function K(e){u.night=e,b()}function q(){u.night=null,b()}function _(){const e=u.night;return e?u.nights[String(e)]??f():null}function C(e){const t=String(e);return u.nights[t]||(u.nights[t]=f()),u.nights[t]}function j(e,t){const n=C(e),a=t.map(i=>i.trim()).filter(Boolean);n.players=a;const s={};for(const i of a)s[i]=n.scores[i]??0;n.scores=s,b()}function M(e,t,n){const a=C(e);t in a.scores&&(a.scores[t]+=n,b())}function J(e){return C(e).triviaIndex}function W(e,t){C(e).triviaIndex=t,b()}function D(){u={night:null,nights:{1:f(),2:f()}},b()}const F={1:O,2:P},N={1:"/The Smith Sleigh-Off@2x.png",2:"/The Kustanborter Kringle Klash@2x.png"};let p={name:"home"},y=!1,g=new Set;function x(){const{night:e}=w();return e?F[e]:null}function E(e){return`$${e.toLocaleString()}`}function l(e){p=e,e.name==="trivia"&&(y=!1,g=new Set),v()}function $(e){const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild}const U=280;function R(e){const t=e.querySelector("[data-sparkle-layer]");if(t){t.replaceChildren();for(let n=0;n<U;n++){const a=document.createElement("span");a.className="sparkle-dot";const s=Math.random()<.18,i=s?10+Math.random()*14:5+Math.random()*9;s&&a.classList.add("sparkle-dot--big"),Math.random()<.45&&a.classList.add("sparkle-dot--gold"),a.style.left=`${Math.random()*100}%`,a.style.top=`${Math.random()*100}%`,a.style.width=`${i}px`,a.style.height=`${i}px`,a.style.animationDelay=`${Math.random()*1.1}s`,a.style.animationDuration=`${.35+Math.random()*.45}s`,t.appendChild(a)}}}function Y({showEditPlayers:e=!1,triviaScoring:t=!1,triviaAwardedNames:n=null}={}){var m;const a=_(),s=n??new Set,i=[];t?i.push('<button type="button" class="scoreboard__done" data-action="trivia-next" aria-label="Next question" title="Next question"><span aria-hidden="true">✓</span></button>'):e&&i.push('<button type="button" class="scoreboard__edit" data-action="edit-players" aria-label="Edit player names" title="Edit player names"><span aria-hidden="true">✏️</span></button>');const r=i.length?`<div class="scoreboard__actions">${i.join("")}</div>`:"";if(!((m=a==null?void 0:a.players)!=null&&m.length))return`<aside class="scoreboard scoreboard--empty"><div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${r}</div><p class="muted">Add players to see scores.</p></aside>`;const h=[...a.players].sort((o,c)=>(a.scores[c]??0)-(a.scores[o]??0)).map(o=>{if(t){const c=s.has(o);return`
      <li class="score-row score-row--pick">
        <label class="score-row__pick">
          <input type="checkbox" class="score-row__check" data-player="${d(o)}" ${c?"checked":""} />
          <span class="score-row__name">${d(o)}</span>
        </label>
        <span class="score-row__cash">${E(a.scores[o]??0)}</span>
      </li>`}return`
      <li class="score-row">
        <span class="score-row__name">${d(o)}</span>
        <span class="score-row__cash">${E(a.scores[o]??0)}</span>
      </li>`}).join("");return`<aside class="scoreboard"><div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${r}</div><ol class="score-list">${h}</ol></aside>`}function d(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function G(){return`
      <div class="home-fx" aria-hidden="true">
        <div class="home-snow"></div>
        <div class="home-sparkle-layer" data-sparkle-layer></div>
      </div>`}function S(e,t,{showBack:n=!0,backLabel:a="Back",variant:s="festive",layoutClass:i="",scoreboardEditPlayers:r=!1,hideTopbar:h=!1,showHomeButton:m=!1,scoreboardOptions:o={}}={}){const c=x(),T=c?c.label:"";if(s==="home")return`
    <div class="shell shell--home">
      ${G()}
      <div class="home-stage">
        <header class="home-hero">
          <div class="home-hero__title-wrap">
            <h1 class="home-hero__title">The Jingle Jackpot</h1>
          </div>
        </header>
        <main class="main--home">${t}</main>
      </div>
    </div>
  `;const k=s!=="home";return`
    <div class="shell${k?" shell--home shell--festive-page":""}">
      ${k?G():""}
      <div class="${k?"festive-page-inner":""}">
      ${k&&m?'<button type="button" class="festive-home btn btn--ghost" data-action="go-home">Home</button>':""}
      ${h?"":`
      <header class="topbar">
        <div class="topbar__titles">
          <h1 class="brand">${d(e)}</h1>
          ${T?`<p class="topbar__night">${d(T)}</p>`:""}
        </div>
        ${n?`<button type="button" class="btn btn--ghost" data-action="back">${d(a)}</button>`:""}
      </header>`}
      <div class="layout${i?` ${i}`:""}">
        <main class="main">${t}</main>
        ${w().night?Y({showEditPlayers:r,...o}):""}
      </div>
      </div>
    </div>
  `}function z(e){R(e),Q(e)}function Q(e){var t;(t=e.querySelector("[data-action=go-home]"))==null||t.addEventListener("click",()=>{q(),l({name:"home"})})}function I(){var t;const e=$(`
    ${S("",`
      <div class="home-menu">
        <p class="home-pick">Choose tonight's family showdown</p>
        <div class="night-btns">
          <button type="button" class="night-btn" data-night="1">
            <img
              class="night-btn__img"
              src="${encodeURI(N[1])}"
              alt="${d(O.label)}"
            />
          </button>
          <button type="button" class="night-btn" data-night="2">
            <img
              class="night-btn__img"
              src="${encodeURI(N[2])}"
              alt="${d(P.label)}"
            />
          </button>
        </div>
        <p class="footer-note footer-note--home"><button type="button" class="link-btn" data-action="reset-all">Reset all saved data</button></p>
      </div>
      `,{showBack:!1,variant:"home"})}
  `);return e.querySelectorAll("[data-night]").forEach(n=>{n.addEventListener("click",()=>{K(Number(n.dataset.night)),_().players.length?l({name:"menu"}):l({name:"players"})})}),(t=e.querySelector("[data-action=reset-all]"))==null||t.addEventListener("click",()=>{confirm("Clear all player names, scores, and progress for both nights?")&&(D(),l({name:"home"}))}),e}function V(){const e=_(),{night:t}=w(),n=e.players.length?e.players.join(`
`):"",a=$(`
    ${S("Player Names",`
      <p class="lede">Type one name per line (about 10 players). You can edit this later from the game menu.</p>
      <label class="field">
        <span class="field__label">Players</span>
        <textarea class="textarea" rows="12" data-players-input placeholder="Alex&#10;Jamie&#10;...">${d(n)}</textarea>
      </label>
      <div class="actions">
        <button type="button" class="btn btn--primary" data-action="save-players">Save &amp; continue</button>
      </div>
      `,{showBack:!1})}
  `);return a.querySelector("[data-action=save-players]").addEventListener("click",()=>{const i=a.querySelector("[data-players-input]").value.split(/\r?\n/),r=[],h=new Set;for(const m of i){const o=m.trim();if(!o)continue;const c=o.toLowerCase();h.has(c)||(h.add(c),r.push(o))}if(!r.length){alert("Add at least one player name.");return}j(t,r),l({name:"menu"})}),L(a),a}function X(){var n;const e=x(),t=$(`
    ${S("",`
      <header class="menu-head">
        <h1 class="brand menu-head__title">${d(e.label)}</h1>
        <p class="menu-head__sub">Choose a Game</p>
      </header>
      <div class="card-grid card-grid--menu">
        ${e.games.map(a=>`
          <button type="button" class="card card--game" data-game="${a.id}">
            <span class="card__icon">${a.icon}</span>
            <span class="card__title">${d(a.name)}</span>
          </button>`).join("")}
      </div>
      `,{showBack:!1,layoutClass:"layout--games",scoreboardEditPlayers:!0,hideTopbar:!0,showHomeButton:!0})}
  `);return t.querySelectorAll("[data-game]").forEach(a=>{a.addEventListener("click",()=>{const s=a.dataset.game;l(s==="trivia"?{name:"trivia"}:s==="jar"?{name:"stub",game:"jar"}:s==="tune"?{name:"stub",game:"tune"}:s==="pictionary"?{name:"stub",game:"pictionary"}:{name:"stub",game:"placeholder"})})}),(n=t.querySelector("[data-action=edit-players]"))==null||n.addEventListener("click",()=>l({name:"players"})),t}function Z(){var h,m;const e=x(),{night:t}=w();_();const n=J(t),a=e.trivia,s=a[n],i=n>=a.length-1,r=$(`
    ${S("Christmas Trivia",`
      <div class="trivia-meta">
        <span class="pill">Question ${n+1} of ${a.length}</span>
        <span class="pill pill--cash">+${E(A.triviaCorrect)} each correct</span>
      </div>
      <section class="trivia-card trivia-card--focus">
        <h2 class="trivia-q">${d(s.question)}</h2>
        ${y?`<div class="trivia-answer"><span class="trivia-answer__label">Answer</span><p>${d(s.answer)}</p></div>`:'<button type="button" class="btn btn--primary btn--big" data-action="reveal">Reveal answer</button>'}
      </section>
      `,{backLabel:"Game menu",layoutClass:"layout--trivia",scoreboardOptions:y?{triviaScoring:!0,triviaAwardedNames:g}:{}})}
  `);return(h=r.querySelector("[data-action=reveal]"))==null||h.addEventListener("click",()=>{y=!0,v()}),r.querySelectorAll(".score-row__check").forEach(o=>{o.addEventListener("change",()=>{const c=o.dataset.player;o.checked?g.has(c)||(M(t,c,A.triviaCorrect),g.add(c)):g.has(c)&&(M(t,c,-100),g.delete(c)),v()})}),(m=r.querySelector("[data-action=trivia-next]"))==null||m.addEventListener("click",()=>{if(i){l({name:"menu"});return}W(t,n+1),y=!1,g=new Set,v()}),L(r,()=>l({name:"menu"})),r}function ee(){var a;const t={jar:"Guess the Jar",tune:"Name That Tune",pictionary:"Christmas Pictionary",placeholder:"Mystery Game"}[p.game]??"Coming soon",n=$(`
    ${S(t,`
      <div class="stub">
        <p class="stub__icon">🚧</p>
        <p class="lede">We will build this screen next. Scores still show on the right.</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </div>
      `,{backLabel:"Game menu"})}
  `);return(a=n.querySelector("[data-action=menu]"))==null||a.addEventListener("click",()=>l({name:"menu"})),L(n,()=>l({name:"menu"})),n}function L(e,t){var n;(n=e.querySelector("[data-action=back]"))==null||n.addEventListener("click",()=>{t?t():te()})}function te(){p.name==="players"?(q(),l({name:"home"})):p.name==="menu"?(q(),l({name:"home"})):(p.name==="trivia"||p.name==="stub")&&l({name:"menu"})}function v(){const e=document.getElementById("app");e.innerHTML="";let t;switch(p.name){case"home":t=I();break;case"players":t=V();break;case"menu":t=X();break;case"trivia":t=Z();break;case"stub":t=ee();break;default:t=I()}e.append(t),p.name==="home"?R(t):z(t)}function ae(){const{night:e}=w();e&&(p=_().players.length?{name:"menu"}:{name:"players"}),v()}ae();
