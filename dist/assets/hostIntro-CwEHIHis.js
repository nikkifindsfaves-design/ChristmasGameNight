import{H as M,e as T,g as C,n as q,a as k,s as F,b as E,c as V,d as G}from"./index-DCWvTulZ.js";const Q={1:"elf"},A={elf:{tts:{rate:1.02,pitch:1.12,volume:M},voiceNameIncludes:"",voiceLang:"en"}};function B(t){return Q[t]??null}function R(t){const e=B(t);return e?A[e]??null:null}const N=["Line one.","Line two.","Line three.","Line four.","Line five."];function O(t,e){return t===1&&e==="trivia"?N:null}const H="host-mouth--talk",U=120;function $(t){const e=t.querySelectorAll("[data-host-mouth]");if(!e.length)return{setTalking:()=>{},destroy:()=>{}};let n=null;const r=()=>{n&&(window.clearInterval(n),n=null),e.forEach(s=>s.classList.remove("host-mouth--flap-open"))},u=()=>{if(n)return;let s=!0;n=window.setInterval(()=>{s=!s,e.forEach(l=>l.classList.toggle("host-mouth--flap-open",s))},U)};return{setTalking:s=>{e.forEach(l=>l.classList.toggle(H,s)),s?u():r()},destroy:()=>{r(),e.forEach(s=>s.classList.remove(H))}}}function I(){return`
    <svg
      class="host-elf"
      viewBox="0 0 280 320"
      role="img"
      aria-label="Elf game host"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hostElfHat" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#e84552" />
          <stop offset="100%" stop-color="#a81e2a" />
        </linearGradient>
        <linearGradient id="hostElfSkin" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f5d4b8" />
          <stop offset="100%" stop-color="#d9a87c" />
        </linearGradient>
        <filter id="hostElfShadow" x="-20%" y="-10%" width="140%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.35" />
        </filter>
      </defs>
      <g filter="url(#hostElfShadow)">
        <ellipse cx="140" cy="298" rx="72" ry="14" fill="rgba(0,0,0,0.28)" />
        <!-- Hat -->
        <path
          fill="url(#hostElfHat)"
          d="M58 118 Q140 28 222 118 L205 142 Q140 78 75 142 Z"
        />
        <circle cx="215" cy="112" r="14" fill="#f4f8f5" stroke="#ccc" stroke-width="2" />
        <!-- Face -->
        <ellipse cx="140" cy="168" rx="78" ry="88" fill="url(#hostElfSkin)" />
        <!-- Ears -->
        <ellipse cx="62" cy="168" rx="22" ry="30" fill="url(#hostElfSkin)" transform="rotate(-18 62 168)" />
        <ellipse cx="218" cy="168" rx="22" ry="30" fill="url(#hostElfSkin)" transform="rotate(18 218 168)" />
        <!-- Brows (unimpressed) -->
        <path fill="none" stroke="#6b4a35" stroke-width="5" stroke-linecap="round" d="M88 128 Q108 118 128 128" />
        <path fill="none" stroke="#6b4a35" stroke-width="5" stroke-linecap="round" d="M152 128 Q172 118 192 128" />
        <!-- Eyes -->
        <g class="host-elf__eyes" data-host-eyes>
          <ellipse class="host-elf__eye" cx="108" cy="158" rx="11" ry="14" fill="#fff" />
          <ellipse class="host-elf__eye" cx="172" cy="158" rx="11" ry="14" fill="#fff" />
          <circle cx="110" cy="160" r="5.5" fill="#2d4a38" />
          <circle cx="174" cy="160" r="5.5" fill="#2d4a38" />
          <ellipse class="host-elf__lid host-elf__lid--left" cx="108" cy="158" rx="12" ry="14" fill="url(#hostElfSkin)" />
          <ellipse class="host-elf__lid host-elf__lid--right" cx="172" cy="158" rx="12" ry="14" fill="url(#hostElfSkin)" />
        </g>
        <!-- Nose -->
        <ellipse cx="140" cy="178" rx="8" ry="6" fill="#c98d65" />
        <!-- Mouth -->
        <g class="host-elf__mouth" data-host-mouth>
          <path
            class="host-elf__mouth-closed"
            fill="none"
            stroke="#8b4a42"
            stroke-width="4"
            stroke-linecap="round"
            d="M118 198 Q140 208 162 198"
          />
          <ellipse
            class="host-elf__mouth-open"
            cx="140"
            cy="202"
            rx="16"
            ry="10"
            fill="#5c2828"
          />
        </g>
        <!-- Collar -->
        <path fill="#1a6b4f" d="M78 238 Q140 268 202 238 L202 252 Q140 278 78 252 Z" />
        <path fill="#f4c14f" d="M95 246 L108 268 L122 246 M158 246 L172 268 L185 246" opacity="0.9" />
      </g>
    </svg>`}const P={elf:I};function Y(t){const e=P[t];return e?e():I()}function D({hostType:t="elf",title:e="Your host",caption:n="",stageHtml:r=void 0}={}){const u=r!==void 0?r:Y(t);return`
    <section class="host-panel panel" data-host-panel>
      <h2 class="panel__title host-panel__title">${T(e)}</h2>
      <div class="host-panel__stage" data-host-stage>
        ${u}
      </div>
      <p class="host-panel__caption" data-host-caption aria-live="polite">${T(n)}</p>
      <div class="host-panel__actions actions">
        <button type="button" class="btn btn--ghost" data-action="host-skip">Skip</button>
        <button type="button" class="btn btn--ghost" data-action="host-replay">Replay</button>
        <button
          type="button"
          class="btn btn--primary btn--big host-panel__continue"
          data-action="host-continue"
          hidden
          disabled
        >
          Continue
        </button>
      </div>
    </section>`}function W(t){return{panel:t.querySelector("[data-host-panel]"),caption:t.querySelector("[data-host-caption]"),continueBtn:t.querySelector("[data-action=host-continue]"),skipBtn:t.querySelector("[data-action=host-skip]"),replayBtn:t.querySelector("[data-action=host-replay]"),stage:t.querySelector("[data-host-stage]")}}function _(t,e){t&&(e?(t.hidden=!1,t.disabled=!1):(t.hidden=!0,t.disabled=!0))}function v(t,e){t&&(t.textContent=e)}let x=null;function Z(t){var f;const e=window.speechSynthesis;if(!e)return null;const n=e.getVoices();if(!n.length)return null;const r=(f=t==null?void 0:t.voiceNameIncludes)==null?void 0:f.trim(),u=(t==null?void 0:t.voiceLang)||"en";if(r){const s=n.find(l=>l.name.includes(r));if(s)return s}const a=n.find(s=>s.lang.startsWith(u)&&s.localService);return a||(n.find(s=>s.lang.startsWith(u))??n[0])}function K(t,e){const n=new SpeechSynthesisUtterance(t),r=(e==null?void 0:e.tts)??{};n.rate=r.rate??1,n.pitch=r.pitch??1,n.volume=r.volume??1;const u=Z(e);return u&&(n.voice=u),n}function j(t,e={}){const n=window.speechSynthesis,{night:r}=C(),u=e.settings??R(r);let a=0,f=!1,s=!1,l=!1,c=null;const d=i=>{var h;return(h=e.onSpeakingChange)==null?void 0:h.call(e,i)},g=()=>{var h,p,w;if(l||f||s)return;if(!n||!t.length){f=!0,d(!1),(h=e.onComplete)==null||h.call(e);return}if(a>=t.length){f=!0,d(!1),(p=e.onComplete)==null||p.call(e);return}const i=t[a];(w=e.onLineStart)==null||w.call(e,i,a),c=K(i,u),c.onstart=()=>d(!0),c.onend=()=>{var S;d(!1),(S=e.onLineEnd)==null||S.call(e,i,a),a+=1,c=null,g()},c.onerror=()=>{var S;d(!1),(S=e.onLineEnd)==null||S.call(e,i,a),a+=1,c=null,g()},n.speak(c)},y=()=>{if(n!=null&&n.getVoices().length){g();return}const i=()=>{n.removeEventListener("voiceschanged",i),!l&&!f&&!s&&a===0&&!c&&g()};n.addEventListener("voiceschanged",i)},m={start(){var i;if(!(t!=null&&t.length)){f=!0,(i=e.onComplete)==null||i.call(e);return}a=0,f=!1,s=!1,n==null||n.cancel(),y()},replay(){t!=null&&t.length&&(f=!1,s=!1,a=0,n==null||n.cancel(),c=null,y())},skip(){var i;s=!0,f=!0,n==null||n.cancel(),c=null,d(!1),(i=e.onComplete)==null||i.call(e)},stop(){l=!0,s=!0,f=!0,n==null||n.cancel(),c=null,d(!1)},isFinished:()=>f||s};return x=m,m}function z(){var t;x==null||x.stop(),x=null,(t=window.speechSynthesis)==null||t.cancel()}let o=null;function L(){var t;z(),(t=o==null?void 0:o.mouth)==null||t.destroy(),o=null}function J(t,e){var n,r;return((r=(n=t==null?void 0:t.games)==null?void 0:n.find(u=>u.id===e))==null?void 0:r.name)??"Game intro"}function b(){var g,y,m;const t=G(),{night:e}=C(),n=t.gameId??"trivia",r=q(),u=B(e)??"elf",a=O(e,n)??[],f=J(r,n),s=k(`
    ${F(f,D({hostType:u,title:"Your host"}),{backLabel:"Game menu",layoutClass:"layout--host"})}
  `),l=W(s),c=$(s);return o&&o.night===e&&o.gameId===n||(L(),o={night:e,gameId:n,root:null,mouth:null,speech:null,captionText:"",finished:!1,speaking:!1},o.speech=j(a,{onLineStart:i=>{var p;o.captionText=i;const h=(p=o.root)==null?void 0:p.querySelector("[data-host-caption]");v(h,i)},onSpeakingChange:i=>{var h;o.speaking=i,(h=o.mouth)==null||h.setTalking(i)},onComplete:()=>{var h,p;o.finished=!0,o.speaking=!1,(h=o.mouth)==null||h.setTalking(!1);const i=(p=o.root)==null?void 0:p.querySelector("[data-action=host-continue]");_(i,!0)}}),o.speech.start(),a.length||(o.finished=!0,_(l.continueBtn,!0))),o.root=s,o.mouth=c,o.captionText&&v(l.caption,o.captionText),o.finished&&_(l.continueBtn,!0),o.speaking&&c.setTalking(!0),(g=l.skipBtn)==null||g.addEventListener("click",()=>{var i;(i=o==null?void 0:o.speech)==null||i.skip(),o.finished=!0,o.speaking=!1,c.setTalking(!1),_(l.continueBtn,!0)}),(y=l.replayBtn)==null||y.addEventListener("click",()=>{var i;o&&(o.finished=!1,o.captionText="",v(l.caption,""),_(l.continueBtn,!1),(i=o.speech)==null||i.replay())}),(m=l.continueBtn)==null||m.addEventListener("click",()=>{const i=(o==null?void 0:o.gameId)??n;L(),E({name:"gameRules",gameId:i})}),V(s,()=>{L(),E({name:"menu"})}),s}export{b as render,L as teardownHostIntro};
