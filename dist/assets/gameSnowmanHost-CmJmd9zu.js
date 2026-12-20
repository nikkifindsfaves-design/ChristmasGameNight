import{g as y,v as u,al as f,an as p}from"./index-DCWvTulZ.js";let t=null;function m(){t==null||t.destroy(),t=null}function b(){return`
      <div
        class="game-snowman-host-overlay"
        data-game-snowman-host
        hidden
        aria-label="Kringle Klash snowman host"
      >
        <div class="game-snowman-host-overlay__mount" data-game-snowman-host-mount></div>
        <div class="game-snowman-host-overlay__controls actions">
          <button type="button" class="btn btn--ghost" data-action="menu-host-skip">Skip</button>
        </div>
      </div>`}function s(n){const e=n.querySelector("[data-game-snowman-host]");e&&(e.hidden=!0)}function k(n){s(n),m()}function G(n,e,h={}){var c,d;const{onIntroDismissed:i}=h,a=n.querySelector("[data-game-snowman-host]"),o=n.querySelector("[data-game-snowman-host-mount]");if(!o||!a)return;const{night:v}=y();if(v!==2||!u(e)){s(n);return}if(!p(e)){if(t!=null&&t.root){a.hidden=!1,o.replaceChildren(t.root),(c=a.querySelector("[data-action=menu-host-skip]"))==null||c.addEventListener("click",()=>{t==null||t.skipWelcome()});return}s(n);return}const l=u(e);if(!l){s(n);return}a.hidden=!1;const r=()=>{k(n),i==null||i()};t&&m(),t=f(o,{...l,className:"game-snowman-host__anim",hideUntilWalk:!0,onWelcomeComplete:r}),o.replaceChildren(t.root),t.ready.then(()=>{t.play().catch(()=>{r()})}),(d=a.querySelector("[data-action=menu-host-skip]"))==null||d.addEventListener("click",()=>{t==null||t.skipWelcome()})}export{G as bindGameSnowmanHost,b as gameSnowmanHostOverlayHtml,m as teardownGameSnowmanHost};
