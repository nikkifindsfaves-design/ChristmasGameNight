import{a9 as R,K as k,g as x,aa as q,ab as P,n as O,a as T,s as N,ac as D,r as I,b as w,c as U,ad as L,ae as W,e as j,af as F,ag as M,t as K,u as Q,v as V,w as z,i as E,ah as Y,ai as C,aj as Z,ak as J}from"./index-DCWvTulZ.js";import{bindGameSmithElf as y,gameSmithElfOverlayHtml as X}from"./gameSmithElf-DvJNe5Z-.js";import{bindGameSnowmanHost as A,gameSnowmanHostOverlayHtml as tt}from"./gameSnowmanHost-CmJmd9zu.js";function nt(){const a="./".endsWith("/")?"./":".//",e="audio/Gavel.wav".split("/").map(s=>encodeURIComponent(s)).join("/");return`${a}${e}`}const at=nt(),et=5;let d=null;async function st(){d||(d=new Audio(at),R(d,et)),d.pause(),d.currentTime=0,await k();try{await d.play()}catch{}}const i="auction",ot="/wrapped.png",it="/unwrapped.png";function ct(t){const a=t.minRaise??25;return`
        <div class="auction-bids">
          <div class="auction-bid-box">
            <span class="auction-bid-box__label">Starting bid</span>
            <span class="auction-bid-box__amount">${E(t.startingBid)}</span>
          </div>
          <div class="auction-bid-box">
            <span class="auction-bid-box__label">Raise by</span>
            <span class="auction-bid-box__amount">${E(a)}</span>
          </div>
        </div>`}function _(t,a,e,{allOpen:s=!1}={}){const o=s?t-1:e?a:a-1,l=Math.max(0,t-(o+1)),c=Array.from({length:t},(v,n)=>{const p=s||n<=o,b=!s&&n===a&&!e,f=p?"open":"wrapped",g=b?" auction-present--current":"",h=p?it:ot;return`<span class="auction-present auction-present--${f}${g}" title="Item ${n+1}"><img class="auction-present__img" src="${h}" alt="" width="48" height="48" loading="lazy" decoding="async" /></span>`}).join(""),r=s?"All sold":`${l} left`;return`<div class="auction-presents" role="img" aria-label="${r}"><div class="auction-presents__gifts">${c}</div><p class="auction-presents__count">${r}</p></div>`}function G(t,a,{settling:e=!1}={}){const s=e?'<p class="auction-settle-hint">On Christmas Cash, pick the winner and enter the winning bid. Tap ✓ to deduct and go to the next item.</p>':"",o=e?"":'<button type="button" class="btn btn--primary btn--reveal" data-action="close-bidding">Bidding closed</button>';return`
      <section class="trivia-card trivia-card--focus auction-card${e?" auction-card--settle":""}">
        <p class="auction-card__item-num">Item ${a}</p>
        <h2 class="trivia-q auction-clue">${j(t.clue)}</h2>
        <div class="auction-card__foot">
          ${ct(t)}
          ${o}
        </div>
        ${s}
      </section>`}function $(t,a){return`<div class="auction-stage">${t}${a}</div>`}function rt(t){return!!(t===1&&K(i)&&Q(i)||t===2&&V(i)&&z(i))}function H(){F()||M()}function ut(){P(x().night).started||L()}function pt(){var f,g,h,B;const{night:t}=x(),a=q(),e=P(t),s=W(),o=e.itemIndex,l=e.started&&o>=a.length,c=!l&&e.started?a[o]:null;let r="";if(!e.started)r=`
      <section class="trivia-card trivia-card--focus auction-hero--intro">
        <h2 class="trivia-q auction-intro">${((f=O())==null?void 0:f.auctionGiftCount)??a.length} mystery gifts. Zero refunds. Spend it all, because this cash is worthless after tonight.</h2>
        <button type="button" class="btn btn--primary auction-start-btn" data-action="start-auction">Start auction</button>
      </section>`;else if(l){const u=_(a.length,o,!1,{allOpen:!0});r=$(`
      <section class="trivia-card auction-card auction-card--done">
        <h2 class="panel__title">Auction complete</h2>
        <p class="lede muted">Every item has been sold. Head back to the game menu when you are ready.</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </section>`,u)}else s?r=$(G(c,o+1,{settling:!0}),_(a.length,o,!0)):r=$(G(c,o+1),_(a.length,o,!1));const v=s&&(c==null?void 0:c.startingBid)!=null?c.startingBid:null,n=T(`
    ${N("Auction",`${r}${X()}${tt()}`,{backLabel:"Game menu",layoutClass:"layout--trivia",scoreboardOptions:v!=null?{auctionDefaultBid:v}:{}})}
  `);(g=n.querySelector("[data-action=start-auction]"))==null||g.addEventListener("click",()=>{Y(),H(),D(t),I()}),(h=n.querySelector("[data-action=close-bidding]"))==null||h.addEventListener("click",()=>{C(),st(),Z(!1),J(!0),I()}),(B=n.querySelector("[data-action=menu]"))==null||B.addEventListener("click",()=>{w({name:"menu"})}),U(n,()=>w({name:"menu"}));const p=rt(t),b=()=>{const u=n.querySelector("[data-game-smith-elf]"),m=n.querySelector("[data-game-snowman-host]");u&&!u.hidden||m&&!m.hidden||ut()};if(p)t===1?(y(n,i,{onIntroDismissed:b}),A(n,i)):(y(n,i),A(n,i,{onIntroDismissed:b}));else{y(n,i),A(n,i);const u=n.querySelector("[data-game-smith-elf]"),m=n.querySelector("[data-game-snowman-host]"),S=!!(u&&!u.hidden)||!!(m&&!m.hidden);!e.started&&!l&&!S?L():e.started&&!l&&!s&&H()}return l&&C(),n}export{pt as render};
