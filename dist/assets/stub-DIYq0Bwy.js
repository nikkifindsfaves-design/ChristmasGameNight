import{g as S,f as v,n as p,a3 as H,a as y,s as g,a4 as $,r as h,a5 as k,a6 as R,b,c as _,a7 as E,e as u,i as L,a8 as C,a9 as f,d as G}from"./index-J7k23MIi.js";import{m as N,s as x}from"./rules-UFUXyJ20.js";import{gameSmithElfOverlayHtml as A,bindGameSmithElf as B}from"./gameSmithElf-D2p5QhEB.js";import{gameSnowmanHostOverlayHtml as D,bindGameSnowmanHost as T}from"./gameSnowmanHost-DCn-6UX1.js";const q=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"];function w(e){return`Round ${q[e]??String(e)}`}function O(){var a,n;const e=(n=(a=p())==null?void 0:a.games)==null?void 0:n.find(d=>d.id==="placeholder");return(e==null?void 0:e.name)??"Headbandz"}function P(e){return N(e,{extraHtml:x("Christmas Cash if you guess right",C.map(a=>({label:`Rounds ${a.rounds}`,amount:a.amount}))),scoreHint:"",primaryButton:null,layout:"split"})}function F(e,a){const n=a.length>0;return`
    <div class="headbands-setup">
      ${P(e)}
      ${n?'<button type="button" class="btn btn--primary btn--big headbands-setup__start" data-action="headbands-start">Start game</button>':'<p class="muted headbands-setup__hint">Add players on the game menu to start.</p>'}
    </div>`}function U({round:e,players:a,finished:n,roundChecked:d}){const t=a.filter(o=>!n.includes(o)),l=E(e),s=e>=f?"Finish game":"Next round",i=t.length===0?'<p class="muted">No players still guessing.</p>':`<ul class="headbands-round__list">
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
      <h2 class="headbands-round__title">${u(w(e))}</h2>
      <p class="headbands-round__prize pill pill--cash">+${L(l)} each correct guess</p>
      ${i}
      <div class="headbands-round__actions">
        <button type="button" class="btn btn--primary btn--big" data-action="headbands-next">${u(s)}</button>
      </div>
    </section>`}function j(){return`
    <section class="panel headbands-done">
      <h2 class="panel__title">Game complete!</h2>
      <p class="lede">Everyone guessed or you finished round ${f}.</p>
      <div class="headbands-done__actions actions">
        <button type="button" class="btn btn--secondary" data-action="headbands-start">Play again</button>
        <button type="button" class="btn btn--primary" data-action="menu">Game menu</button>
      </div>
    </section>`}function z(){var i,o,m;const{night:e}=S(),a=v(),n=(a==null?void 0:a.players)??[],d=((i=p())==null?void 0:i.mysteryGameRules)??[],t=H(e),l=O();let r;t.phase==="playing"?r=U({round:t.round,players:n,finished:t.finished,roundChecked:t.roundChecked}):t.phase==="done"?r=j():r=F(d,n);const s=y(`${g(l,`${r}${A()}${D()}`,{backLabel:"Game menu"})}`);return s.querySelectorAll("[data-action=headbands-start]").forEach(c=>{c.addEventListener("click",()=>{$(e),h()})}),s.querySelectorAll(".headbands-round__check").forEach(c=>{c.addEventListener("change",()=>{k(e,c.dataset.player,c.checked)})}),(o=s.querySelector("[data-action=headbands-next]"))==null||o.addEventListener("click",()=>{R(e),h()}),(m=s.querySelector("[data-action=menu]"))==null||m.addEventListener("click",()=>{b({name:"menu"})}),_(s,()=>b({name:"menu"})),B(s,"placeholder"),T(s,"placeholder"),s}function X(){var l;const e=G();if(e.game==="placeholder")return z();const n={jar:"Guess the Jar",tune:"Name That Tune"}[e.game]??"Coming soon",t=y(`
    ${g(n,`
      <div class="stub">
        <p class="stub__icon">🚧</p>
        <p class="lede">We will build this screen next. Scores still show on the right.</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </div>
      `,{backLabel:"Game menu"})}
  `);return(l=t.querySelector("[data-action=menu]"))==null||l.addEventListener("click",()=>b({name:"menu"})),_(t,()=>b({name:"menu"})),t}export{X as render};
