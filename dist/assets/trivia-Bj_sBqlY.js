import{n as H,g as k,f as x,h as O,a as D,s as L,i as Q,e as f,r as m,j as g,k as T,l as U,m as B,b as $,o as N,p as I,c as P,q as S,t as W,u as j,v as F,w as M,R as y,x as A}from"./index-DCWvTulZ.js";import{gameSmithElfOverlayHtml as V,bindGameSmithElf as u}from"./gameSmithElf-DvJNe5Z-.js";import{gameSnowmanHostOverlayHtml as X,bindGameSnowmanHost as p}from"./gameSnowmanHost-CmJmd9zu.js";import{TRIVIA_TIMER_SECONDS as z,bindTriviaTimer as J,stopTriviaTimer as K}from"./triviaTimer-Ck3Cd75R.js";const E=`Unscramble..
`;function q(a){return a.startsWith(E)}function R(a,e=""){const r=[...String(a)].map(d=>/\s/.test(d)?'<span class="trivia-tiles__break" aria-hidden="true"></span>':`<span class="trivia-tile">${f(d.toUpperCase())}</span>`).join("");return`<div class="${["trivia-tiles",e].filter(Boolean).join(" ")}" role="text">${r}</div>`}function Y(a,e,i){const r=e?R(i,"trivia-tiles--answer"):"";return`
    <div class="trivia-unscramble">
      <span class="trivia-unscramble__label">Unscramble</span>
      ${R(a,"trivia-tiles--scramble")}
      ${r}
    </div>`}function Z(a,e,i){if(q(a)){const r=a.slice(E.length);return Y(r,e,i)}return`<p class="trivia-q__text">${f(a)}</p>`}const s="trivia";function aa(a){return!!(a===1&&W(s)&&j(s)||a===2&&F(s)&&M(s))}function ea(a=!0){return`
        <div class="trivia-timer"${a?" hidden":""} data-trivia-timer aria-live="polite">
          <span class="trivia-timer__ring" aria-hidden="true"></span>
          <span class="trivia-timer__value" data-trivia-timer-value>${z}</span>
          <span class="trivia-timer__label">sec</span>
        </div>`}function la(){var w,_;const a=H(),{night:e}=k();x();const i=O(e),r=a.trivia,c=r[i],d=i>=r.length-1,l=S(),C=I(),h=q(c.question),G=l&&!h,b=!l&&aa(e),t=D(`
    ${L("Christmas Trivia",`
      <div class="trivia-meta">
        <span class="pill">Question ${i+1} of ${r.length}</span>
        <span class="pill pill--cash">+${Q(y.triviaCorrect)} each correct</span>
      </div>
      <section class="trivia-card trivia-card--focus${h?" trivia-card--unscramble":""}${l?" trivia-card--revealed":""}">
        ${l?"":ea(b)}
        <div class="trivia-card__body">
          <h2 class="trivia-q">${Z(c.question,l,c.answer)}</h2>
        </div>
        ${G?`<div class="trivia-answer"><span class="trivia-answer__label">Answer</span><p>${f(c.answer)}</p></div>`:l?"":'<button type="button" class="btn btn--primary btn--reveal" data-action="reveal">Reveal answer</button>'}
      </section>
      ${V()}
      ${X()}
      `,{backLabel:"Game menu",layoutClass:"layout--trivia",scoreboardOptions:l?{triviaScoring:!0,triviaAwardedNames:C}:{}})}
  `);(w=t.querySelector("[data-action=reveal]"))==null||w.addEventListener("click",()=>{K(),A(!0),m()}),t.querySelectorAll(".score-row__check").forEach(o=>{o.addEventListener("change",()=>{const n=o.dataset.player;o.checked?g(n)||(T(e,n,y.triviaCorrect),U(n)):g(n)&&(T(e,n,-50),B(n)),m()})}),(_=t.querySelector("[data-action=trivia-next]"))==null||_.addEventListener("click",()=>{if(d){$({name:"menu"});return}N(e,i+1),A(!1),I().clear(),m()}),P(t,()=>$({name:"menu"}));const v=()=>{const o=t.querySelector("[data-game-smith-elf]"),n=t.querySelector("[data-game-snowman-host]");o&&!o.hidden||n&&!n.hidden||J(t,e,i,{revealed:S()})};return b?e===1?(u(t,s,{onIntroDismissed:v}),p(t,s)):(u(t,s),p(t,s,{onIntroDismissed:v})):(u(t,s),p(t,s),l||v()),t}export{la as render};
