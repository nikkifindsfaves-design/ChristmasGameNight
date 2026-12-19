import{g as w,f as G,G as H,n as c,a as T,s as _,b as a,c as R,X as L,r as P,d as x}from"./index-NkRhr5ag.js";import{m as E,s as B}from"./rules-DF8cGSHR.js";import{t as O,s as A}from"./teams-DqVIyfue.js";function S(n){return{backLabel:"Game menu",layoutClass:n?"layout--tune":void 0,scoreboardOptions:n?{tuneTeamBoard:!0}:{}}}function X(){var d,y,b,h,g,f,v;const C=x().step??"split",{night:p}=w(),o=G(),u=(o==null?void 0:o.players)??[],i=H(p),e=i.team1.length+i.team2.length>0,k=((d=c())==null?void 0:d.pictionaryGameRules)??[],l=(b=(y=c())==null?void 0:y.games)==null?void 0:b.find(t=>t.id==="pictionary"),m=(l==null?void 0:l.name)??"Christmas Pictionary";if(C==="rules"){const t=((h=c())==null?void 0:h.pictionaryTeamCash)??[],q=E(k,{extraHtml:B("Christmas Cash (for everyone on the team)",t)}),r=T(`
      ${_(m,q,S(e))}
    `);return(g=r.querySelector("[data-action=menu]"))==null||g.addEventListener("click",()=>a({name:"menu"})),R(r,()=>a({name:"pictionary",step:"split"})),r}const $=u.length<2?`
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Add at least two players on the game menu before splitting teams.</p>
      </section>`:`
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Randomly divide everyone into two teams as evenly as possible.</p>
        ${e?"":`<div class="tune-split__actions">
          <button type="button" class="btn btn--primary btn--big" data-action="pictionary-split">Random split</button>
        </div>
        <p class="muted tune-split__hint">Tap <strong>Random split</strong> to deal players into teams.</p>`}
        ${e?O(i):""}
        ${e?`<div class="tune-split__footer">
          <button type="button" class="btn btn--ghost" data-action="pictionary-split">Split again</button>
          <button type="button" class="btn btn--primary" data-action="pictionary-rules">Continue</button>
        </div>`:""}
      </section>`,s=T(`
    ${_(m,$,S(e))}
  `);return(f=s.querySelector("[data-action=pictionary-split]"))==null||f.addEventListener("click",()=>{const t=A(u);L(p,t.team1,t.team2),P()}),(v=s.querySelector("[data-action=pictionary-rules]"))==null||v.addEventListener("click",()=>{a({name:"pictionary",step:"rules"})}),R(s,()=>a({name:"menu"})),s}export{X as render};
