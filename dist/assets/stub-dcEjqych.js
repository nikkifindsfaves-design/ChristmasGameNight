import{g as v,f as S,n as p,Z as $,a as y,s as g,_ as k,r as m,$ as H,a0 as R,b,c as _,a1 as E,e as u,i as L,a2 as C,a3 as f,d as N}from"./index-NkRhr5ag.js";import{m as x,s as A}from"./rules-DF8cGSHR.js";import{gameSmithElfOverlayHtml as G,bindGameSmithElf as B}from"./gameSmithElf-C2LfIist.js";const D=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"];function T(e){return`Round ${D[e]??String(e)}`}function q(){var a,n;const e=(n=(a=p())==null?void 0:a.games)==null?void 0:n.find(d=>d.id==="placeholder");return(e==null?void 0:e.name)??"Headbandz"}function O(e){return x(e,{extraHtml:A("Christmas Cash if you guess right",C.map(a=>({label:`Rounds ${a.rounds}`,amount:a.amount}))),scoreHint:"",primaryButton:null,layout:"split"})}function P(e,a){const n=a.length>0;return`
    <div class="headbands-setup">
      ${O(e)}
      ${n?'<button type="button" class="btn btn--primary btn--big headbands-setup__start" data-action="headbands-start">Start game</button>':'<p class="muted headbands-setup__hint">Add players on the game menu to start.</p>'}
    </div>`}function w({round:e,players:a,finished:n,roundChecked:d}){const t=a.filter(o=>!n.includes(o)),l=E(e),s=e>=f?"Finish game":"Next round",i=t.length===0?'<p class="muted">No players still guessing.</p>':`<ul class="headbands-round__list">
          ${t.map(o=>`
            <li class="headbands-round__row">
              <label class="headbands-round__pick">
                <input
                  type="checkbox"
                  class="headbands-round__check"
                  data-player="${u(o)}"
                  ${d.includes(o)?"checked":""}
                />
                <span class="headbands-round__name">${u(o)}</span>
              </label>
            </li>`).join("")}
        </ul>`;return`
    <section class="panel headbands-round">
      <h2 class="headbands-round__title">${u(T(e))}</h2>
      <p class="headbands-round__prize pill pill--cash">+${L(l)} each correct guess</p>
      ${i}
      <div class="headbands-round__actions">
        <button type="button" class="btn btn--primary btn--big" data-action="headbands-next">${u(s)}</button>
      </div>
    </section>`}function F(){return`
    <section class="panel headbands-done">
      <h2 class="panel__title">Game complete!</h2>
      <p class="lede">Everyone guessed or you finished round ${f}.</p>
      <div class="headbands-done__actions actions">
        <button type="button" class="btn btn--secondary" data-action="headbands-start">Play again</button>
        <button type="button" class="btn btn--primary" data-action="menu">Game menu</button>
      </div>
    </section>`}function U(){var i,o,h;const{night:e}=v(),a=S(),n=(a==null?void 0:a.players)??[],d=((i=p())==null?void 0:i.mysteryGameRules)??[],t=$(e),l=q();let c;t.phase==="playing"?c=w({round:t.round,players:n,finished:t.finished,roundChecked:t.roundChecked}):t.phase==="done"?c=F():c=P(d,n);const s=y(`${g(l,`${c}${G()}`,{backLabel:"Game menu"})}`);return s.querySelectorAll("[data-action=headbands-start]").forEach(r=>{r.addEventListener("click",()=>{k(e),m()})}),s.querySelectorAll(".headbands-round__check").forEach(r=>{r.addEventListener("change",()=>{H(e,r.dataset.player,r.checked)})}),(o=s.querySelector("[data-action=headbands-next]"))==null||o.addEventListener("click",()=>{R(e),m()}),(h=s.querySelector("[data-action=menu]"))==null||h.addEventListener("click",()=>{b({name:"menu"})}),_(s,()=>b({name:"menu"})),B(s,"placeholder"),s}function J(){var l;const e=N();if(e.game==="placeholder")return U();const n={jar:"Guess the Jar",tune:"Name That Tune"}[e.game]??"Coming soon",t=y(`
    ${g(n,`
      <div class="stub">
        <p class="stub__icon">🚧</p>
        <p class="lede">We will build this screen next. Scores still show on the right.</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </div>
      `,{backLabel:"Game menu"})}
  `);return(l=t.querySelector("[data-action=menu]"))==null||l.addEventListener("click",()=>b({name:"menu"})),_(t,()=>b({name:"menu"})),t}export{J as render};
