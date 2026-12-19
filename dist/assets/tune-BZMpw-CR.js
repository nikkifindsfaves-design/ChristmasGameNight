import{T as ft,A as ht,B as gt,C as bt,D as yt,E as Tt,F as j,g as Y,G as it,I as rt,K as nt,e as F,i as q,a as X,s as J,L as vt,r as C,M as wt,b as $,N as at,c as Z,O as St,P as lt,k as _t,Q as Et,S as xt,U as z,V as Ct,W as Rt,f as At,X as $t,Y as Ft,d as Nt}from"./index-NkRhr5ag.js";import{teardownGameSmithElf as Lt,gameSmithElfOverlayHtml as kt,bindGameSmithElf as qt}from"./gameSmithElf-C2LfIist.js";import{P as Bt,f as ct,p as Gt,t as u,n as Pt,a as V,r as I,s as Dt,b as Mt,c as st,d as O,e as Ut}from"./recordSession-j5bjvg-A.js";import{t as Vt,s as It}from"./teams-DqVIyfue.js";const Ot={E3:"E3",F3:"F3",Fs3:"Gb3",G3:"G3",Gs3:"Ab3",A3:"A3",As3:"Bb3",Bb3:"Bb3",B3:"B3",C4:"C4",Cs4:"Db4",Db4:"Db4",D4:"D4",Ds4:"Eb4",Eb4:"Eb4",E4:"E4",Es4:"F4",F4:"F4",Fs4:"Gb4",G4:"G4",Gs4:"Ab4",A4:"A4",Bb4:"Bb4",B4:"B4",C5:"C5",D5:"D5",Ds5:"Eb5",E5:"E5",F5:"F5",Fs5:"Gb5",G5:"G5"},U=new Map,M=new Map;function Ht(t){return`${"./".endsWith("/")?"./":".//"}piano/${t}.mp3`}function ut(t){return t?Ot[t]??null:null}async function zt(t,a){if(U.has(a))return U.get(a);if(M.has(a))return M.get(a);const e=fetch(Ht(a)).then(n=>{if(!n.ok)throw new Error("missing");return n.arrayBuffer()}).then(n=>t.decodeAudioData(n)).then(n=>(U.set(a,n),n)).finally(()=>M.delete(a));M.set(a,e);try{return await e}catch{return M.delete(a),null}}async function dt(t,a){const e=new Set;for(const n of a){const i=ut(n.label);i&&e.add(i)}return await Promise.all([...e].map(n=>zt(t,n))),e.size>0&&[...e].some(n=>U.has(n))}function Wt(t,a,e,n,i,d){const l=ut(a);if(!l)return!1;const s=U.get(l);if(!s)return!1;const p=d??t.destination,h=Bt[a]||e,m=e/h,y=t.createBufferSource();y.buffer=s,y.playbackRate.setValueAtTime(m,n);const o=t.createGain(),c=Math.min(i,s.duration/m);return o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(1,n+.008),o.gain.exponentialRampToValueAtTime(.35,n+c*.65),o.gain.exponentialRampToValueAtTime(1e-4,n+c),y.connect(o),o.connect(p),y.start(n),y.stop(n+c+.02),!0}function Kt(t,a,e,n,i){const d=i??t.destination,l=t.createGain();l.gain.setValueAtTime(.65,e);const s=t.createBiquadFilter();s.type="lowpass",s.Q.setValueAtTime(.85,e),s.frequency.setValueAtTime(Math.min(5200,a*12),e),s.frequency.exponentialRampToValueAtTime(Math.max(400,a*1.8),e+n*.92);const p=[{mult:1,type:"sine",gain:.45},{mult:2,type:"sine",gain:.22},{mult:3,type:"triangle",gain:.12},{mult:4.2,type:"sine",gain:.06}],h=t.createGain(),m=.004,y=Math.min(n*.55,.35);h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(1,e+m),h.gain.exponentialRampToValueAtTime(.55,e+m+y),h.gain.exponentialRampToValueAtTime(1e-4,e+n);for(const w of p){const _=t.createOscillator(),A=t.createGain();_.type=w.type,_.frequency.setValueAtTime(a*w.mult,e),w.mult===1&&_.detune.setValueAtTime(-4,e),A.gain.setValueAtTime(w.gain,e),_.connect(A),A.connect(s),_.start(e),_.stop(e+n+.04)}const o=Math.min(.025,n*.15),c=Math.max(1,Math.floor(t.sampleRate*o)),T=t.createBuffer(1,c,t.sampleRate),R=T.getChannelData(0);for(let w=0;w<c;w++)R[w]=(Math.random()*2-1)*(1-w/c);const S=t.createBufferSource();S.buffer=T;const E=t.createGain();E.gain.setValueAtTime(1e-4,e),E.gain.exponentialRampToValueAtTime(.18,e+.002),E.gain.exponentialRampToValueAtTime(1e-4,e+o);const x=t.createBiquadFilter();x.type="highpass",x.frequency.setValueAtTime(1800,e),S.connect(x),x.connect(E),E.connect(s),S.start(e),S.stop(e+o+.01),s.connect(h),h.connect(l),l.connect(d)}function pt(t,a,e,n,i,d={}){const l=d.label||ct(a);l&&Wt(t,l,a,e,n,i)||Kt(t,a,e,n,i)}let B=null;const W=new Map;let k=null;function H(){return Tt()}function tt(t=H()){if(k&&k.context===t)return k;k=t.createGain(),k.gain.value=ft;const a=typeof OfflineAudioContext<"u"&&t instanceof OfflineAudioContext?t.destination:ht();return k.connect(a),k}async function et(){await yt()}function mt(){if(B){try{B.stop()}catch{}B=null}}async function jt(t){const a=t;if(W.has(a))return W.get(a);const n=await(await fetch(t)).arrayBuffer(),d=await H().decodeAudioData(n);return W.set(a,d),d}function Qt(t,a,e){var n,i;return((n=t==null?void 0:t.noteStarts)==null?void 0:n.length)===a.length&&((i=t==null?void 0:t.noteEnds)==null?void 0:i.length)===a.length?{noteStarts:t.noteStarts,noteEnds:t.noteEnds}:j(a)}async function Yt(t,a,e,n={},i={}){mt(),await et();const d=await jt(t),l=Qt(i,a,d.duration),{start:s,duration:p,bufferEnd:h}=gt(l,e,n),m=Math.min(p,Math.max(.05,d.duration-s)),y=Math.max(m,h-s)*1e3+250,o=H(),c=o.createBufferSource();return c.buffer=d,c.connect(tt(o)),B=c,new Promise(T=>{let R=!1;const S=()=>{R||(R=!0,B===c&&(B=null),T())};c.onended=S;try{c.start(0,s,m)}catch{S();return}window.setTimeout(S,y)})}function Xt(t,a,e){const n=Math.min(Math.max(1,a),t.length,10),i=e.onlyLatest?n-1:0,d=s=>((s==null?void 0:s.dur)??0)+((s==null?void 0:s.gap)??.07);let l=80;for(let s=i;s<n;s++)l+=d(t[s])*1e3;return l+120}async function Jt(t,a,e={}){const n=H();await et(),mt(),await dt(n,t);const i=Math.min(Math.max(1,a),t.length,10),d=e.onlyLatest?i-1:0,l=i;let s=n.currentTime+.06;for(let p=d;p<l;p++){const{freq:h,dur:m,gap:y=.07,label:o}=t[p];if(!h||h<=0){s+=m+y;continue}pt(n,h,s,m,tt(n),{label:o}),s+=m+y}await new Promise(p=>window.setTimeout(p,Xt(t,a,e)))}async function Q(t,a,e,n={}){var s;const i=bt(e),d=(t==null?void 0:t.audioUrl)||(t==null?void 0:t.audioDataUrl);if(d&&((s=t==null?void 0:t.notes)!=null&&s.length))try{await Yt(d,t.notes,i,n,t);return}catch{}const l=a!=null&&a.length?a:(t==null?void 0:t.notes)??[];await Jt(l,i,n)}const Zt={1:150,2:125,3:100,4:75,5:50};function K(t){const a=Math.max(1,Math.min(10,Math.floor(t)));return a>=6?25:Zt[a]}function te(t){const a=St(t),e=a.team1,n=a.team2;return e>n?{headline:"Team 1 wins!",detail:`Team 1 ${q(e)} · Team 2 ${q(n)} from this game`}:n>e?{headline:"Team 2 wins!",detail:`Team 1 ${q(e)} · Team 2 ${q(n)} from this game`}:{headline:"It's a tie!",detail:`Each team earned ${q(e)} from this game`}}function ee(){var x,w,_,A,G,P,D;Lt();const{night:t}=Y(),a=it(t),e=rt(),n=nt(t),i=e.length===0||n.songIndex>=e.length,d=i?0:n.songIndex,l=i?null:e[d],s=n.notesRevealed,p=n.titleRevealed,h=s>0?K(s):"—",m=s>0?K(s):0,y=i?te(t):null,o=i?`
      <section class="panel tune-play tune-play--done">
        <h2 class="panel__title">Name That Tune — complete!</h2>
        <p class="tune-winner__headline">${F(y.headline)}</p>
        <p class="lede tune-winner__detail">${F(y.detail)}</p>
        <button type="button" class="btn btn--primary btn--big" data-action="tune-menu">Game menu</button>
      </section>`:`
      <section class="panel tune-play tune-play--active">
        <div class="tune-play__meta">
          <span class="pill">Song ${d+1} of ${e.length}</span>
          <span class="pill pill--cash">Notes played: ${s}</span>
          <span class="pill pill--cash">Prize: ${s?q(h):"—"} each</span>
        </div>
        <div class="tune-hint">
          <span class="tune-hint__label">Hint</span>
          <p class="tune-hint__text">${F(l.hint)}</p>
        </div>
        ${p?`
        <div class="tune-title tune-title--revealed">
          <span class="tune-title__label">Song</span>
          <p class="tune-title__text">${F(l.title)}</p>
        </div>`:""}
        <div class="tune-play__controls panel tune-play__panel">
          <label class="field tune-field">
            <span class="field__label">Notes to play (1–10)</span>
            <div class="tune-play__row">
              <input
                type="number"
                class="input tune-input"
                min="1"
                max="10"
                value="${s||1}"
                data-tune-count
              />
              <button type="button" class="btn btn--primary" data-action="tune-play">Play</button>
            </div>
          </label>
          <div class="tune-play__row tune-play__extras">
            <button type="button" class="btn btn--ghost" data-action="tune-replay" ${s<1?"disabled":""}>
              Replay notes
            </button>
          </div>
          <p class="muted tune-play__help">After a wrong guess, bump the note count with the arrows, tap <strong>Play</strong> (or <strong>Replay notes</strong>), then award the winner on the <strong>Christmas Cash</strong> panel.</p>
        </div>
        <div class="tune-skip tune-play__row">
          ${p?"":'<button type="button" class="btn btn--ghost tune-skip__btn" data-action="tune-reveal-title">Reveal song</button>'}
          <button type="button" class="btn btn--ghost tune-skip__btn" data-action="tune-skip">Skip song (no points)</button>
        </div>
        <p class="tune-record-link">
          <button type="button" class="link-btn" data-action="tune-record-go">Record piano clips</button>
        </p>
        <div class="tune-play__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-teams">Teams</button>
          <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
        </div>
      </section>`,c=X(`
    ${J("Name That Tune",o,{backLabel:"Game menu",layoutClass:"layout--tune",scoreboardOptions:{tuneTeamBoard:!0,tuneScoring:!i,tuneNotesRevealed:s,tunePrize:m}})}
  `),T=l,R=()=>{const b=c.querySelector("[data-tune-count]"),r=Number(b==null?void 0:b.value);return Number.isFinite(r)?Math.max(1,Math.min(10,Math.floor(r))):0},S=async(b,r)=>{et();const f=await lt(t,d);await Q(f,T.notes,b,r)};(x=c.querySelector("[data-action=tune-play]"))==null||x.addEventListener("click",async()=>{if(!T)return;const b=c.querySelector("[data-action=tune-play]");if(b!=null&&b.disabled)return;const r=R();vt(t,r),b&&(b.disabled=!0);try{await S(r)}finally{b&&(b.disabled=!1),C()}}),(w=c.querySelector("[data-action=tune-reveal-title]"))==null||w.addEventListener("click",()=>{wt(t,!0),C()}),(_=c.querySelector("[data-action=tune-replay]"))==null||_.addEventListener("click",async()=>{!T||s<1||await S(s)}),(A=c.querySelector("[data-action=tune-record-go]"))==null||A.addEventListener("click",()=>{Gt(d),$({name:"tune",step:"record"})});const E=b=>{if(!T)return;const r=nt(t).notesRevealed;if(r<1)return;const f=K(r);if(f<1)return;const g=b===1?a.team1:a.team2;if(g.length){for(const v of g)_t(t,v,f);Et(t,b,f,g.length),at(t),C()}};return c.querySelectorAll("[data-action=tune-win]").forEach(b=>{b.addEventListener("click",r=>{r.preventDefault(),!b.disabled&&E(Number(b.dataset.team))})}),(G=c.querySelector("[data-action=tune-skip]"))==null||G.addEventListener("click",()=>{at(t),C()}),(P=c.querySelector("[data-action=tune-menu]"))==null||P.addEventListener("click",()=>{$({name:"menu"})}),(D=c.querySelector("[data-action=tune-teams]"))==null||D.addEventListener("click",()=>{$({name:"tune",step:"split"})}),Z(c,()=>$({name:"menu"})),c}function ne(t){const a=t.numberOfChannels,e=t.sampleRate,n=t.length,d=a*2,l=n*d,s=new ArrayBuffer(44+l),p=new DataView(s);function h(o,c){for(let T=0;T<c.length;T++)p.setUint8(o+T,c.charCodeAt(T))}h(0,"RIFF"),p.setUint32(4,36+l,!0),h(8,"WAVE"),h(12,"fmt "),p.setUint32(16,16,!0),p.setUint16(20,1,!0),p.setUint16(22,a,!0),p.setUint32(24,e,!0),p.setUint32(28,e*d,!0),p.setUint16(32,d,!0),p.setUint16(34,16,!0),h(36,"data"),p.setUint32(40,l,!0);const m=[];for(let o=0;o<a;o++)m.push(t.getChannelData(o));let y=44;for(let o=0;o<n;o++)for(let c=0;c<a;c++){const T=Math.max(-1,Math.min(1,m[c][o]));p.setInt16(y,T<0?T*32768:T*32767,!0),y+=2}return s}async function ot(t){let e=.12;for(const m of t)e+=m.dur+(m.gap??.07);const n=Math.ceil(44100*e),i=new OfflineAudioContext(2,n,44100);await dt(i,t);const d=tt(i);let l=.08;for(const m of t)m.freq>0&&pt(i,m.freq,l,m.dur,d,{label:m.label}),l+=m.dur+(m.gap??.07);const s=await i.startRendering(),p=ne(s),h=new Blob([p],{type:"audio/wav"});return await new Promise((m,y)=>{const o=new FileReader;o.onload=()=>m(o.result),o.onerror=()=>y(o.error),o.readAsDataURL(h)})}function ae(){var R,S,E,x,w,_,A,G,P,D,b;O();const{night:t}=Y(),a=rt(),e=Math.min(Math.max(0,u.songIndex),Math.max(0,a.length-1)),n=a[e],i=xt(t,e),d=(R=i==null?void 0:i.notes)!=null&&R.length?Pt(i.notes):(S=n==null?void 0:n.notes)!=null&&S.length?n.notes.map(r=>ct(r.freq)).join(" "):"";u.noteTextSong!==e&&(u.noteText="",u.noteTextSong=e),!u.noteText.trim()&&d&&(u.noteText=d);const l=V(u.noteText);!l.error&&l.notes.length&&(u.draftNotes=l.notes.slice(0,10));const s=u.draftNotes.length,p=l.error,h=I(),m=u.listening?`Listening… <strong>${u.holds.length}</strong> / ${s} (hold space each note)`:h?u.pendingClip?"Preview ready — tap <strong>Save clip</strong> when it sounds right.":"Rhythm captured — <strong>Preview</strong> (optional), then <strong>Save clip</strong>.":p?`Fix notes: ${F(p)} (use names like E4, F#4, Bb3)`:s?`Type your notes, then <strong>Start tapping</strong>: hold space for each note (${s} total), release between notes.`:"Enter note names above (e.g. E4 G4 C5), up to 10 notes.",y=`
    <section class="panel tune-record">
      <h2 class="panel__title">Record song clips (temp)</h2>
      <p class="lede">Type the notes, hold space for how long each note lasts, release between notes, preview, then save.</p>
      <label class="field tune-field">
        <span class="field__label">Song</span>
        <select class="tune-pick__select" data-tune-record-song>
          ${a.map((r,f)=>`<option value="${f}" ${f===e?"selected":""}>${f+1}. ${F(r.title)}</option>`).join("")}
        </select>
      </label>
      <label class="field tune-field">
        <span class="field__label">Notes (e.g. E4 E4 G4 C4)</span>
        <textarea class="textarea tune-record__notes" rows="4" data-tune-note-text>${F(u.noteText)}</textarea>
      </label>
      <div class="tune-record__actions">
        <button
          type="button"
          class="btn btn--primary tune-record__tap-start"
          data-action="tune-tap-start"
          ${!u.draftNotes.length||u.listening||p?"disabled":""}
        >
          ${u.listening?"Recording rhythm…":"Start tapping (spacebar)"}
        </button>
      </div>
      <p class="tune-record__status${u.listening?" tune-record__status--live":""}" data-tune-tap-status>${m}</p>
      <div class="tune-record__actions">
        <button type="button" class="btn btn--secondary" data-action="tune-preview-draft" ${h?"":"disabled"}>
          Preview
        </button>
        <button type="button" class="btn btn--primary" data-action="tune-save-clip" ${h?"":"disabled"}>
          Save clip
        </button>
        <button type="button" class="btn btn--ghost" data-action="tune-preview-saved" ${z(i)?"":"disabled"}>
          Preview saved clip
        </button>
        <button type="button" class="btn btn--ghost" data-action="tune-clip-clear" ${z(i)?"":"disabled"}>
          Clear saved clip
        </button>
      </div>
      ${z(i)?'<p class="pill pill--cash">Saved clip for this song ✓</p>':'<p class="muted">No clip saved yet for this song.</p>'}
      <div class="tune-record__footer">
        <button type="button" class="btn btn--ghost" data-action="tune-record-done">Back to game</button>
        <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
      </div>
    </section>`,o=X(`
    ${J("Record clips",y,{backLabel:"Game menu",layoutClass:"layout--tune"})}
  `),c=()=>{var v;const r=((v=o.querySelector("[data-tune-note-text]"))==null?void 0:v.value)??"";u.noteText=r;const{notes:f,error:g}=V(r);return g||(u.draftNotes=f.slice(0,10),null)},T=()=>{var L;const r=((L=o.querySelector("[data-tune-note-text]"))==null?void 0:L.value)??"",{notes:f,error:g}=V(r),v=o.querySelector("[data-action=tune-tap-start]");v&&(v.disabled=!f.length||!!g||u.listening);const N=o.querySelector("[data-tune-tap-status]");N&&!u.listening&&!I()&&(g?N.innerHTML=`Fix notes: ${F(g)} (use names like E4, F#4, Bb3)`:f.length&&(N.innerHTML=`${f.length} note(s) ready — <strong>Start tapping</strong>, then hold space for each note.`))};return(E=o.querySelector("[data-tune-note-text]"))==null||E.addEventListener("input",()=>{var v;if(u.listening)return;const r=((v=o.querySelector("[data-tune-note-text]"))==null?void 0:v.value)??"";u.noteText=r;const{notes:f,error:g}=V(r);!g&&f.length?(u.draftNotes=f.slice(0,10),u.holds=[],u.pendingClip=null):g&&(u.draftNotes=[]),T()}),(x=o.querySelector("[data-tune-record-song]"))==null||x.addEventListener("change",r=>{Dt(Number(r.target.value)),C()}),(w=o.querySelector("[data-action=tune-tap-start]"))==null||w.addEventListener("click",()=>{if(u.listening)return;const r=c();if(r){alert(r);return}if(!u.draftNotes.length){alert("Enter at least one note.");return}Mt(),C()}),(_=o.querySelector("[data-action=tune-preview-draft]"))==null||_.addEventListener("click",async()=>{const r=c();if(r){alert(r);return}if(!I()){alert("Finish tapping the rhythm first.");return}const f=st(u.draftNotes,u.holds),g=o.querySelector("[data-action=tune-preview-draft]");g&&(g.disabled=!0);try{const v=await ot(f),N=j(f),L={notes:f,audioDataUrl:v,...N};u.pendingClip=L,await Q(L,f,Math.min(10,f.length)),C()}catch{alert("Could not preview clip."),g&&(g.disabled=!1)}}),(A=o.querySelector("[data-action=tune-save-clip]"))==null||A.addEventListener("click",async()=>{const r=c();if(r){alert(r);return}if(!I()){alert("Finish the rhythm first (hold space for each note).");return}const f=o.querySelector("[data-action=tune-save-clip]");f&&(f.disabled=!0);let g=u.pendingClip;if(!(g!=null&&g.audioDataUrl)){const v=st(u.draftNotes,u.holds);try{const N=await ot(v),L=j(v);g={notes:v,audioDataUrl:N,...L},u.pendingClip=g}catch{alert("Could not bake the clip."),f&&(f.disabled=!1);return}}try{await Ct(t,e,g),u.pendingClip=null,C()}catch{alert("Could not save the clip. Try again."),f&&(f.disabled=!1)}}),(G=o.querySelector("[data-action=tune-preview-saved]"))==null||G.addEventListener("click",async()=>{const r=await lt(t,e);r!=null&&r.audioDataUrl&&await Q(r,[],Math.min(10,r.notes.length))}),(P=o.querySelector("[data-action=tune-clip-clear]"))==null||P.addEventListener("click",async()=>{await Rt(t,e),C()}),(D=o.querySelector("[data-action=tune-record-done]"))==null||D.addEventListener("click",()=>{O(),$({name:"tune",step:"play"})}),(b=o.querySelector("[data-action=tune-menu]"))==null||b.addEventListener("click",()=>{O(),$({name:"menu"})}),Z(o,()=>{O(),$({name:"menu"})}),u.listening&&Ut(o),o}function se(){var s,p;const{night:t}=Y(),a=At(),e=(a==null?void 0:a.players)??[],n=it(t),i=n.team1.length+n.team2.length>0,d=e.length<2?`
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Add at least two players on the game menu before splitting teams.</p>
      </section>`:`
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Randomly divide everyone into two teams as evenly as possible.</p>
        ${i?"":`<div class="tune-split__actions">
          <button type="button" class="btn btn--primary btn--big" data-action="tune-split">Random split</button>
        </div>
        <p class="muted tune-split__hint">Tap <strong>Random split</strong> to deal players into teams.</p>`}
        ${i?Vt(n):""}
        ${i?`<div class="tune-split__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-split">Split again</button>
          <button type="button" class="btn btn--primary" data-action="tune-start">Start the game</button>
        </div>`:""}
      </section>`,l=X(`
    ${J("Name That Tune",`${d}${kt()}`,{backLabel:"Game menu",layoutClass:"layout--tune",scoreboardOptions:i?{tuneTeamBoard:!0}:{}})}
  `);return(s=l.querySelector("[data-action=tune-split]"))==null||s.addEventListener("click",()=>{const h=It(e);$t(t,h.team1,h.team2),C()}),(p=l.querySelector("[data-action=tune-start]"))==null||p.addEventListener("click",()=>{Ft(t),$({name:"tune",step:"play"})}),Z(l,()=>$({name:"menu"})),qt(l,"tune"),l}function ce(){const a=Nt().step??"split";return a==="record"?ae():a==="play"?ee():se()}export{ce as render};
