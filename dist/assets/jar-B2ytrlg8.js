import{g as E,u as b,a as H,s as V,e as _,v as J,k as p,w as A,r as $,c as P,n as R,x as v,J as S,y as g,z,b as G}from"./index-NkRhr5ag.js";import{gameSmithElfOverlayHtml as B,bindGameSmithElf as Z}from"./gameSmithElf-C2LfIist.js";function D(){return Math.random()<.5?"jar-mm--red":"jar-mm--green"}function F(a){const t=document.createElement("span"),e=a??12+Math.floor(Math.random()*5);return t.className=`jar-mm ${D()}`,t.style.width=`${e}px`,t.style.height=`${e}px`,t.style.setProperty("--mm-size",`${e}px`),t}function O(){return Math.random()<.5?"jar-kiss--red":"jar-kiss--green"}function T(a){const t=document.createElement("span"),e=a??11+Math.floor(Math.random()*4),o=Math.round(e*1.32);t.className=`jar-kiss ${O()}`,t.style.width=`${e}px`,t.style.height=`${o}px`,t.style.setProperty("--kiss-w",`${e}px`);const s=document.createElement("span");return s.className="jar-kiss__foil",s.setAttribute("aria-hidden","true"),t.appendChild(s),t}function Q(a,t){return a==="kisses"?T(t):F(t)}function W(a){return a==="kisses"?`${Math.random()*56-28}deg`:`${Math.random()*360}deg`}function M(a,t,e,o,s){const n=Q(t,s);return n.style.left=`${e}%`,n.style.bottom=`${o}%`,n.style.transform=`rotate(${W(t)})`,a.appendChild(n),n}function C(a,t=1,e="mms"){if(!a||(a.replaceChildren(),t<=.02))return;const o=e==="kisses"?11:13,s=26,n=Math.max(1,Math.ceil(s*Math.min(1,t))),r=e==="kisses"?10:11;for(let c=0;c<n;c++){const i=c%2===0?0:e==="kisses"?4.2:3.4;for(let l=0;l<o;l++){const d=6+i+l/(o-1)*78+(Math.random()-.5)*2.2;if(d<5||d>93)continue;const m=3+c/(s-1)*84;M(a,e,d,m,r+c%3)}}if(t>=.55){const c=Math.floor(85*t);for(let i=0;i<c;i++){const l=18+Math.random()*62;M(a,e,l,66+Math.random()*22,r+Math.floor(Math.random()*4))}}if(t>=.98)for(let c=0;c<38;c++)M(a,e,22+Math.random()*54,84+Math.random()*10,r+Math.floor(Math.random()*3))}function U(a,t,e,o,s){const n=a.querySelector("[data-jar-counter]"),r=a.querySelector("[data-jar-heap]"),c=a.querySelector("[data-jar-rain]"),i=a.querySelector(".jar-scene"),l=a.querySelector("[data-action=jar-reveal]");if(!n||!r||!c)return;s(!0),i==null||i.classList.add("jar-scene--filling"),l==null||l.setAttribute("disabled","disabled"),r.replaceChildren();const d=4e3,m=performance.now();let k=0;const q=e==="kisses"?52:46;let h=0,x=0;function w(){const u=Q(e,e==="kisses"?12:14);u.classList.add("jar-candy"),e==="kisses"&&u.classList.add("jar-candy--kiss"),u.style.left=`${12+Math.random()*76}%`,u.style.animationDuration=`${.5+Math.random()*.4}s`,u.style.animationDelay=`${Math.random()*.06}s`,c.appendChild(u),u.addEventListener("animationend",()=>u.remove())}function L(u){const j=u-m,f=Math.min(1,j/d);if(h=f<.94?(f/.94)**.92:1,j-k>=q&&(k=j,f<.9&&w()),r&&h-x>=.08&&(x=h,C(r,h,e)),f<.82)n.textContent=String(40+Math.floor(Math.random()*320)),n.classList.add("jar-counter--spin");else{const y=(f-.82)/.18;y<1?n.textContent=String(Math.floor(t*y+(1-y)*(t*.4+Math.random()*80))):(n.textContent=String(t),n.classList.remove("jar-counter--spin"))}f<1?requestAnimationFrame(L):(n.textContent=String(t),n.classList.remove("jar-counter--spin"),C(r,1,e),i==null||i.classList.remove("jar-scene--filling"),i==null||i.classList.add("jar-scene--done"),s(!1),o())}requestAnimationFrame(L)}function K(){return 95+Math.floor(Math.random()*306)}function X(){var a;return((a=R())==null?void 0:a.jarCandy)==="kisses"?"kisses":"mms"}function Y(a){return a==="kisses"?"Hershey&apos;s Kisses in the jar":"M&amp;Ms in the jar"}function N(a,t,e){const{winners:o}=b(a),s=S[t],n=o[t];if(n&&n!==e&&p(a,n,-s),e){for(const r of[1,2,3])r!==t&&o[r]===e&&(v(a,r,null),p(a,e,-S[r]));n!==e&&p(a,e,s),v(a,t,e)}else v(a,t,null)}function I(a){const{night:t}=E();a.querySelectorAll("[data-jar-place]").forEach(e=>{e.addEventListener("change",()=>{const o=Number(e.dataset.jarPlace),s=e.value.trim()||null;N(t,o,s),$()})})}function ea(){var c,i;const{night:a}=E(),t=b(a),e=X(),o=J(),s=t.revealed&&t.count!=null,n=s||o?t.count??"—":"???",r=H(`
    ${V("Guess the Jar",`
      <div class="jar-game">
        <div class="jar-scene jar-scene--${e}${s?" jar-scene--done":""}" data-jar-candy="${e}">
          <div class="jar-counter jar-counter--hero${o?" jar-counter--spin":""}" data-jar-counter aria-live="polite">${_(String(n))}</div>
          <p class="jar-counter-label">${Y(e)}</p>
          <div class="jar-stage">
            <div class="jar-rain" data-jar-rain aria-hidden="true"></div>
            <figure class="jar-vessel">
              <div class="jar-glass">
                <div class="jar-heap" data-jar-heap aria-hidden="true"></div>
                <svg class="jar-silhouette" viewBox="0 0 200 254" aria-hidden="true" focusable="false">
                  <defs>
                    <clipPath id="jar-interior-clip" clipPathUnits="objectBoundingBox">
                      <path
                        transform="scale(0.005 0.003937)"
                        d="M 78 20 H 122 Q 128 20 130 27 V 35 Q 128 43 156 48 V 218 Q 156 250 100 254 Q 44 250 44 218 V 48 Q 72 43 70 35 V 27 Q 72 20 78 20 Z"
                      />
                    </clipPath>
                    <linearGradient id="jar-body-glass" x1="0.2" y1="0" x2="0.85" y2="1">
                      <stop offset="0%" stop-color="rgba(255,255,255,0.22)" />
                      <stop offset="55%" stop-color="rgba(210,235,255,0.1)" />
                      <stop offset="100%" stop-color="rgba(160,205,225,0.06)" />
                    </linearGradient>
                  </defs>
                  <path
                    class="jar-silhouette__glass"
                    d="M 78 20 H 122 Q 128 20 130 27 V 35 Q 128 43 156 48 V 218 Q 156 250 100 254 Q 44 250 44 218 V 48 Q 72 43 70 35 V 27 Q 72 20 78 20 Z"
                    fill="url(#jar-body-glass)"
                  />
                  <path
                    class="jar-silhouette__rim"
                    d="M 78 20 H 122 Q 128 20 130 27 V 32 H 70 V 27 Q 72 20 78 20 Z"
                    fill="rgba(255,255,255,0.1)"
                  />
                  <path class="jar-silhouette__threads" d="M 74 33 H 126" fill="none" />
                </svg>
                <div class="jar-lid" aria-hidden="true">
                  <span class="jar-lid__ridge" aria-hidden="true"></span>
                </div>
              </div>
            </figure>
          </div>
          ${s?'<button type="button" class="btn btn--ghost jar-again" data-action="jar-reset">Count again</button>':`<button type="button" class="btn btn--primary btn--big jar-how-many" data-action="jar-reveal" ${o?"disabled":""}>How many?</button>`}
        </div>
      </div>
      ${B()}
      `,{backLabel:"Game menu",layoutClass:"layout--jar",scoreboardOptions:s?{jarScoring:!0,jarWinners:t.winners}:{}})}
  `);return s&&!o&&C(r.querySelector("[data-jar-heap]"),1,e),(c=r.querySelector("[data-action=jar-reveal]"))==null||c.addEventListener("click",()=>{if(J())return;const l=K();g(!0);const d=r.querySelector("[data-jar-counter]");d&&(d.textContent="···"),U(r,l,e,()=>{z(a,l),$()},g)}),(i=r.querySelector("[data-action=jar-reset]"))==null||i.addEventListener("click",()=>{if(!confirm("Start a new jar count? This clears the reveal and removes place prizes from scores."))return;const{winners:l}=b(a);for(const d of[1,2,3]){const m=l[d];m&&p(a,m,-S[d])}A(a),g(!1),$()}),s&&I(r),P(r,()=>G({name:"menu"})),Z(r,"jar"),r}export{ea as render};
