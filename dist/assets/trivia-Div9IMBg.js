import{n as S,g as q,f as C,h as E,a as k,s as x,i as L,e as v,r as d,j as f,k as h,l as U,m as H,b,o as j,p as g,c as B,q as I,R as w,t as $}from"./index-NkRhr5ag.js";import{gameSmithElfOverlayHtml as N,bindGameSmithElf as Q}from"./gameSmithElf-C2LfIist.js";const A=`Unscramble..
`;function R(a){return a.startsWith(A)}function _(a,e=""){const t=[...String(a)].map(l=>/\s/.test(l)?'<span class="trivia-tiles__break" aria-hidden="true"></span>':`<span class="trivia-tile">${v(l.toUpperCase())}</span>`).join("");return`<div class="${["trivia-tiles",e].filter(Boolean).join(" ")}" role="text">${t}</div>`}function D(a,e,s){const t=e?_(s,"trivia-tiles--answer"):"";return`
    <div class="trivia-unscramble">
      <span class="trivia-unscramble__label">Unscramble</span>
      ${_(a,"trivia-tiles--scramble")}
      ${t}
    </div>`}function G(a,e,s){if(R(a)){const t=a.slice(A.length);return D(t,e,s)}return`<p class="trivia-q__text">${v(a)}</p>`}function W(){var u,p;const a=S(),{night:e}=q();C();const s=E(e),t=a.trivia,n=t[s],l=s>=t.length-1,c=I(),T=g(),m=R(n.question),y=c&&!m,i=k(`
    ${x("Christmas Trivia",`
      <div class="trivia-meta">
        <span class="pill">Question ${s+1} of ${t.length}</span>
        <span class="pill pill--cash">+${L(w.triviaCorrect)} each correct</span>
      </div>
      <section class="trivia-card trivia-card--focus${m?" trivia-card--unscramble":""}${c?" trivia-card--revealed":""}">
        <div class="trivia-card__body">
          <h2 class="trivia-q">${G(n.question,c,n.answer)}</h2>
        </div>
        ${y?`<div class="trivia-answer"><span class="trivia-answer__label">Answer</span><p>${v(n.answer)}</p></div>`:c?"":'<button type="button" class="btn btn--primary btn--reveal" data-action="reveal">Reveal answer</button>'}
      </section>
      ${N()}
      `,{backLabel:"Game menu",layoutClass:"layout--trivia",scoreboardOptions:c?{triviaScoring:!0,triviaAwardedNames:T}:{}})}
  `);return(u=i.querySelector("[data-action=reveal]"))==null||u.addEventListener("click",()=>{$(!0),d()}),i.querySelectorAll(".score-row__check").forEach(o=>{o.addEventListener("change",()=>{const r=o.dataset.player;o.checked?f(r)||(h(e,r,w.triviaCorrect),U(r)):f(r)&&(h(e,r,-50),H(r)),d()})}),(p=i.querySelector("[data-action=trivia-next]"))==null||p.addEventListener("click",()=>{if(l){b({name:"menu"});return}j(e,s+1),$(!1),g().clear(),d()}),B(i,()=>b({name:"menu"})),Q(i,"trivia"),i}export{W as render};
