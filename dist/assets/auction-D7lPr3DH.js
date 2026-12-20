import{aa as P,L as R,g as H,ab as k,ac as x,ad as q,a as O,s as N,ae as T,r as S,b as I,c as D,af as L,ag as U,e as W,ah as F,ai as j,t as M,u as Q,v as V,w as z,i as w,aj as K,ak as E,al as Y,am as Z}from"./index-J7k23MIi.js";import{bindGameSmithElf as y,gameSmithElfOverlayHtml as J}from"./gameSmithElf-D2p5QhEB.js";import{bindGameSnowmanHost as A,gameSnowmanHostOverlayHtml as X}from"./gameSnowmanHost-DCn-6UX1.js";function tt(){const n="./".endsWith("/")?"./":".//",e="audio/Gavel.wav".split("/").map(s=>encodeURIComponent(s)).join("/");return`${n}${e}`}const at=tt(),nt=3;let d=null;async function et(){d||(d=new Audio(at),P(d,nt)),d.pause(),d.currentTime=0,await R();try{await d.play()}catch{}}const i="auction",st="/wrapped.png",ot="/unwrapped.png";function it(t){const n=t.minRaise??25;return`
        <div class="auction-bids">
          <div class="auction-bid-box">
            <span class="auction-bid-box__label">Starting bid</span>
            <span class="auction-bid-box__amount">${w(t.startingBid)}</span>
          </div>
          <div class="auction-bid-box">
            <span class="auction-bid-box__label">Raise by</span>
            <span class="auction-bid-box__amount">${w(n)}</span>
          </div>
        </div>`}function _(t,n,e,{allOpen:s=!1}={}){const o=s?t-1:e?n:n-1,l=Math.max(0,t-(o+1)),c=Array.from({length:t},(v,a)=>{const p=s||a<=o,b=!s&&a===n&&!e,f=p?"open":"wrapped",g=b?" auction-present--current":"",h=p?ot:st;return`<span class="auction-present auction-present--${f}${g}" title="Item ${a+1}"><img class="auction-present__img" src="${h}" alt="" width="48" height="48" loading="lazy" decoding="async" /></span>`}).join(""),r=s?"All sold":`${l} left`;return`<div class="auction-presents" role="img" aria-label="${r}"><div class="auction-presents__gifts">${c}</div><p class="auction-presents__count">${r}</p></div>`}function C(t,n,{settling:e=!1}={}){const s=e?'<p class="auction-settle-hint">On Christmas Cash, pick the winner and enter the winning bid. Tap ✓ to deduct and go to the next item.</p>':"",o=e?"":'<button type="button" class="btn btn--primary btn--reveal" data-action="close-bidding">Bidding closed</button>';return`
      <section class="trivia-card trivia-card--focus auction-card${e?" auction-card--settle":""}">
        <p class="auction-card__item-num">Item ${n}</p>
        <h2 class="trivia-q auction-clue">${W(t.clue)}</h2>
        <div class="auction-card__foot">
          ${it(t)}
          ${o}
        </div>
        ${s}
      </section>`}function $(t,n){return`<div class="auction-stage">${t}${n}</div>`}function ct(t){return!!(t===1&&M(i)&&Q(i)||t===2&&V(i)&&z(i))}function G(){F()||j()}function rt(){x(H().night).started||L()}function mt(){var f,g,h;const{night:t}=H(),n=k(),e=x(t),s=U(),o=e.itemIndex,l=e.started&&o>=n.length,c=!l&&e.started?n[o]:null;let r="";if(!e.started)r=`
      <section class="trivia-card trivia-card--focus auction-hero--intro">
        <h2 class="trivia-q auction-intro">${q(t)} mystery gifts. Zero refunds. Spend it all, because this cash is worthless after tonight.</h2>
        <button type="button" class="btn btn--primary auction-start-btn" data-action="start-auction">Start auction</button>
      </section>`;else if(l){const u=_(n.length,o,!1,{allOpen:!0});r=$(`
      <section class="trivia-card auction-card auction-card--done">
        <h2 class="panel__title">Auction complete</h2>
        <p class="lede muted">Every item has been sold. Head back to the game menu when you are ready.</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </section>`,u)}else s?r=$(C(c,o+1,{settling:!0}),_(n.length,o,!0)):r=$(C(c,o+1),_(n.length,o,!1));const v=s&&(c==null?void 0:c.startingBid)!=null?c.startingBid:null,a=O(`
    ${N("Auction",`${r}${J()}${X()}`,{backLabel:"Game menu",layoutClass:"layout--trivia",scoreboardOptions:v!=null?{auctionDefaultBid:v}:{}})}
  `);(f=a.querySelector("[data-action=start-auction]"))==null||f.addEventListener("click",()=>{K(),G(),T(t),S()}),(g=a.querySelector("[data-action=close-bidding]"))==null||g.addEventListener("click",()=>{E(),et(),Y(!1),Z(!0),S()}),(h=a.querySelector("[data-action=menu]"))==null||h.addEventListener("click",()=>{I({name:"menu"})}),D(a,()=>I({name:"menu"}));const p=ct(t),b=()=>{const u=a.querySelector("[data-game-smith-elf]"),m=a.querySelector("[data-game-snowman-host]");u&&!u.hidden||m&&!m.hidden||rt()};if(p)t===1?(y(a,i,{onIntroDismissed:b}),A(a,i)):(y(a,i),A(a,i,{onIntroDismissed:b}));else{y(a,i),A(a,i);const u=a.querySelector("[data-game-smith-elf]"),m=a.querySelector("[data-game-snowman-host]"),B=!!(u&&!u.hidden)||!!(m&&!m.hidden);!e.started&&!l&&!B?L():e.started&&!l&&!s&&G()}return l&&E(),a}export{mt as render};
