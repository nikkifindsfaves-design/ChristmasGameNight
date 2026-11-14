import{g as Q,t as b,e as V,s as H,c as _,u as J,d as p,v as A,r as $,o as P,n as R,w as v,J as S,x as g,y as z,k as B}from"./index-CIh_2T2_.js";function G(){return Math.random()<.5?"jar-mm--red":"jar-mm--green"}function Z(a){const t=document.createElement("span"),e=a??12+Math.floor(Math.random()*5);return t.className=`jar-mm ${G()}`,t.style.width=`${e}px`,t.style.height=`${e}px`,t.style.setProperty("--mm-size",`${e}px`),t}function D(){return Math.random()<.5?"jar-kiss--red":"jar-kiss--green"}function F(a){const t=document.createElement("span"),e=a??11+Math.floor(Math.random()*4),o=Math.round(e*1.32);t.className=`jar-kiss ${D()}`,t.style.width=`${e}px`,t.style.height=`${o}px`,t.style.setProperty("--kiss-w",`${e}px`);const r=document.createElement("span");return r.className="jar-kiss__foil",r.setAttribute("aria-hidden","true"),t.appendChild(r),t}function q(a,t){return a==="kisses"?F(t):Z(t)}function T(a){return a==="kisses"?`${Math.random()*56-28}deg`:`${Math.random()*360}deg`}function M(a,t,e,o,r){const s=q(t,r);return s.style.left=`${e}%`,s.style.bottom=`${o}%`,s.style.transform=`rotate(${T(t)})`,a.appendChild(s),s}function C(a,t=1,e="mms"){if(!a||(a.replaceChildren(),t<=.02))return;const o=e==="kisses"?11:13,r=26,s=Math.max(1,Math.ceil(r*Math.min(1,t))),n=e==="kisses"?10:11;for(let c=0;c<s;c++){const i=c%2===0?0:e==="kisses"?4.2:3.4;for(let l=0;l<o;l++){const d=6+i+l/(o-1)*78+(Math.random()-.5)*2.2;if(d<5||d>93)continue;const f=3+c/(r-1)*84;M(a,e,d,f,n+c%3)}}if(t>=.55){const c=Math.floor(85*t);for(let i=0;i<c;i++){const l=18+Math.random()*62;M(a,e,l,66+Math.random()*22,n+Math.floor(Math.random()*4))}}if(t>=.98)for(let c=0;c<38;c++)M(a,e,22+Math.random()*54,84+Math.random()*10,n+Math.floor(Math.random()*3))}function W(a,t,e,o,r){const s=a.querySelector("[data-jar-counter]"),n=a.querySelector("[data-jar-heap]"),c=a.querySelector("[data-jar-rain]"),i=a.querySelector(".jar-scene"),l=a.querySelector("[data-action=jar-reveal]");if(!s||!n||!c)return;r(!0),i==null||i.classList.add("jar-scene--filling"),l==null||l.setAttribute("disabled","disabled"),n.replaceChildren();const d=4e3,f=performance.now();let k=0;const w=e==="kisses"?52:46;let h=0,x=0;function E(){const u=q(e,e==="kisses"?12:14);u.classList.add("jar-candy"),e==="kisses"&&u.classList.add("jar-candy--kiss"),u.style.left=`${12+Math.random()*76}%`,u.style.animationDuration=`${.5+Math.random()*.4}s`,u.style.animationDelay=`${Math.random()*.06}s`,c.appendChild(u),u.addEventListener("animationend",()=>u.remove())}function L(u){const j=u-f,m=Math.min(1,j/d);if(h=m<.94?(m/.94)**.92:1,j-k>=w&&(k=j,m<.9&&E()),n&&h-x>=.08&&(x=h,C(n,h,e)),m<.82)s.textContent=String(40+Math.floor(Math.random()*320)),s.classList.add("jar-counter--spin");else{const y=(m-.82)/.18;y<1?s.textContent=String(Math.floor(t*y+(1-y)*(t*.4+Math.random()*80))):(s.textContent=String(t),s.classList.remove("jar-counter--spin"))}m<1?requestAnimationFrame(L):(s.textContent=String(t),s.classList.remove("jar-counter--spin"),C(n,1,e),i==null||i.classList.remove("jar-scene--filling"),i==null||i.classList.add("jar-scene--done"),r(!1),o())}requestAnimationFrame(L)}function O(){return 95+Math.floor(Math.random()*306)}function U(){var a;return((a=R())==null?void 0:a.jarCandy)==="kisses"?"kisses":"mms"}function K(a){return a==="kisses"?"Hershey&apos;s Kisses in the jar":"M&amp;Ms in the jar"}function X(a,t,e){const{winners:o}=b(a),r=S[t],s=o[t];if(s&&s!==e&&p(a,s,-r),e){for(const n of[1,2,3])n!==t&&o[n]===e&&(v(a,n,null),p(a,e,-S[n]));s!==e&&p(a,e,r),v(a,t,e)}else v(a,t,null)}function Y(a){const{night:t}=Q();a.querySelectorAll("[data-jar-place]").forEach(e=>{e.addEventListener("change",()=>{const o=Number(e.dataset.jarPlace),r=e.value.trim()||null;X(t,o,r),$()})})}function I(){var c,i;const{night:a}=Q(),t=b(a),e=U(),o=J(),r=t.revealed&&t.count!=null,s=r||o?t.count??"—":"???",n=V(`
    ${H("Guess the Jar",`
      <div class="jar-game">
        <div class="jar-scene jar-scene--${e}${r?" jar-scene--done":""}" data-jar-candy="${e}">
          <div class="jar-counter jar-counter--hero${o?" jar-counter--spin":""}" data-jar-counter aria-live="polite">${_(String(s))}</div>
          <p class="jar-counter-label">${K(e)}</p>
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
          ${r?'<button type="button" class="btn btn--ghost jar-again" data-action="jar-reset">Count again</button>':`<button type="button" class="btn btn--primary btn--big jar-how-many" data-action="jar-reveal" ${o?"disabled":""}>How many?</button>`}
        </div>
      </div>
      `,{backLabel:"Game menu",layoutClass:"layout--jar",scoreboardOptions:r?{jarScoring:!0,jarWinners:t.winners}:{}})}
  `);return r&&!o&&C(n.querySelector("[data-jar-heap]"),1,e),(c=n.querySelector("[data-action=jar-reveal]"))==null||c.addEventListener("click",()=>{if(J())return;const l=O();g(!0);const d=n.querySelector("[data-jar-counter]");d&&(d.textContent="···"),W(n,l,e,()=>{z(a,l),$()},g)}),(i=n.querySelector("[data-action=jar-reset]"))==null||i.addEventListener("click",()=>{if(!confirm("Start a new jar count? This clears the reveal and removes place prizes from scores."))return;const{winners:l}=b(a);for(const d of[1,2,3]){const f=l[d];f&&p(a,f,-S[d])}A(a),g(!1),$()}),r&&Y(n),P(n,()=>B({name:"menu"})),n}export{I as render};
