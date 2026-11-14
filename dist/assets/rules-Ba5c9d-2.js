import{c as a,f as n}from"./index-CIh_2T2_.js";function i(u,s){return s!=null&&s.length?`
        <div class="stub-payouts">
          <h3 class="stub-payouts__title">${a(u)}</h3>
          <ul class="stub-payouts__list">
            ${s.map(t=>`
            <li>
              <span class="stub-payouts__rounds">${a(t.label)}</span>
              <span class="stub-payouts__amount">${n(t.amount)}</span>
            </li>`).join("")}
          </ul>
        </div>`:""}function o(u,{extraHtml:s="",scoreHint:t="When teams earn Christmas Cash, add it with the ✏️ on the scoreboard."}={}){return`
      <div class="stub stub--rules">
        <ol class="stub-rules">
          ${u.map(l=>`<li>${a(l)}</li>`).join("")}
        </ol>
        ${s}
        <p class="lede stub__score-hint">${a(t)}</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </div>`}export{o as m,i as s};
