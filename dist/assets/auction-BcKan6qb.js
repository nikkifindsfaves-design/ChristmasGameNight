import{g as $,a4 as A,a5 as B,n as S,a as x,s as E,a6 as w,r as f,b as v,c as C,a7 as R,e as k,i as _,a8 as H,a9 as P}from"./index-NkRhr5ag.js";const q="/wrapped.png",L="/unwrapped.png";function T(a){const t=a.minRaise??25;return`
        <div class="auction-bids">
          <div class="auction-bid-box">
            <span class="auction-bid-box__label">Starting bid</span>
            <span class="auction-bid-box__amount">${_(a.startingBid)}</span>
          </div>
          <div class="auction-bid-box">
            <span class="auction-bid-box__label">Raise by</span>
            <span class="auction-bid-box__amount">${_(t)}</span>
          </div>
        </div>`}function m(a,t,s,{allOpen:e=!1}={}){const n=e?a-1:s?t:t-1,u=Math.max(0,a-(n+1)),c=Array.from({length:a},(g,i)=>{const r=e||i<=n,l=!e&&i===t&&!s,d=r?"open":"wrapped",p=l?" auction-present--current":"",b=r?L:q;return`<span class="auction-present auction-present--${d}${p}" title="Item ${i+1}"><img class="auction-present__img" src="${b}" alt="" width="48" height="48" loading="lazy" decoding="async" /></span>`}).join(""),o=e?"All sold":`${u} left`;return`<div class="auction-presents" role="img" aria-label="${o}"><div class="auction-presents__gifts">${c}</div><p class="auction-presents__count">${o}</p></div>`}function y(a,t,{settling:s=!1}={}){const e=s?'<p class="auction-settle-hint">On Christmas Cash, pick the winner and enter the winning bid. Tap ✓ to deduct and go to the next item.</p>':"",n=s?"":'<button type="button" class="btn btn--primary btn--reveal" data-action="close-bidding">Bidding closed</button>';return`
      <section class="trivia-card trivia-card--focus auction-card${s?" auction-card--settle":""}">
        <p class="auction-card__item-num">Item ${t}</p>
        <h2 class="trivia-q auction-clue">${k(a.clue)}</h2>
        <div class="auction-card__foot">
          ${T(a)}
          ${n}
        </div>
        ${e}
      </section>`}function h(a,t){return`<div class="auction-stage">${a}${t}</div>`}function N(){var r,l,d,p;const{night:a}=$(),t=A(),s=B(a),e=R(),n=s.itemIndex,u=s.started&&n>=t.length,c=!u&&s.started?t[n]:null;let o="";if(!s.started)o=`
      <section class="trivia-card trivia-card--focus auction-hero--intro">
        <h2 class="trivia-q auction-intro">${((r=S())==null?void 0:r.auctionGiftCount)??t.length} mystery gifts. Zero refunds. Spend it all, because this cash is worthless after tonight.</h2>
        <button type="button" class="btn btn--primary auction-start-btn" data-action="start-auction">Start auction</button>
      </section>`;else if(u){const b=m(t.length,n,!1,{allOpen:!0});o=h(`
      <section class="trivia-card auction-card auction-card--done">
        <h2 class="panel__title">Auction complete</h2>
        <p class="lede muted">Every item has been sold. Head back to the game menu when you are ready.</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </section>`,b)}else e?o=h(y(c,n+1,{settling:!0}),m(t.length,n,!0)):o=h(y(c,n+1),m(t.length,n,!1));const g=e&&(c==null?void 0:c.startingBid)!=null?c.startingBid:null,i=x(`
    ${E("Auction",o,{backLabel:"Game menu",layoutClass:"layout--trivia",scoreboardOptions:g!=null?{auctionDefaultBid:g}:{}})}
  `);return(l=i.querySelector("[data-action=start-auction]"))==null||l.addEventListener("click",()=>{w(a),f()}),(d=i.querySelector("[data-action=close-bidding]"))==null||d.addEventListener("click",()=>{H(!1),P(!0),f()}),(p=i.querySelector("[data-action=menu]"))==null||p.addEventListener("click",()=>{v({name:"menu"})}),C(i,()=>v({name:"menu"})),i}export{N as render};
