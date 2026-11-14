import{g as $,U as A,V as B,n as S,e as x,s as E,W as w,r as f,k as v,o as C,X as k,c as R,f as _,Y as H,Z as P}from"./index-DMQ46URs.js";const q="/wrapped.png",L="/unwrapped.png";function T(n){const t=n.minRaise??25;return`
        <div class="auction-bids">
          <div class="auction-bid-box">
            <span class="auction-bid-box__label">Starting bid</span>
            <span class="auction-bid-box__amount">${_(n.startingBid)}</span>
          </div>
          <div class="auction-bid-box">
            <span class="auction-bid-box__label">Raise by</span>
            <span class="auction-bid-box__amount">${_(t)}</span>
          </div>
        </div>`}function m(n,t,s,{allOpen:e=!1}={}){const a=e?n-1:s?t:t-1,u=Math.max(0,n-(a+1)),c=Array.from({length:n},(g,i)=>{const r=e||i<=a,l=!e&&i===t&&!s,d=r?"open":"wrapped",p=l?" auction-present--current":"",b=r?L:q;return`<span class="auction-present auction-present--${d}${p}" title="Item ${i+1}"><img class="auction-present__img" src="${b}" alt="" width="48" height="48" loading="lazy" decoding="async" /></span>`}).join(""),o=e?"All sold":`${u} left`;return`<div class="auction-presents" role="img" aria-label="${o}"><div class="auction-presents__gifts">${c}</div><p class="auction-presents__count">${o}</p></div>`}function y(n,t,{settling:s=!1}={}){const e=s?'<p class="auction-settle-hint">On Christmas Cash, pick the winner and enter the winning bid. Tap ✓ to deduct and go to the next item.</p>':"",a=s?"":'<button type="button" class="btn btn--primary btn--reveal" data-action="close-bidding">Bidding closed</button>';return`
      <section class="trivia-card trivia-card--focus auction-card${s?" auction-card--settle":""}">
        <p class="auction-card__item-num">Item ${t}</p>
        <h2 class="trivia-q auction-clue">${R(n.clue)}</h2>
        <div class="auction-card__foot">
          ${T(n)}
          ${a}
        </div>
        ${e}
      </section>`}function h(n,t){return`<div class="auction-stage">${n}${t}</div>`}function N(){var r,l,d,p;const{night:n}=$(),t=A(),s=B(n),e=k(),a=s.itemIndex,u=s.started&&a>=t.length,c=!u&&s.started?t[a]:null;let o="";if(!s.started)o=`
      <section class="trivia-card trivia-card--focus auction-hero--intro">
        <h2 class="trivia-q auction-intro">${((r=S())==null?void 0:r.auctionGiftCount)??t.length} mystery gifts. Zero refunds. Spend it all, because this cash is worthless after tonight.</h2>
        <button type="button" class="btn btn--primary auction-start-btn" data-action="start-auction">Start auction</button>
      </section>`;else if(u){const b=m(t.length,a,!1,{allOpen:!0});o=h(`
      <section class="trivia-card auction-card auction-card--done">
        <h2 class="panel__title">Auction complete</h2>
        <p class="lede muted">Every item has been sold. Head back to the game menu when you are ready.</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </section>`,b)}else e?o=h(y(c,a+1,{settling:!0}),m(t.length,a,!0)):o=h(y(c,a+1),m(t.length,a,!1));const g=e&&(c==null?void 0:c.startingBid)!=null?c.startingBid:null,i=x(`
    ${E("Auction",o,{backLabel:"Game menu",layoutClass:"layout--trivia",scoreboardOptions:g!=null?{auctionDefaultBid:g}:{}})}
  `);return(l=i.querySelector("[data-action=start-auction]"))==null||l.addEventListener("click",()=>{w(n),f()}),(d=i.querySelector("[data-action=close-bidding]"))==null||d.addEventListener("click",()=>{H(!1),P(!0),f()}),(p=i.querySelector("[data-action=menu]"))==null||p.addEventListener("click",()=>{v({name:"menu"})}),C(i,()=>v({name:"menu"})),i}export{N as render};
