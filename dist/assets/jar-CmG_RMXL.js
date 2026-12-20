import{g as H,y as S,a as q,s as V,e as P,z as x,k as j,A as D,r as $,c as G,n as z,B as g,J as C,C as M,D as B,b as O}from"./index-DCWvTulZ.js";import{gameSmithElfOverlayHtml as Z,bindGameSmithElf as T}from"./gameSmithElf-DvJNe5Z-.js";import{gameSnowmanHostOverlayHtml as F,bindGameSnowmanHost as U}from"./gameSnowmanHost-CmJmd9zu.js";import{playJarRevealClip as W,jarRevealAnimationProgress as K,jarRevealElapsedMs as N,JAR_REVEAL_DURATION_MS as X,stopJarRevealClip as w}from"./jarRevealAudio-tKV_ozbk.js";function Y(){return Math.random()<.5?"jar-mm--red":"jar-mm--green"}function I(a){const t=document.createElement("span"),e=a??12+Math.floor(Math.random()*5);return t.className=`jar-mm ${Y()}`,t.style.width=`${e}px`,t.style.height=`${e}px`,t.style.setProperty("--mm-size",`${e}px`),t}function aa(){return Math.random()<.5?"jar-kiss--red":"jar-kiss--green"}function ta(a){const t=document.createElement("span"),e=a??11+Math.floor(Math.random()*4),i=Math.round(e*1.32);t.className=`jar-kiss ${aa()}`,t.style.width=`${e}px`,t.style.height=`${i}px`,t.style.setProperty("--kiss-w",`${e}px`);const n=document.createElement("span");return n.className="jar-kiss__foil",n.setAttribute("aria-hidden","true"),t.appendChild(n),t}function A(a,t){return a==="kisses"?ta(t):I(t)}function ea(a){return a==="kisses"?`${Math.random()*56-28}deg`:`${Math.random()*360}deg`}function b(a,t,e,i,n){const s=A(t,n);return s.style.left=`${e}%`,s.style.bottom=`${i}%`,s.style.transform=`rotate(${ea(t)})`,a.appendChild(s),s}function k(a,t=1,e="mms"){if(!a||(a.replaceChildren(),t<=.02))return;const i=e==="kisses"?11:13,n=26,s=Math.max(1,Math.ceil(n*Math.min(1,t))),r=e==="kisses"?10:11;for(let c=0;c<s;c++){const l=c%2===0?0:e==="kisses"?4.2:3.4;for(let d=0;d<i;d++){const u=6+l+d/(i-1)*78+(Math.random()-.5)*2.2;if(u<5||u>93)continue;const m=3+c/(n-1)*84;b(a,e,u,m,r+c%3)}}if(t>=.55){const c=Math.floor(85*t);for(let l=0;l<c;l++){const d=18+Math.random()*62;b(a,e,d,66+Math.random()*22,r+Math.floor(Math.random()*4))}}if(t>=.98)for(let c=0;c<38;c++)b(a,e,22+Math.random()*54,84+Math.random()*10,r+Math.floor(Math.random()*3))}function ra(a,t,e,i,n){const s=a.querySelector("[data-jar-counter]"),r=a.querySelector("[data-jar-heap]"),c=a.querySelector("[data-jar-rain]"),l=a.querySelector(".jar-scene"),d=a.querySelector("[data-action=jar-reveal]");if(!s||!r||!c){w();return}n(!0),l==null||l.classList.add("jar-scene--filling"),d==null||d.setAttribute("disabled","disabled"),r.replaceChildren();let u=0;const m=e==="kisses"?52:46;let h=0,J=0,v=!1,y=!1,E=0;function L(){v||(v=!0,s.textContent=String(t),s.classList.remove("jar-counter--spin"),k(r,1,e),l==null||l.classList.remove("jar-scene--filling"),l==null||l.classList.add("jar-scene--done"),w(),n(!1),i())}function Q(){const o=A(e,e==="kisses"?12:14);o.classList.add("jar-candy"),e==="kisses"&&o.classList.add("jar-candy--kiss"),o.style.left=`${12+Math.random()*76}%`,o.style.animationDuration=`${.5+Math.random()*.4}s`,o.style.animationDelay=`${Math.random()*.06}s`,c.appendChild(o),o.addEventListener("animationend",()=>o.remove())}function _(){if(y){const p=K(),f=N();if(p!=null&&f!=null)return{t:p,elapsed:f}}const o=performance.now()-E;return{t:Math.min(1,o/X),elapsed:o}}function R(){if(v)return;const{t:o,elapsed:p}=_();if(!y&&o>=1){L();return}if(h=o<.94?(o/.94)**.92:1,p-u>=m&&(u=p,o<.9&&Q()),r&&h-J>=.08&&(J=h,k(r,h,e)),o<.82)s.textContent=String(40+Math.floor(Math.random()*320)),s.classList.add("jar-counter--spin");else{const f=(o-.82)/.18;f<1?s.textContent=String(Math.floor(t*f+(1-f)*(t*.4+Math.random()*80))):(s.textContent=String(t),s.classList.remove("jar-counter--spin"))}requestAnimationFrame(R)}W(L).then(o=>{y=o,E=performance.now(),u=0,requestAnimationFrame(R)})}function na(){return 95+Math.floor(Math.random()*306)}function sa(){var a;return((a=z())==null?void 0:a.jarCandy)==="kisses"?"kisses":"mms"}function oa(a){return a==="kisses"?"Hershey&apos;s Kisses in the jar":"M&amp;Ms in the jar"}function ia(a,t,e){const{winners:i}=S(a),n=C[t],s=i[t];if(s&&s!==e&&j(a,s,-n),e){for(const r of[1,2,3])r!==t&&i[r]===e&&(g(a,r,null),j(a,e,-C[r]));s!==e&&j(a,e,n),g(a,t,e)}else g(a,t,null)}function la(a){const{night:t}=H();a.querySelectorAll("[data-jar-place]").forEach(e=>{e.addEventListener("change",()=>{const i=Number(e.dataset.jarPlace),n=e.value.trim()||null;ia(t,i,n),$()})})}function fa(){var c,l;const{night:a}=H(),t=S(a),e=sa(),i=x(),n=t.revealed&&t.count!=null,s=n||i?t.count??"—":"???",r=q(`
    ${V("Guess the Jar",`
      <div class="jar-game">
        <div class="jar-scene jar-scene--${e}${n?" jar-scene--done":""}" data-jar-candy="${e}">
          <div class="jar-counter jar-counter--hero${i?" jar-counter--spin":""}" data-jar-counter aria-live="polite">${P(String(s))}</div>
          <p class="jar-counter-label">${oa(e)}</p>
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
          ${n?'<button type="button" class="btn btn--ghost jar-again" data-action="jar-reset">Count again</button>':`<button type="button" class="btn btn--primary btn--big jar-how-many" data-action="jar-reveal" ${i?"disabled":""}>How many?</button>`}
        </div>
      </div>
      ${Z()}
      ${F()}
      `,{backLabel:"Game menu",layoutClass:"layout--jar",scoreboardOptions:n?{jarScoring:!0,jarWinners:t.winners}:{}})}
  `);return n&&!i&&k(r.querySelector("[data-jar-heap]"),1,e),(c=r.querySelector("[data-action=jar-reveal]"))==null||c.addEventListener("click",()=>{if(x())return;const d=na();M(!0);const u=r.querySelector("[data-jar-counter]");u&&(u.textContent="···"),ra(r,d,e,()=>{B(a,d),$()},M)}),(l=r.querySelector("[data-action=jar-reset]"))==null||l.addEventListener("click",()=>{if(!confirm("Start a new jar count? This clears the reveal and removes place prizes from scores."))return;const{winners:d}=S(a);for(const u of[1,2,3]){const m=d[u];m&&j(a,m,-C[u])}D(a),M(!1),$()}),n&&la(r),G(r,()=>O({name:"menu"})),T(r,"jar"),U(r,"jar"),r}export{fa as render};
