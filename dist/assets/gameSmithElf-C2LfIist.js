import{g as h,aa as r,ab as u,ac as f}from"./index-NkRhr5ag.js";let t=null;function c(){t==null||t.destroy(),t=null}function p(){return`
      <div
        class="game-smith-elf-overlay"
        data-game-smith-elf
        hidden
        aria-label="Smith Sleigh-Off host"
      >
        <div class="game-smith-elf-overlay__mount" data-game-smith-elf-mount></div>
        <div class="game-smith-elf-overlay__controls actions">
          <button type="button" class="btn btn--ghost" data-action="smith-elf-skip">Skip</button>
        </div>
      </div>`}function i(e){const a=e.querySelector("[data-game-smith-elf]");a&&(a.hidden=!0)}function v(e){i(e),c()}function S(e,a){var m;const l=e.querySelector("[data-game-smith-elf]"),n=e.querySelector("[data-game-smith-elf-mount]");if(!n||!l)return;const{night:d}=h();if(d!==1||!r(a)){i(e);return}if(!f(a)){i(e);return}const s=r(a);if(!s){i(e);return}l.hidden=!1;const o=()=>{v(e)};t&&c(),t=u(n,{...s,className:"game-smith-elf__anim",hideUntilWalk:!0,onWelcomeComplete:o}),n.replaceChildren(t.root),t.ready.then(()=>{t.play().catch(()=>{o()})}),(m=e.querySelector("[data-action=smith-elf-skip]"))==null||m.addEventListener("click",()=>{t==null||t.skipWelcome()})}export{S as bindGameSmithElf,p as gameSmithElfOverlayHtml,c as teardownGameSmithElf};
