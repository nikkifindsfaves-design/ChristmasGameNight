import{n as A,g as R,a as T,b as y,e as k,s as C,f as $,c as v,r as n,h as u,d as h,i as S,j as x,k as p,l as E,m,o as L,p as _,R as f,q as g}from"./index-DMQ46URs.js";function I(){var l,d;const b=A(),{night:t}=R();T();const s=y(t),i=b.trivia,c=i[s],w=s>=i.length-1,o=_(),q=m(),e=k(`
    ${C("Christmas Trivia",`
      <div class="trivia-meta">
        <span class="pill">Question ${s+1} of ${i.length}</span>
        <span class="pill pill--cash">+${$(f.triviaCorrect)} each correct</span>
      </div>
      <section class="trivia-card trivia-card--focus">
        <h2 class="trivia-q">${v(c.question)}</h2>
        ${o?`<div class="trivia-answer"><span class="trivia-answer__label">Answer</span><p>${v(c.answer)}</p></div>`:'<button type="button" class="btn btn--primary btn--reveal" data-action="reveal">Reveal answer</button>'}
      </section>
      `,{backLabel:"Game menu",layoutClass:"layout--trivia",scoreboardOptions:o?{triviaScoring:!0,triviaAwardedNames:q}:{}})}
  `);return(l=e.querySelector("[data-action=reveal]"))==null||l.addEventListener("click",()=>{g(!0),n()}),e.querySelectorAll(".score-row__check").forEach(r=>{r.addEventListener("change",()=>{const a=r.dataset.player;r.checked?u(a)||(h(t,a,f.triviaCorrect),S(a)):u(a)&&(h(t,a,-50),x(a)),n()})}),(d=e.querySelector("[data-action=trivia-next]"))==null||d.addEventListener("click",()=>{if(w){p({name:"menu"});return}E(t,s+1),g(!1),m().clear(),n()}),L(e,()=>p({name:"menu"})),e}export{I as render};
