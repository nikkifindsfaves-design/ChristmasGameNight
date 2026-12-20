import{e as a,i as p}from"./index-J7k23MIi.js";function d(l,s){return s!=null&&s.length?`
        <div class="stub-payouts">
          <h3 class="stub-payouts__title">${a(l)}</h3>
          <ul class="stub-payouts__list">
            ${s.map(t=>`
            <li>
              <span class="stub-payouts__rounds">${a(t.label)}</span>
              <span class="stub-payouts__amount">${p(t.amount)}</span>
            </li>`).join("")}
          </ul>
        </div>`:""}function h(l,{extraHtml:s="",scoreHint:t="When teams earn Christmas Cash, add it with the ✏️ on the scoreboard.",primaryButton:n={label:"Back to games",action:"menu"},layout:u="stack"}={}){const i=`
        <ol class="stub-rules">
          ${l.map(b=>`<li>${a(b)}</li>`).join("")}
        </ol>`,e=u==="split"&&s?`<div class="stub-rules-layout">${i}${s}</div>`:`${i}${s}`,o=t&&String(t).trim()?`<p class="lede stub__score-hint">${a(t)}</p>`:"",c=n?`<button type="button" class="btn btn--primary btn--big" data-action="${a(n.action)}">${a(n.label)}</button>`:"";return`
      <div class="stub stub--rules${u==="split"&&s?" stub--rules-split":""}">
        ${e}
        ${o}
        ${c}
      </div>`}export{h as m,d as s};
