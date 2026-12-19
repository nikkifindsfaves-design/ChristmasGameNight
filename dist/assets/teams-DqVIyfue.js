import{e as c}from"./index-NkRhr5ag.js";function o(l){const t=[...l];for(let e=t.length-1;e>0;e--){const a=Math.floor(Math.random()*(e+1));[t[e],t[a]]=[t[a],t[e]]}return t}function u(l){const t=o(l),e=Math.ceil(t.length/2);return{team1:t.slice(0,e),team2:t.slice(e)}}function m(l){const t=(e,a,s)=>`
    <article class="tune-team tune-team--${s}">
      <h3 class="tune-team__title">${e}</h3>
      <p class="tune-team__count">${a.length} player${a.length===1?"":"s"}</p>
      <ul class="tune-team__list">
        ${a.map(n=>`<li>${c(n)}</li>`).join("")}
      </ul>
    </article>`;return`
    <div class="tune-teams">
      ${t("Team 1",l.team1,"one")}
      ${t("Team 2",l.team2,"two")}
    </div>`}export{u as s,m as t};
