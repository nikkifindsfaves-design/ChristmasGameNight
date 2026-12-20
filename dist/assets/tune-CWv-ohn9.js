import{T as Tt,F as vt,G as St,I as wt,K as x,L as _t,M as Rt,N as tt,g as nt,O as ut,P as dt,Q as ot,e as N,i as G,a as W,s as j,S as Et,r as $,U as xt,b as R,V as rt,c as Q,W as Ct,X as pt,k as At,Y as $t,Z as kt,_ as Y,$ as Nt,a0 as Lt,f as Ft,a1 as qt,a2 as Gt,d as Bt}from"./index-J7k23MIi.js";import{teardownGameSmithElf as Dt,gameSmithElfOverlayHtml as Mt,bindGameSmithElf as Pt}from"./gameSmithElf-D2p5QhEB.js";import{teardownGameSnowmanHost as Ut,gameSnowmanHostOverlayHtml as Vt,bindGameSnowmanHost as It}from"./gameSnowmanHost-DCn-6UX1.js";import{P as Ht,f as mt,p as ht,t as u,n as Ot,a as K,r as z,s as Kt,b as zt,c as it,d as lt,e as I,g as Wt}from"./recordSession-BQ3f1dnG.js";import{t as jt,s as Qt}from"./teams-BjveY51J.js";const Xt={E3:"E3",F3:"F3",Fs3:"Gb3",G3:"G3",Gs3:"Ab3",A3:"A3",As3:"Bb3",Bb3:"Bb3",B3:"B3",C4:"C4",Cs4:"Db4",Db4:"Db4",D4:"D4",Ds4:"Eb4",Eb4:"Eb4",E4:"E4",Es4:"F4",F4:"F4",Fs4:"Gb4",G4:"G4",Gs4:"Ab4",A4:"A4",Bb4:"Bb4",B4:"B4",C5:"C5",Cs5:"Db5",Db5:"Db5",D5:"D5",Ds5:"Eb5",E5:"E5",F5:"F5",Fs5:"Gb5",G5:"G5"},O=new Map,H=new Map;function Yt(t){return`${"./".endsWith("/")?"./":".//"}piano/${t}.mp3`}function ft(t){return t?Xt[t]??null:null}async function Zt(t,a){if(O.has(a))return O.get(a);if(H.has(a))return H.get(a);const e=fetch(Yt(a)).then(n=>{if(!n.ok)throw new Error("missing");return n.arrayBuffer()}).then(n=>t.decodeAudioData(n)).then(n=>(O.set(a,n),n)).finally(()=>H.delete(a));H.set(a,e);try{return await e}catch{return H.delete(a),null}}async function bt(t,a){const e=new Set;for(const n of a){const r=ft(n.label);r&&e.add(r)}return await Promise.all([...e].map(n=>Zt(t,n))),e.size>0&&[...e].some(n=>O.has(n))}function Jt(t,a,e,n,r,h){const i=ft(a);if(!i)return!1;const o=O.get(i);if(!o)return!1;const d=h??t.destination,c=Ht[a]||e,m=e/c,y=t.createBufferSource();y.buffer=o,y.playbackRate.setValueAtTime(m,n);const s=t.createGain(),f=Math.min(r,o.duration/m);return s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(1,n+.008),s.gain.exponentialRampToValueAtTime(.35,n+f*.65),s.gain.exponentialRampToValueAtTime(1e-4,n+f),y.connect(s),s.connect(d),y.start(n),y.stop(n+f+.02),!0}function te(t,a,e,n,r){const h=r??t.destination,i=t.createGain();i.gain.setValueAtTime(.65,e);const o=t.createBiquadFilter();o.type="lowpass",o.Q.setValueAtTime(.85,e),o.frequency.setValueAtTime(Math.min(5200,a*12),e),o.frequency.exponentialRampToValueAtTime(Math.max(400,a*1.8),e+n*.92);const d=[{mult:1,type:"sine",gain:.45},{mult:2,type:"sine",gain:.22},{mult:3,type:"triangle",gain:.12},{mult:4.2,type:"sine",gain:.06}],c=t.createGain(),m=.004,y=Math.min(n*.55,.35);c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(1,e+m),c.gain.exponentialRampToValueAtTime(.55,e+m+y),c.gain.exponentialRampToValueAtTime(1e-4,e+n);for(const _ of d){const E=t.createOscillator(),k=t.createGain();E.type=_.type,E.frequency.setValueAtTime(a*_.mult,e),_.mult===1&&E.detune.setValueAtTime(-4,e),k.gain.setValueAtTime(_.gain,e),E.connect(k),k.connect(o),E.start(e),E.stop(e+n+.04)}const s=Math.min(.025,n*.15),f=Math.max(1,Math.floor(t.sampleRate*s)),v=t.createBuffer(1,f,t.sampleRate),T=v.getChannelData(0);for(let _=0;_<f;_++)T[_]=(Math.random()*2-1)*(1-_/f);const S=t.createBufferSource();S.buffer=v;const C=t.createGain();C.gain.setValueAtTime(1e-4,e),C.gain.exponentialRampToValueAtTime(.18,e+.002),C.gain.exponentialRampToValueAtTime(1e-4,e+s);const A=t.createBiquadFilter();A.type="highpass",A.frequency.setValueAtTime(1800,e),S.connect(A),A.connect(C),C.connect(o),S.start(e),S.stop(e+s+.01),o.connect(c),c.connect(i),i.connect(h)}function gt(t,a,e,n,r,h={}){const i=h.label||mt(a);i&&Jt(t,i,a,e,n,r)||te(t,a,e,n,r)}let B=null;const Z=new Map;let q=null;function X(){return Rt()}function at(t=X()){if(q&&q.context===t)return q;q=t.createGain(),q.gain.value=Tt;const a=typeof OfflineAudioContext<"u"&&t instanceof OfflineAudioContext?t.destination:vt();return q.connect(a),q}async function st(){await _t()}function yt(){if(B){try{B.stop()}catch{}B=null}}async function ee(t){const a=t;if(Z.has(a))return Z.get(a);const n=await(await fetch(t)).arrayBuffer(),h=await X().decodeAudioData(n);return Z.set(a,h),h}function ne(t,a,e){var n,r;return((n=t==null?void 0:t.noteStarts)==null?void 0:n.length)===a.length&&((r=t==null?void 0:t.noteEnds)==null?void 0:r.length)===a.length?{noteStarts:t.noteStarts,noteEnds:t.noteEnds}:tt(a)}async function ae(t,a,e,n={},r={}){yt(),await st();const h=await ee(t),i=ne(r,a,h.duration),{start:o,duration:d,bufferEnd:c}=St(i,e,n),m=Math.min(d,Math.max(.05,h.duration-o)),y=Math.max(m,c-o)*1e3+250,s=X(),f=s.createBufferSource();return f.buffer=h,f.connect(at(s)),B=f,new Promise(v=>{let T=!1;const S=()=>{T||(T=!0,B===f&&(B=null),v())};f.onended=S;try{f.start(0,o,m)}catch{S();return}window.setTimeout(S,y)})}function se(t,a,e){const n=Math.min(Math.max(1,a),t.length,x),r=e.onlyLatest?n-1:0,h=o=>((o==null?void 0:o.dur)??0)+((o==null?void 0:o.gap)??.07);let i=80;for(let o=r;o<n;o++)i+=h(t[o])*1e3;return i+120}async function oe(t,a,e={}){const n=X();await st(),yt(),await bt(n,t);const r=Math.min(Math.max(1,a),t.length,x),h=e.onlyLatest?r-1:0,i=r;let o=n.currentTime+.06;for(let d=h;d<i;d++){const{freq:c,dur:m,gap:y=.07,label:s}=t[d];if(!c||c<=0){o+=m+y;continue}gt(n,c,o,m,at(n),{label:s}),o+=m+y}await new Promise(d=>window.setTimeout(d,se(t,a,e)))}async function et(t,a,e,n={}){var o;const r=wt(e),h=(t==null?void 0:t.audioUrl)||(t==null?void 0:t.audioDataUrl);if(h&&((o=t==null?void 0:t.notes)!=null&&o.length))try{await ae(h,t.notes,r,n,t);return}catch{}const i=a!=null&&a.length?a:(t==null?void 0:t.notes)??[];await oe(i,r,n)}const re={1:150,2:125,3:100,4:75,5:50};function J(t){const a=Math.max(1,Math.min(x,Math.floor(t)));return a>=6?25:re[a]}function ie(t){const a=Ct(t),e=a.team1,n=a.team2;return e>n?{headline:"Team 1 wins!",detail:`Team 1 ${G(e)} · Team 2 ${G(n)} from this game`}:n>e?{headline:"Team 2 wins!",detail:`Team 1 ${G(e)} · Team 2 ${G(n)} from this game`}:{headline:"It's a tie!",detail:`Each team earned ${G(e)} from this game`}}function le(){var E,k,D,M,P,U,V;Dt(),Ut();const{night:t}=nt(),a=ut(t),e=dt(),n=ot(t),r=e.length===0,h=r||n.songIndex>=e.length,i=!r&&n.songIndex>=e.length,o=h?0:n.songIndex,d=r||h?null:e[o],c=n.notesRevealed,m=n.titleRevealed,y=c>0?J(c):"—",s=c>0?J(c):0,f=i?ie(t):null,v=r?`
      <section class="panel tune-play tune-play--setup">
        <h2 class="panel__title">Name That Tune — setup</h2>
        <p class="lede">No songs in the list yet. Add each song to <strong>src/data/tuneSongsKustanborter.js</strong> with a title, hint, and <code>notes: []</code> if you only use recorded clips.</p>
        <p class="muted">After songs are in the file, use <strong>Record piano clips</strong> to type pitches and tap the rhythm, same as Smith night.</p>
        <button type="button" class="btn btn--primary btn--big" data-action="tune-record-go">Record piano clips</button>
        <div class="tune-play__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-teams">Teams</button>
          <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
        </div>
      </section>`:i?`
      <section class="panel tune-play tune-play--done">
        <h2 class="panel__title">Name That Tune — complete!</h2>
        <p class="tune-winner__headline">${N(f.headline)}</p>
        <p class="lede tune-winner__detail">${N(f.detail)}</p>
        <button type="button" class="btn btn--primary btn--big" data-action="tune-menu">Game menu</button>
      </section>`:`
      <section class="panel tune-play tune-play--active">
        <div class="tune-play__meta">
          <span class="pill">Song ${o+1} of ${e.length}</span>
          <span class="pill pill--cash">Notes played: ${c}</span>
          <span class="pill pill--cash">Prize: ${c?G(y):"—"} each</span>
        </div>
        <div class="tune-hint">
          <span class="tune-hint__label">Hint</span>
          <p class="tune-hint__text">${N(d.hint)}</p>
        </div>
        ${m?`
        <div class="tune-title tune-title--revealed">
          <span class="tune-title__label">Song</span>
          <p class="tune-title__text">${N(d.title)}</p>
        </div>`:""}
        <div class="tune-play__controls panel tune-play__panel">
          <label class="field tune-field">
            <span class="field__label">Notes to play (1–${x})</span>
            <div class="tune-play__row">
              <input
                type="number"
                class="input tune-input"
                min="1"
                max="${x}"
                value="${c||1}"
                data-tune-count
              />
              <button type="button" class="btn btn--primary" data-action="tune-play">Play</button>
            </div>
          </label>
          <div class="tune-play__row tune-play__extras">
            <button type="button" class="btn btn--ghost" data-action="tune-replay" ${c<1?"disabled":""}>
              Replay notes
            </button>
          </div>
          <p class="muted tune-play__help">After a wrong guess, bump the note count with the arrows, tap <strong>Play</strong> (or <strong>Replay notes</strong>), then award the winner on the <strong>Christmas Cash</strong> panel.</p>
        </div>
        <div class="tune-skip tune-play__row">
          ${m?"":'<button type="button" class="btn btn--ghost tune-skip__btn" data-action="tune-reveal-title">Reveal song</button>'}
          <button type="button" class="btn btn--ghost tune-skip__btn" data-action="tune-skip">Skip song (no points)</button>
        </div>
        <p class="tune-record-link">
          <button type="button" class="link-btn" data-action="tune-record-go">Record piano clips</button>
        </p>
        <div class="tune-play__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-teams">Teams</button>
          <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
        </div>
      </section>`,T=W(`
    ${j("Name That Tune",v,{backLabel:"Game menu",layoutClass:"layout--tune",scoreboardOptions:{tuneTeamBoard:!0,tuneScoring:!r&&!i,tuneNotesRevealed:c,tunePrize:s}})}
  `),S=d,C=()=>{const g=T.querySelector("[data-tune-count]"),l=Number(g==null?void 0:g.value);return Number.isFinite(l)?Math.max(1,Math.min(x,Math.floor(l))):0},A=async(g,l)=>{st();const p=await pt(t,o);await et(p,S.notes,g,l)};(E=T.querySelector("[data-action=tune-play]"))==null||E.addEventListener("click",async()=>{if(!S)return;const g=T.querySelector("[data-action=tune-play]");if(g!=null&&g.disabled)return;const l=C();Et(t,l),g&&(g.disabled=!0);try{await A(l)}finally{g&&(g.disabled=!1),$()}}),(k=T.querySelector("[data-action=tune-reveal-title]"))==null||k.addEventListener("click",()=>{xt(t,!0),$()}),(D=T.querySelector("[data-action=tune-replay]"))==null||D.addEventListener("click",async()=>{!S||c<1||await A(c)}),(M=T.querySelector("[data-action=tune-record-go]"))==null||M.addEventListener("click",()=>{ht(o),R({name:"tune",step:"record"})});const _=g=>{if(!S)return;const l=ot(t).notesRevealed;if(l<1)return;const p=J(l);if(p<1)return;const b=g===1?a.team1:a.team2;if(b.length){for(const w of b)At(t,w,p);$t(t,g,p,b.length),rt(t),$()}};return T.querySelectorAll("[data-action=tune-win]").forEach(g=>{g.addEventListener("click",l=>{l.preventDefault(),!g.disabled&&_(Number(g.dataset.team))})}),(P=T.querySelector("[data-action=tune-skip]"))==null||P.addEventListener("click",()=>{rt(t),$()}),(U=T.querySelector("[data-action=tune-menu]"))==null||U.addEventListener("click",()=>{R({name:"menu"})}),(V=T.querySelector("[data-action=tune-teams]"))==null||V.addEventListener("click",()=>{R({name:"tune",step:"split"})}),Q(T,()=>R({name:"menu"})),T}function ce(t){const a=t.numberOfChannels,e=t.sampleRate,n=t.length,h=a*2,i=n*h,o=new ArrayBuffer(44+i),d=new DataView(o);function c(s,f){for(let v=0;v<f.length;v++)d.setUint8(s+v,f.charCodeAt(v))}c(0,"RIFF"),d.setUint32(4,36+i,!0),c(8,"WAVE"),c(12,"fmt "),d.setUint32(16,16,!0),d.setUint16(20,1,!0),d.setUint16(22,a,!0),d.setUint32(24,e,!0),d.setUint32(28,e*h,!0),d.setUint16(32,h,!0),d.setUint16(34,16,!0),c(36,"data"),d.setUint32(40,i,!0);const m=[];for(let s=0;s<a;s++)m.push(t.getChannelData(s));let y=44;for(let s=0;s<n;s++)for(let f=0;f<a;f++){const v=Math.max(-1,Math.min(1,m[f][s]));d.setInt16(y,v<0?v*32768:v*32767,!0),y+=2}return o}async function ct(t){let e=.12;for(const m of t)e+=m.dur+(m.gap??.07);const n=Math.ceil(44100*e),r=new OfflineAudioContext(2,n,44100);await bt(r,t);const h=at(r);let i=.08;for(const m of t)m.freq>0&&gt(r,m.freq,i,m.dur,h,{label:m.label}),i+=m.dur+(m.gap??.07);const o=await r.startRendering(),d=ce(o),c=new Blob([d],{type:"audio/wav"});return await new Promise((m,y)=>{const s=new FileReader;s.onload=()=>m(s.result),s.onerror=()=>y(s.error),s.readAsDataURL(c)})}function ue(){var T,S,C,A,_,E,k,D,M,P,U,V,g;Wt();const{night:t}=nt(),a=dt();if(!a.length){const p=W(`${j("Record clips",`
      <section class="panel tune-record">
        <h2 class="panel__title">Record song clips</h2>
        <p class="lede">Add songs first so each clip has a slot (title + hint). Edit <strong>src/data/tuneSongsKustanborter.js</strong> for Kustanborter night, or <strong>src/data/tuneSongsSmith.js</strong> for Smith night.</p>
        <p class="muted tune-record__example">Example entry:<br /><code>{ title: "My Song", hint: "A short clue", notes: [] }</code></p>
        <div class="tune-record__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-record-done">Back</button>
          <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
        </div>
      </section>`,{backLabel:"Game menu",layoutClass:"layout--tune"})}`);return(T=p.querySelector("[data-action=tune-record-done]"))==null||T.addEventListener("click",()=>{R({name:"tune",step:"play"})}),(S=p.querySelector("[data-action=tune-menu]"))==null||S.addEventListener("click",()=>{I(),R({name:"menu"})}),Q(p,()=>{I(),R({name:"menu"})}),p}const e=Math.min(Math.max(0,u.songIndex),Math.max(0,a.length-1)),n=a[e],r=kt(t,e),h=(C=r==null?void 0:r.notes)!=null&&C.length?Ot(r.notes):(A=n==null?void 0:n.notes)!=null&&A.length?n.notes.map(l=>mt(l.freq)).join(" "):"";u.noteTextSong!==e&&(u.noteText="",u.noteTextSong=e),!u.noteText.trim()&&h&&(u.noteText=h);const i=K(u.noteText);!i.error&&i.notes.length&&(u.draftNotes=i.notes.slice(0,x));const o=u.draftNotes.length,d=i.error,c=z(),m=u.listening?`Listening… <strong>${u.holds.length}</strong> / ${o} (hold space each note)`:c?u.pendingClip?"Preview ready — tap <strong>Save clip</strong> when it sounds right.":"Rhythm captured — <strong>Preview</strong> (optional), then <strong>Save clip</strong>.":d?`Fix notes: ${N(d)} (use names like E4, F#4, Bb3)`:o?`Type your notes, then <strong>Start tapping</strong>: hold space for each note (${o} total), release between notes.`:`Enter note names above (e.g. E4 G4 C5), up to ${x} notes.`,y=`
    <section class="panel tune-record">
      <h2 class="panel__title">Record song clips (temp)</h2>
      <p class="lede">Type the notes, hold space for how long each note lasts, release between notes, preview, then save.</p>
      <label class="field tune-field">
        <span class="field__label">Song</span>
        <select class="tune-pick__select" data-tune-record-song>
          ${a.map((l,p)=>`<option value="${p}" ${p===e?"selected":""}>${p+1}. ${N(l.title)}</option>`).join("")}
        </select>
      </label>
      <label class="field tune-field">
        <span class="field__label">Notes (e.g. E4 E4 G4 C4)</span>
        <textarea class="textarea tune-record__notes" rows="4" data-tune-note-text>${N(u.noteText)}</textarea>
      </label>
      <div class="tune-record__actions">
        <button
          type="button"
          class="btn btn--primary tune-record__tap-start"
          data-action="tune-tap-start"
          ${!u.draftNotes.length||u.listening||d?"disabled":""}
        >
          ${u.listening?"Recording rhythm…":"Start tapping (spacebar)"}
        </button>
      </div>
      <p class="tune-record__status${u.listening?" tune-record__status--live":""}" data-tune-tap-status>${m}</p>
      <div class="tune-record__actions">
        <button type="button" class="btn btn--secondary" data-action="tune-preview-draft" ${c?"":"disabled"}>
          Preview
        </button>
        <button type="button" class="btn btn--primary" data-action="tune-save-clip" ${c?"":"disabled"}>
          Save clip
        </button>
        <button type="button" class="btn btn--ghost" data-action="tune-preview-saved" ${Y(r)?"":"disabled"}>
          Preview saved clip
        </button>
        <button type="button" class="btn btn--ghost" data-action="tune-clip-clear" ${Y(r)?"":"disabled"}>
          Clear saved clip
        </button>
      </div>
      ${Y(r)?'<p class="pill pill--cash">Saved clip for this song ✓</p>':'<p class="muted">No clip saved yet for this song.</p>'}
      <div class="tune-record__footer">
        <button type="button" class="btn btn--ghost" data-action="tune-record-done">Back to game</button>
        <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
      </div>
    </section>`,s=W(`
    ${j("Record clips",y,{backLabel:"Game menu",layoutClass:"layout--tune"})}
  `),f=()=>{var w;const l=((w=s.querySelector("[data-tune-note-text]"))==null?void 0:w.value)??"";u.noteText=l;const{notes:p,error:b}=K(l);return b||(u.draftNotes=p.slice(0,x),null)},v=()=>{var F;const l=((F=s.querySelector("[data-tune-note-text]"))==null?void 0:F.value)??"",{notes:p,error:b}=K(l),w=s.querySelector("[data-action=tune-tap-start]");w&&(w.disabled=!p.length||!!b||u.listening);const L=s.querySelector("[data-tune-tap-status]");L&&!u.listening&&!z()&&(b?L.innerHTML=`Fix notes: ${N(b)} (use names like E4, F#4, Bb3)`:p.length&&(L.innerHTML=`${p.length} note(s) ready — <strong>Start tapping</strong>, then hold space for each note.`))};return(_=s.querySelector("[data-tune-note-text]"))==null||_.addEventListener("input",()=>{var w;if(u.listening)return;const l=((w=s.querySelector("[data-tune-note-text]"))==null?void 0:w.value)??"";u.noteText=l;const{notes:p,error:b}=K(l);!b&&p.length?(u.draftNotes=p.slice(0,x),u.holds=[],u.pendingClip=null):b&&(u.draftNotes=[]),v()}),(E=s.querySelector("[data-tune-record-song]"))==null||E.addEventListener("change",l=>{Kt(Number(l.target.value)),$()}),(k=s.querySelector("[data-action=tune-tap-start]"))==null||k.addEventListener("click",()=>{if(u.listening)return;const l=f();if(l){alert(l);return}if(!u.draftNotes.length){alert("Enter at least one note.");return}zt(),it(s),$()}),(D=s.querySelector("[data-action=tune-preview-draft]"))==null||D.addEventListener("click",async()=>{const l=f();if(l){alert(l);return}if(!z()){alert("Finish tapping the rhythm first.");return}const p=lt(u.draftNotes,u.holds),b=s.querySelector("[data-action=tune-preview-draft]");b&&(b.disabled=!0);try{const w=await ct(p),L=tt(p),F={notes:p,audioDataUrl:w,...L};u.pendingClip=F,await et(F,p,Math.min(x,p.length)),$()}catch{alert("Could not preview clip."),b&&(b.disabled=!1)}}),(M=s.querySelector("[data-action=tune-save-clip]"))==null||M.addEventListener("click",async()=>{const l=f();if(l){alert(l);return}if(!z()){alert("Finish the rhythm first (hold space for each note).");return}const p=s.querySelector("[data-action=tune-save-clip]");p&&(p.disabled=!0);let b=u.pendingClip;if(!(b!=null&&b.audioDataUrl)){const w=lt(u.draftNotes,u.holds);try{const L=await ct(w),F=tt(w);b={notes:w,audioDataUrl:L,...F},u.pendingClip=b}catch{alert("Could not bake the clip."),p&&(p.disabled=!1);return}}try{await Nt(t,e,b),u.pendingClip=null,$()}catch{alert("Could not save the clip. Try again."),p&&(p.disabled=!1)}}),(P=s.querySelector("[data-action=tune-preview-saved]"))==null||P.addEventListener("click",async()=>{const l=await pt(t,e);l!=null&&l.audioDataUrl&&await et(l,[],Math.min(x,l.notes.length))}),(U=s.querySelector("[data-action=tune-clip-clear]"))==null||U.addEventListener("click",async()=>{await Lt(t,e),$()}),(V=s.querySelector("[data-action=tune-record-done]"))==null||V.addEventListener("click",()=>{I(),R({name:"tune",step:"play"})}),(g=s.querySelector("[data-action=tune-menu]"))==null||g.addEventListener("click",()=>{I(),R({name:"menu"})}),Q(s,()=>{I(),R({name:"menu"})}),u.listening&&it(s),s}function de(){var o,d,c;const{night:t}=nt(),a=Ft(),e=(a==null?void 0:a.players)??[],n=ut(t),r=n.team1.length+n.team2.length>0,h=e.length<2?`
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Add at least two players on the game menu before splitting teams.</p>
        <p class="tune-record-link">
          <button type="button" class="link-btn" data-action="tune-record-setup">Record piano clips</button>
        </p>
      </section>`:`
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Randomly divide everyone into two teams as evenly as possible.</p>
        ${r?"":`<div class="tune-split__actions">
          <button type="button" class="btn btn--primary btn--big" data-action="tune-split">Random split</button>
        </div>
        <p class="muted tune-split__hint">Tap <strong>Random split</strong> to deal players into teams.</p>`}
        ${r?jt(n):""}
        ${r?`<div class="tune-split__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-split">Split again</button>
          <button type="button" class="btn btn--primary" data-action="tune-start">Start the game</button>
        </div>`:""}
        <p class="tune-record-link">
          <button type="button" class="link-btn" data-action="tune-record-setup">Record piano clips</button>
        </p>
      </section>`,i=W(`
    ${j("Name That Tune",`${h}${Mt()}${Vt()}`,{backLabel:"Game menu",layoutClass:"layout--tune",scoreboardOptions:r?{tuneTeamBoard:!0}:{}})}
  `);return(o=i.querySelector("[data-action=tune-split]"))==null||o.addEventListener("click",()=>{const m=Qt(e);qt(t,m.team1,m.team2),$()}),(d=i.querySelector("[data-action=tune-start]"))==null||d.addEventListener("click",()=>{Gt(t),R({name:"tune",step:"play"})}),(c=i.querySelector("[data-action=tune-record-setup]"))==null||c.addEventListener("click",()=>{ht(0),R({name:"tune",step:"record"})}),Q(i,()=>R({name:"menu"})),Pt(i,"tune"),It(i,"tune"),i}function ge(){const a=Bt().step??"split";return a==="record"?ue():a==="play"?le():de()}export{ge as render};
