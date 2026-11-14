import{n as r,T as h,e as b,s as g,k as i,o as p,S as y}from"./index-DMQ46URs.js";import{m as f,s as C}from"./rules-B9doUJjj.js";function S(){var n,o,l,m;const t=y();let a={jar:"Guess the Jar",tune:"Name That Tune"}[t.game]??"Coming soon";if(t.game==="placeholder"){const e=(o=(n=r())==null?void 0:n.games)==null?void 0:o.find(d=>d.id==="placeholder");a=(e==null?void 0:e.name)??"Headbandz"}const u=((l=r())==null?void 0:l.mysteryGameRules)??[],c=t.game==="placeholder"?f(u,{extraHtml:C("Christmas Cash if you guess right",h.map(e=>({label:`Rounds ${e.rounds}`,amount:e.amount}))),scoreHint:"When someone guesses right, add their Christmas Cash with the ✏️ on the scoreboard."}):`
      <div class="stub">
        <p class="stub__icon">🚧</p>
        <p class="lede">We will build this screen next. Scores still show on the right.</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </div>
      `,s=b(`
    ${g(a,c,{backLabel:"Game menu"})}
  `);return(m=s.querySelector("[data-action=menu]"))==null||m.addEventListener("click",()=>i({name:"menu"})),p(s,()=>i({name:"menu"})),s}export{S as render};
