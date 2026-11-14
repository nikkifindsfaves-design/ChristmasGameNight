import{z as mt,A as ft,B as j,g as Y,C as ot,D as rt,E as et,c as k,f as B,e as J,s as X,F as ht,r as $,k as F,G as nt,o as Z,H as yt,I as it,d as gt,K as bt,L as Tt,M as O,N as vt,O as wt,a as St,P as _t,Q as xt,S as Ct}from"./index-CIh_2T2_.js";import{P as Et,f as lt,p as Rt,t as l,n as At,a as V,r as U,s as $t,b as Ft,c as at,d as I,e as Lt}from"./recordSession-D9_AtfIT.js";import{t as Nt,s as qt}from"./teams-Bwo8-DSO.js";const kt={E3:"E3",F3:"F3",Fs3:"Gb3",G3:"G3",Gs3:"Ab3",A3:"A3",As3:"Bb3",Bb3:"Bb3",B3:"B3",C4:"C4",Cs4:"Db4",Db4:"Db4",D4:"D4",Ds4:"Eb4",Eb4:"Eb4",E4:"E4",Es4:"F4",F4:"F4",Fs4:"Gb4",G4:"G4",Gs4:"Ab4",A4:"A4",Bb4:"Bb4",B4:"B4",C5:"C5",D5:"D5",Ds5:"Eb5",E5:"E5",F5:"F5",Fs5:"Gb5",G5:"G5"},M=new Map,G=new Map;function Bt(t){return`${"./".endsWith("/")?"./":".//"}piano/${t}.mp3`}function ct(t){return t?kt[t]??null:null}async function Pt(t,a){if(M.has(a))return M.get(a);if(G.has(a))return G.get(a);const e=fetch(Bt(a)).then(n=>{if(!n.ok)throw new Error("missing");return n.arrayBuffer()}).then(n=>t.decodeAudioData(n)).then(n=>(M.set(a,n),n)).finally(()=>G.delete(a));G.set(a,e);try{return await e}catch{return G.delete(a),null}}async function ut(t,a){const e=new Set;for(const n of a){const r=ct(n.label);r&&e.add(r)}return await Promise.all([...e].map(n=>Pt(t,n))),e.size>0&&[...e].some(n=>M.has(n))}function Dt(t,a,e,n,r,u){const c=ct(a);if(!c)return!1;const s=M.get(c);if(!s)return!1;const d=u??t.destination,i=Et[a]||e,g=e/i,h=t.createBufferSource();h.buffer=s,h.playbackRate.setValueAtTime(g,n);const o=t.createGain(),m=Math.min(r,s.duration/g);return o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.85,n+.008),o.gain.exponentialRampToValueAtTime(.25,n+m*.65),o.gain.exponentialRampToValueAtTime(1e-4,n+m),h.connect(o),o.connect(d),h.start(n),h.stop(n+m+.02),!0}function Gt(t,a,e,n,r){const u=r??t.destination,c=t.createGain();c.gain.setValueAtTime(.42,e);const s=t.createBiquadFilter();s.type="lowpass",s.Q.setValueAtTime(.85,e),s.frequency.setValueAtTime(Math.min(5200,a*12),e),s.frequency.exponentialRampToValueAtTime(Math.max(400,a*1.8),e+n*.92);const d=[{mult:1,type:"sine",gain:.45},{mult:2,type:"sine",gain:.22},{mult:3,type:"triangle",gain:.12},{mult:4.2,type:"sine",gain:.06}],i=t.createGain(),g=.004,h=Math.min(n*.55,.35);i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(1,e+g),i.gain.exponentialRampToValueAtTime(.55,e+g+h),i.gain.exponentialRampToValueAtTime(1e-4,e+n);for(const v of d){const x=t.createOscillator(),A=t.createGain();x.type=v.type,x.frequency.setValueAtTime(a*v.mult,e),v.mult===1&&x.detune.setValueAtTime(-4,e),A.gain.setValueAtTime(v.gain,e),x.connect(A),A.connect(s),x.start(e),x.stop(e+n+.04)}const o=Math.min(.025,n*.15),m=Math.max(1,Math.floor(t.sampleRate*o)),T=t.createBuffer(1,m,t.sampleRate),E=T.getChannelData(0);for(let v=0;v<m;v++)E[v]=(Math.random()*2-1)*(1-v/m);const _=t.createBufferSource();_.buffer=T;const C=t.createGain();C.gain.setValueAtTime(1e-4,e),C.gain.exponentialRampToValueAtTime(.18,e+.002),C.gain.exponentialRampToValueAtTime(1e-4,e+o);const R=t.createBiquadFilter();R.type="highpass",R.frequency.setValueAtTime(1800,e),_.connect(R),R.connect(C),C.connect(s),_.start(e),_.stop(e+o+.01),s.connect(i),i.connect(c),c.connect(u)}function dt(t,a,e,n,r,u={}){const c=u.label||lt(a);c&&Dt(t,c,a,e,n,r)||Gt(t,a,e,n,r)}let z=null,P=null;const W=new Map;function H(){return z||(z=new(window.AudioContext||window.webkitAudioContext)),z}async function tt(){const t=H();t.state==="suspended"&&await t.resume()}function pt(){if(P){try{P.stop()}catch{}P=null}}async function Mt(t){const a=t;if(W.has(a))return W.get(a);const n=await(await fetch(t)).arrayBuffer(),u=await H().decodeAudioData(n);return W.set(a,u),u}function Vt(t,a,e){var n,r;return((n=t==null?void 0:t.noteStarts)==null?void 0:n.length)===a.length&&((r=t==null?void 0:t.noteEnds)==null?void 0:r.length)===a.length?{noteStarts:t.noteStarts,noteEnds:t.noteEnds}:j(a)}async function Ut(t,a,e,n={},r={}){pt(),await tt();const u=await Mt(t),c=Vt(r,a,u.duration),{start:s,duration:d,bufferEnd:i}=mt(c,e,n),g=Math.min(d,Math.max(.05,u.duration-s)),h=Math.max(g,i-s)*1e3+250,o=H(),m=o.createBufferSource();return m.buffer=u,m.connect(o.destination),P=m,new Promise(T=>{let E=!1;const _=()=>{E||(E=!0,P===m&&(P=null),T())};m.onended=_;try{m.start(0,s,g)}catch{_();return}window.setTimeout(_,h)})}function It(t,a,e){const n=Math.min(Math.max(1,a),t.length,10),r=e.onlyLatest?n-1:0,u=s=>((s==null?void 0:s.dur)??0)+((s==null?void 0:s.gap)??.07);let c=80;for(let s=r;s<n;s++)c+=u(t[s])*1e3;return c+120}async function Ht(t,a,e={}){const n=H();await tt(),pt(),await ut(n,t);const r=Math.min(Math.max(1,a),t.length,10),u=e.onlyLatest?r-1:0,c=r;let s=n.currentTime+.06;for(let d=u;d<c;d++){const{freq:i,dur:g,gap:h=.07,label:o}=t[d];if(!i||i<=0){s+=g+h;continue}dt(n,i,s,g,void 0,{label:o}),s+=g+h}await new Promise(d=>window.setTimeout(d,It(t,a,e)))}async function Q(t,a,e,n={}){var s;const r=ft(e),u=(t==null?void 0:t.audioUrl)||(t==null?void 0:t.audioDataUrl);if(u&&((s=t==null?void 0:t.notes)!=null&&s.length))try{await Ut(u,t.notes,r,n,t);return}catch{}const c=a!=null&&a.length?a:(t==null?void 0:t.notes)??[];await Ht(c,r,n)}const Ot={1:150,2:125,3:100,4:75,5:50};function K(t){const a=Math.max(1,Math.min(10,Math.floor(t)));return a>=6?25:Ot[a]}function zt(t){const a=yt(t),e=a.team1,n=a.team2;return e>n?{headline:"Team 1 wins!",detail:`Team 1 ${B(e)} · Team 2 ${B(n)} from this game`}:n>e?{headline:"Team 2 wins!",detail:`Team 1 ${B(e)} · Team 2 ${B(n)} from this game`}:{headline:"It's a tie!",detail:`Each team earned ${B(e)} from this game`}}function Wt(){var C,R,v,x,A,D;const{night:t}=Y(),a=ot(t),e=rt(),n=et(t),r=e.length===0||n.songIndex>=e.length,u=r?0:n.songIndex,c=r?null:e[u],s=n.notesRevealed,d=s>0?K(s):"—",i=s>0?K(s):0,g=r?zt(t):null,h=r?`
      <section class="panel tune-play tune-play--done">
        <h2 class="panel__title">Name That Tune — complete!</h2>
        <p class="tune-winner__headline">${k(g.headline)}</p>
        <p class="lede tune-winner__detail">${k(g.detail)}</p>
        <button type="button" class="btn btn--primary btn--big" data-action="tune-menu">Game menu</button>
      </section>`:`
      <section class="panel tune-play tune-play--active">
        <div class="tune-play__meta">
          <span class="pill">Song ${u+1} of ${e.length}</span>
          <span class="pill pill--cash">Notes played: ${s}</span>
          <span class="pill pill--cash">Prize: ${s?B(d):"—"} each</span>
        </div>
        <div class="tune-hint">
          <span class="tune-hint__label">Hint</span>
          <p class="tune-hint__text">${k(c.hint)}</p>
        </div>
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
        <div class="tune-skip">
          <button type="button" class="btn btn--ghost" data-action="tune-skip">Skip song (no points)</button>
        </div>
        <p class="tune-record-link">
          <button type="button" class="link-btn" data-action="tune-record-go">Record piano clips</button>
        </p>
        <div class="tune-play__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-teams">Teams</button>
          <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
        </div>
      </section>`,o=J(`
    ${X("Name That Tune",h,{backLabel:"Game menu",layoutClass:"layout--tune",scoreboardOptions:{tuneTeamBoard:!0,tuneScoring:!r,tuneNotesRevealed:s,tunePrize:i}})}
  `),m=c,T=()=>{const y=o.querySelector("[data-tune-count]"),w=Number(y==null?void 0:y.value);return Number.isFinite(w)?Math.max(1,Math.min(10,Math.floor(w))):0},E=async(y,w)=>{tt();const L=await it(t,u);await Q(L,m.notes,y,w)};(C=o.querySelector("[data-action=tune-play]"))==null||C.addEventListener("click",async()=>{if(!m)return;const y=o.querySelector("[data-action=tune-play]");if(y!=null&&y.disabled)return;const w=T();ht(t,w),y&&(y.disabled=!0);try{await E(w)}finally{y&&(y.disabled=!1),$()}}),(R=o.querySelector("[data-action=tune-replay]"))==null||R.addEventListener("click",async()=>{!m||s<1||await E(s)}),(v=o.querySelector("[data-action=tune-record-go]"))==null||v.addEventListener("click",()=>{Rt(u),F({name:"tune",step:"record"})});const _=y=>{if(!m)return;const w=et(t).notesRevealed;if(w<1)return;const L=K(w);if(L<1)return;const p=y===1?a.team1:a.team2;if(p.length){for(const f of p)gt(t,f,L);bt(t,y,L,p.length),nt(t),$()}};return o.querySelectorAll("[data-action=tune-win]").forEach(y=>{y.addEventListener("click",w=>{w.preventDefault(),!y.disabled&&_(Number(y.dataset.team))})}),(x=o.querySelector("[data-action=tune-skip]"))==null||x.addEventListener("click",()=>{nt(t),$()}),(A=o.querySelector("[data-action=tune-menu]"))==null||A.addEventListener("click",()=>{F({name:"menu"})}),(D=o.querySelector("[data-action=tune-teams]"))==null||D.addEventListener("click",()=>{F({name:"tune",step:"split"})}),Z(o,()=>F({name:"menu"})),o}function Kt(t){const a=t.numberOfChannels,e=t.sampleRate,n=t.length,u=a*2,c=n*u,s=new ArrayBuffer(44+c),d=new DataView(s);function i(o,m){for(let T=0;T<m.length;T++)d.setUint8(o+T,m.charCodeAt(T))}i(0,"RIFF"),d.setUint32(4,36+c,!0),i(8,"WAVE"),i(12,"fmt "),d.setUint32(16,16,!0),d.setUint16(20,1,!0),d.setUint16(22,a,!0),d.setUint32(24,e,!0),d.setUint32(28,e*u,!0),d.setUint16(32,u,!0),d.setUint16(34,16,!0),i(36,"data"),d.setUint32(40,c,!0);const g=[];for(let o=0;o<a;o++)g.push(t.getChannelData(o));let h=44;for(let o=0;o<n;o++)for(let m=0;m<a;m++){const T=Math.max(-1,Math.min(1,g[m][o]));d.setInt16(h,T<0?T*32768:T*32767,!0),h+=2}return s}async function st(t){let e=.12;for(const i of t)e+=i.dur+(i.gap??.07);const n=Math.ceil(44100*e),r=new OfflineAudioContext(2,n,44100);await ut(r,t);let u=.08;for(const i of t)i.freq>0&&dt(r,i.freq,u,i.dur,r.destination,{label:i.label}),u+=i.dur+(i.gap??.07);const c=await r.startRendering(),s=Kt(c),d=new Blob([s],{type:"audio/wav"});return await new Promise((i,g)=>{const h=new FileReader;h.onload=()=>i(h.result),h.onerror=()=>g(h.error),h.readAsDataURL(d)})}function jt(){var E,_,C,R,v,x,A,D,y,w,L;I();const{night:t}=Y(),a=rt(),e=Math.min(Math.max(0,l.songIndex),Math.max(0,a.length-1)),n=a[e],r=Tt(t,e),u=(E=r==null?void 0:r.notes)!=null&&E.length?At(r.notes):(_=n==null?void 0:n.notes)!=null&&_.length?n.notes.map(p=>lt(p.freq)).join(" "):"";l.noteTextSong!==e&&(l.noteText="",l.noteTextSong=e),!l.noteText.trim()&&u&&(l.noteText=u);const c=V(l.noteText);!c.error&&c.notes.length&&(l.draftNotes=c.notes.slice(0,10));const s=l.draftNotes.length,d=c.error,i=U(),g=l.listening?`Listening… <strong>${l.holds.length}</strong> / ${s} (hold space each note)`:i?l.pendingClip?"Preview ready — tap <strong>Save clip</strong> when it sounds right.":"Rhythm captured — <strong>Preview</strong> (optional), then <strong>Save clip</strong>.":d?`Fix notes: ${k(d)} (use names like E4, F#4, Bb3)`:s?`Type your notes, then <strong>Start tapping</strong>: hold space for each note (${s} total), release between notes.`:"Enter note names above (e.g. E4 G4 C5), up to 10 notes.",h=`
    <section class="panel tune-record">
      <h2 class="panel__title">Record song clips (temp)</h2>
      <p class="lede">Type the notes, hold space for how long each note lasts, release between notes, preview, then save.</p>
      <label class="field tune-field">
        <span class="field__label">Song</span>
        <select class="tune-pick__select" data-tune-record-song>
          ${a.map((p,f)=>`<option value="${f}" ${f===e?"selected":""}>${f+1}. ${k(p.title)}</option>`).join("")}
        </select>
      </label>
      <label class="field tune-field">
        <span class="field__label">Notes (e.g. E4 E4 G4 C4)</span>
        <textarea class="textarea tune-record__notes" rows="4" data-tune-note-text>${k(l.noteText)}</textarea>
      </label>
      <div class="tune-record__actions">
        <button
          type="button"
          class="btn btn--primary tune-record__tap-start"
          data-action="tune-tap-start"
          ${!l.draftNotes.length||l.listening||d?"disabled":""}
        >
          ${l.listening?"Recording rhythm…":"Start tapping (spacebar)"}
        </button>
      </div>
      <p class="tune-record__status${l.listening?" tune-record__status--live":""}" data-tune-tap-status>${g}</p>
      <div class="tune-record__actions">
        <button type="button" class="btn btn--secondary" data-action="tune-preview-draft" ${i?"":"disabled"}>
          Preview
        </button>
        <button type="button" class="btn btn--primary" data-action="tune-save-clip" ${i?"":"disabled"}>
          Save clip
        </button>
        <button type="button" class="btn btn--ghost" data-action="tune-preview-saved" ${O(r)?"":"disabled"}>
          Preview saved clip
        </button>
        <button type="button" class="btn btn--ghost" data-action="tune-clip-clear" ${O(r)?"":"disabled"}>
          Clear saved clip
        </button>
      </div>
      ${O(r)?'<p class="pill pill--cash">Saved clip for this song ✓</p>':'<p class="muted">No clip saved yet for this song.</p>'}
      <div class="tune-record__footer">
        <button type="button" class="btn btn--ghost" data-action="tune-record-done">Back to game</button>
        <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
      </div>
    </section>`,o=J(`
    ${X("Record clips",h,{backLabel:"Game menu",layoutClass:"layout--tune"})}
  `),m=()=>{var S;const p=((S=o.querySelector("[data-tune-note-text]"))==null?void 0:S.value)??"";l.noteText=p;const{notes:f,error:b}=V(p);return b||(l.draftNotes=f.slice(0,10),null)},T=()=>{var q;const p=((q=o.querySelector("[data-tune-note-text]"))==null?void 0:q.value)??"",{notes:f,error:b}=V(p),S=o.querySelector("[data-action=tune-tap-start]");S&&(S.disabled=!f.length||!!b||l.listening);const N=o.querySelector("[data-tune-tap-status]");N&&!l.listening&&!U()&&(b?N.innerHTML=`Fix notes: ${k(b)} (use names like E4, F#4, Bb3)`:f.length&&(N.innerHTML=`${f.length} note(s) ready — <strong>Start tapping</strong>, then hold space for each note.`))};return(C=o.querySelector("[data-tune-note-text]"))==null||C.addEventListener("input",()=>{var S;if(l.listening)return;const p=((S=o.querySelector("[data-tune-note-text]"))==null?void 0:S.value)??"";l.noteText=p;const{notes:f,error:b}=V(p);!b&&f.length?(l.draftNotes=f.slice(0,10),l.holds=[],l.pendingClip=null):b&&(l.draftNotes=[]),T()}),(R=o.querySelector("[data-tune-record-song]"))==null||R.addEventListener("change",p=>{$t(Number(p.target.value)),$()}),(v=o.querySelector("[data-action=tune-tap-start]"))==null||v.addEventListener("click",()=>{if(l.listening)return;const p=m();if(p){alert(p);return}if(!l.draftNotes.length){alert("Enter at least one note.");return}Ft(),$()}),(x=o.querySelector("[data-action=tune-preview-draft]"))==null||x.addEventListener("click",async()=>{const p=m();if(p){alert(p);return}if(!U()){alert("Finish tapping the rhythm first.");return}const f=at(l.draftNotes,l.holds),b=o.querySelector("[data-action=tune-preview-draft]");b&&(b.disabled=!0);try{const S=await st(f),N=j(f),q={notes:f,audioDataUrl:S,...N};l.pendingClip=q,await Q(q,f,Math.min(10,f.length)),$()}catch{alert("Could not preview clip."),b&&(b.disabled=!1)}}),(A=o.querySelector("[data-action=tune-save-clip]"))==null||A.addEventListener("click",async()=>{const p=m();if(p){alert(p);return}if(!U()){alert("Finish the rhythm first (hold space for each note).");return}const f=o.querySelector("[data-action=tune-save-clip]");f&&(f.disabled=!0);let b=l.pendingClip;if(!(b!=null&&b.audioDataUrl)){const S=at(l.draftNotes,l.holds);try{const N=await st(S),q=j(S);b={notes:S,audioDataUrl:N,...q},l.pendingClip=b}catch{alert("Could not bake the clip."),f&&(f.disabled=!1);return}}try{await vt(t,e,b),l.pendingClip=null,$()}catch{alert("Could not save the clip. Try again."),f&&(f.disabled=!1)}}),(D=o.querySelector("[data-action=tune-preview-saved]"))==null||D.addEventListener("click",async()=>{const p=await it(t,e);p!=null&&p.audioDataUrl&&await Q(p,[],Math.min(10,p.notes.length))}),(y=o.querySelector("[data-action=tune-clip-clear]"))==null||y.addEventListener("click",async()=>{await wt(t,e),$()}),(w=o.querySelector("[data-action=tune-record-done]"))==null||w.addEventListener("click",()=>{I(),F({name:"tune",step:"play"})}),(L=o.querySelector("[data-action=tune-menu]"))==null||L.addEventListener("click",()=>{I(),F({name:"menu"})}),Z(o,()=>{I(),F({name:"menu"})}),l.listening&&Lt(o),o}function Qt(){var s,d;const{night:t}=Y(),a=St(),e=(a==null?void 0:a.players)??[],n=ot(t),r=n.team1.length+n.team2.length>0,u=e.length<2?`
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Add at least two players on the game menu before splitting teams.</p>
      </section>`:`
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Randomly divide everyone into two teams as evenly as possible.</p>
        ${r?"":`<div class="tune-split__actions">
          <button type="button" class="btn btn--primary btn--big" data-action="tune-split">Random split</button>
        </div>
        <p class="muted tune-split__hint">Tap <strong>Random split</strong> to deal players into teams.</p>`}
        ${r?Nt(n):""}
        ${r?`<div class="tune-split__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-split">Split again</button>
          <button type="button" class="btn btn--primary" data-action="tune-start">Start the game</button>
        </div>`:""}
      </section>`,c=J(`
    ${X("Name That Tune",u,{backLabel:"Game menu",layoutClass:"layout--tune",scoreboardOptions:r?{tuneTeamBoard:!0}:{}})}
  `);return(s=c.querySelector("[data-action=tune-split]"))==null||s.addEventListener("click",()=>{const i=qt(e);_t(t,i.team1,i.team2),$()}),(d=c.querySelector("[data-action=tune-start]"))==null||d.addEventListener("click",()=>{xt(t),F({name:"tune",step:"play"})}),Z(c,()=>F({name:"menu"})),c}function Zt(){const a=Ct().step??"split";return a==="record"?jt():a==="play"?Wt():Qt()}export{Zt as render};
