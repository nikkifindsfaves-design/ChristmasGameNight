import{g as v,t as m,al as y,am as p}from"./index-DCWvTulZ.js";let t=null;function h(){t==null||t.destroy(),t=null}function b(){return`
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
      </div>`}function n(e){const i=e.querySelector("[data-game-smith-elf]");i&&(i.hidden=!0)}function S(e){n(e),h()}function G(e,i,u={}){var c,d;const{onIntroDismissed:l}=u,s=e.querySelector("[data-game-smith-elf]"),a=e.querySelector("[data-game-smith-elf-mount]");if(!a||!s)return;const{night:f}=v();if(f!==1||!m(i)){n(e);return}if(!p(i)){if(t!=null&&t.root){s.hidden=!1,a.replaceChildren(t.root),(c=e.querySelector("[data-action=smith-elf-skip]"))==null||c.addEventListener("click",()=>{t==null||t.skipWelcome()});return}n(e);return}const o=m(i);if(!o){n(e);return}s.hidden=!1;const r=()=>{S(e),l==null||l()};t&&h(),t=y(a,{...o,className:"game-smith-elf__anim",hideUntilWalk:!0,onWelcomeComplete:r}),a.replaceChildren(t.root),t.ready.then(()=>{t.play().catch(()=>{r()})}),(d=e.querySelector("[data-action=smith-elf-skip]"))==null||d.addEventListener("click",()=>{t==null||t.skipWelcome()})}export{G as bindGameSmithElf,b as gameSmithElfOverlayHtml,h as teardownGameSmithElf};
