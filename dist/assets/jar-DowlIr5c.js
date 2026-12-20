import{g as A,y as S,z as w,a as V,s as P,e as G,A as x,k as j,B as D,r as $,c as z,n as B,C as y,J as C,D as M,E as T,b as O}from"./index-J7k23MIi.js";import{gameSmithElfOverlayHtml as Z,bindGameSmithElf as F}from"./gameSmithElf-D2p5QhEB.js";import{gameSnowmanHostOverlayHtml as U,bindGameSnowmanHost as W}from"./gameSnowmanHost-DCn-6UX1.js";import{playJarRevealClip as K,jarRevealAnimationProgress as N,jarRevealElapsedMs as X,JAR_REVEAL_DURATION_MS as Y,stopJarRevealClip as H}from"./jarRevealAudio-C0thf_oS.js";function I(){return Math.random()<.5?"jar-mm--red":"jar-mm--green"}function tt(t){const a=document.createElement("span"),e=t??12+Math.floor(Math.random()*5);return a.className=`jar-mm ${I()}`,a.style.width=`${e}px`,a.style.height=`${e}px`,a.style.setProperty("--mm-size",`${e}px`),a}function at(){return Math.random()<.5?"jar-kiss--red":"jar-kiss--green"}function et(t){const a=document.createElement("span"),e=t??11+Math.floor(Math.random()*4),i=Math.round(e*1.32);a.className=`jar-kiss ${at()}`,a.style.width=`${e}px`,a.style.height=`${i}px`,a.style.setProperty("--kiss-w",`${e}px`);const n=document.createElement("span");return n.className="jar-kiss__foil",n.setAttribute("aria-hidden","true"),a.appendChild(n),a}function Q(t,a){return t==="kisses"?et(a):tt(a)}function rt(t){return t==="kisses"?`${Math.random()*56-28}deg`:`${Math.random()*360}deg`}function b(t,a,e,i,n){const s=Q(a,n);return s.style.left=`${e}%`,s.style.bottom=`${i}%`,s.style.transform=`rotate(${rt(a)})`,t.appendChild(s),s}function k(t,a=1,e="mms"){if(!t||(t.replaceChildren(),a<=.02))return;const i=e==="kisses"?11:13,n=26,s=Math.max(1,Math.ceil(n*Math.min(1,a))),c=e==="kisses"?10:11;for(let r=0;r<s;r++){const l=r%2===0?0:e==="kisses"?4.2:3.4;for(let u=0;u<i;u++){const d=6+l+u/(i-1)*78+(Math.random()-.5)*2.2;if(d<5||d>93)continue;const m=3+r/(n-1)*84;b(t,e,d,m,c+r%3)}}if(a>=.55){const r=Math.floor(85*a);for(let l=0;l<r;l++){const u=18+Math.random()*62;b(t,e,u,66+Math.random()*22,c+Math.floor(Math.random()*4))}}if(a>=.98)for(let r=0;r<38;r++)b(t,e,22+Math.random()*54,84+Math.random()*10,c+Math.floor(Math.random()*3))}function nt(t,a,e,i,n){const s=t.querySelector("[data-jar-counter]"),c=t.querySelector("[data-jar-heap]"),r=t.querySelector("[data-jar-rain]"),l=t.querySelector(".jar-scene"),u=t.querySelector("[data-action=jar-reveal]");if(!s||!c||!r){H();return}n(!0),l==null||l.classList.add("jar-scene--filling"),u==null||u.setAttribute("disabled","disabled"),c.replaceChildren();let d=0;const m=e==="kisses"?52:46;let f=0,E=0,g=!1,v=!1,J=0;function L(){g||(g=!0,s.textContent=String(a),s.classList.remove("jar-counter--spin"),k(c,1,e),l==null||l.classList.remove("jar-scene--filling"),l==null||l.classList.add("jar-scene--done"),H(),n(!1),i())}function _(){const o=Q(e,e==="kisses"?12:14);o.classList.add("jar-candy"),e==="kisses"&&o.classList.add("jar-candy--kiss"),o.style.left=`${12+Math.random()*76}%`,o.style.animationDuration=`${.5+Math.random()*.4}s`,o.style.animationDelay=`${Math.random()*.06}s`,r.appendChild(o),o.addEventListener("animationend",()=>o.remove())}function q(){if(v){const h=N(),p=X();if(h!=null&&p!=null)return{t:h,elapsed:p}}const o=performance.now()-J;return{t:Math.min(1,o/Y),elapsed:o}}function R(){if(g)return;const{t:o,elapsed:h}=q();if(!v&&o>=1){L();return}if(f=o<.94?(o/.94)**.92:1,h-d>=m&&(d=h,o<.9&&_()),c&&f-E>=.08&&(E=f,k(c,f,e)),o<.82)s.textContent=String(40+Math.floor(Math.random()*320)),s.classList.add("jar-counter--spin");else{const p=(o-.82)/.18;p<1?s.textContent=String(Math.floor(a*p+(1-p)*(a*.4+Math.random()*80))):(s.textContent=String(a),s.classList.remove("jar-counter--spin"))}requestAnimationFrame(R)}K(L).then(o=>{v=o,J=performance.now(),d=0,requestAnimationFrame(R)})}function st(){var t;return((t=B())==null?void 0:t.jarCandy)==="kisses"?"kisses":"mms"}function ot(t){return t==="kisses"?"Hershey&apos;s Kisses in the jar":"M&amp;Ms in the jar"}function it(t,a,e){const{winners:i}=S(t),n=C[a],s=i[a];if(s&&s!==e&&j(t,s,-n),e){for(const c of[1,2,3])c!==a&&i[c]===e&&(y(t,c,null),j(t,e,-C[c]));s!==e&&j(t,e,n),y(t,a,e)}else y(t,a,null)}function lt(t){const{night:a}=A();t.querySelectorAll("[data-jar-place]").forEach(e=>{e.addEventListener("change",()=>{const i=Number(e.dataset.jarPlace),n=e.value.trim()||null;it(a,i,n),$()})})}function ft(){var l,u;const{night:t}=A(),a=S(t),e=st(),i=x(),n=a.revealed&&a.count!=null,s=n||i?a.count??"—":"???",c=w(t)!=null,r=V(`
    ${P("Guess the Jar",`
      <div class="jar-game">
        <div class="jar-scene jar-scene--${e}${n?" jar-scene--done":""}" data-jar-candy="${e}">
          <div class="jar-counter jar-counter--hero${i?" jar-counter--spin":""}" data-jar-counter aria-live="polite">${G(String(s))}</div>
          <p class="jar-counter-label">${ot(e)}</p>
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
          ${n?'<button type="button" class="btn btn--ghost jar-again" data-action="jar-reset">Count again</button>':`<button type="button" class="btn btn--primary btn--big jar-how-many" data-action="jar-reveal" ${i?"disabled":""}>How many?</button>
                 ${c?"":'<p class="lede muted jar-config-hint">Set the jar count on the home screen under <strong>Game settings</strong>.</p>'}`}
        </div>
      </div>
      ${Z()}
      ${U()}
      `,{backLabel:"Game menu",layoutClass:"layout--jar",scoreboardOptions:n?{jarScoring:!0,jarWinners:a.winners}:{}})}
  `);return n&&!i&&k(r.querySelector("[data-jar-heap]"),1,e),(l=r.querySelector("[data-action=jar-reveal]"))==null||l.addEventListener("click",()=>{if(x())return;const d=w(t);if(d==null){alert("Set the jar count first: go Home → Game settings, pick this night, and enter how many candies are in the jar.");return}M(!0);const m=r.querySelector("[data-jar-counter]");m&&(m.textContent="···"),nt(r,d,e,()=>{T(t,d),$()},M)}),(u=r.querySelector("[data-action=jar-reset]"))==null||u.addEventListener("click",()=>{if(!confirm("Start a new jar count? This clears the reveal and removes place prizes from scores."))return;const{winners:d}=S(t);for(const m of[1,2,3]){const f=d[m];f&&j(t,f,-C[m])}D(t),M(!1),$()}),n&&lt(r),z(r,()=>O({name:"menu"})),F(r,"jar"),W(r,"jar"),r}export{ft as render};
