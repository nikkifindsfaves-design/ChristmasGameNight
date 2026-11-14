(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function n(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(o){if(o.ep)return;o.ep=!0;const s=n(o);fetch(o.href,s)}})();const _t={E3:164.81,F3:174.61,Fs3:185,G3:196,Gs3:207.65,A3:220,As3:233.08,Bb3:233.08,B3:246.94,C4:261.63,Cs4:277.18,D4:293.66,Ds4:311.13,Eb4:311.13,E4:329.63,F4:349.23,Fs4:369.99,G4:392,Gs4:415.3,A4:440,Bb4:466.16,B4:493.88,C5:523.25,D5:587.33,E5:659.25,G5:783.99};function r(e,t=.4,n=.07){return{freq:_t[e],dur:t,gap:n,label:e}}function $t(e=.22,t=.05){return{freq:0,dur:e,gap:t}}function p(e,t=.04){return r(e,.26,t)}const Et=[{title:"Baby It's Cold Outside",hint:"Two people don't agree on the plan.",notes:[r("A4"),r("G4"),r("F4",.45),r("G4"),r("A4"),r("B4"),r("C5",.5),r("B4"),r("A4"),r("G4",.55)]},{title:"The Chipmunk Song",hint:"Someone can hardly wait.",notes:[p("C5"),p("C5"),p("B4"),p("C5"),p("D5"),p("E5"),p("C5"),p("B4"),p("A4"),p("G4",.32)]},{title:"Blue Christmas",hint:"Someone is missing someone.",notes:[r("E4",.62),r("B3"),r("E4"),r("G4"),r("B4"),r("A4"),r("G4"),r("E4"),r("D4"),r("B3",.55)]},{title:"Mele Kalikimaka",hint:"Somebody's sending greetings.",notes:[r("C4"),r("E4"),r("G4"),r("C5",.48),r("A4"),r("G4"),r("E4"),r("C4"),r("G4"),r("A4",.5)]},{title:"Grandma Got Run Over by a Reindeer",hint:"A family member has a rough night.",notes:[r("G4"),r("G4"),r("A4"),r("B4"),r("C5"),r("D5"),r("B4"),r("G4"),r("E4"),r("D4",.5)]},{title:"You're a Mean One, Mr. Grinch",hint:"Not a compliment.",notes:[r("E3",.34),r("F3",.34),r("Fs3",.34),r("G3",.34),r("Gs3",.34),r("A3",.34),r("As3",.34),r("B3",.34),r("C4",.45),$t(.15)]},{title:"Carol of the Bells",hint:"It wasn't always about Christmas time.",notes:[p("E4"),p("G4"),p("A4"),p("B4"),p("C5"),p("B4"),p("A4"),p("G4"),p("E4"),p("G4",.3)]},{title:"Rockin' Around the Christmas Tree",hint:"There's a party going on.",notes:[p("G4"),p("G4"),p("G4"),p("G4"),p("A4"),p("G4"),p("E4"),p("D4"),p("C4"),p("D4",.28)]},{title:"I Don't Want a Lot for Christmas",hint:"Someone doesn't care about the presents.",notes:[r("E4"),r("G4"),r("A4"),r("B4"),r("C5",.48),r("B4"),r("A4"),r("G4"),r("E4"),r("G4",.5)]},{title:"Here Comes Santa Claus",hint:"Something is on its way.",notes:[r("E4"),r("E4"),r("E4"),r("G4"),r("E4"),r("C4"),r("B3"),r("A3"),r("G3"),r("E4",.52)]},{title:"Christmas Time Is Here",hint:"A quiet one.",notes:[r("B3",.55),r("C4",.55),r("E4",.55),r("G4",.55),r("B4",.6),r("A4",.55),r("G4",.55),r("E4",.55),r("C4",.55),r("B3",.65)]},{title:"It's the Most Wonderful Time of the Year",hint:"Someone is very sure of their opinion.",notes:[p("C5"),p("C5"),p("E5"),p("G5"),p("E5"),p("C5"),p("A4"),p("G4"),p("E4"),p("C4",.32)]},{title:"Frosty the Snowman",hint:"An accessory can change everything",notes:[p("G4"),p("E4"),p("G4"),p("A4"),p("G4"),p("E4"),p("C4"),p("G4"),p("E4"),p("G4",.32)]},{title:"Santa Baby",hint:"A wish list.",notes:[r("E4",.38),r("G4"),r("A4"),r("C5"),r("B4"),r("A4"),r("G4"),r("E4"),r("G4"),r("A4",.45)]},{title:"Silver Bells",hint:"Set somewhere busy.",notes:[r("D4"),r("D4"),r("D4"),r("A3"),r("D4"),r("F4"),r("E4"),r("D4"),r("A3"),r("D4",.5)]},{title:"Sleigh Ride",hint:"An outing.",notes:[p("G4",.02),p("G4",.02),p("G4",.02),p("G4",.02),r("G4",.28),r("E4"),r("C5"),r("G4"),r("E4"),r("D4",.45)]},{title:"It's Beginning to Look a Lot Like Christmas",hint:"Things are changing.",notes:[r("C4"),r("E4"),r("G4"),r("C5"),r("B4"),r("A4"),r("G4"),r("F4"),r("E4"),r("D4",.5)]},{title:"Do You Hear What I Hear?",hint:"A message gets passed along.",notes:[r("G4"),r("G4"),r("A4"),r("B4"),r("C5"),r("D5",.48),r("C5"),r("B4"),r("A4"),r("G4",.55)]},{title:"Feliz Navidad",hint:"Said more than once.",notes:[r("G4"),r("C5"),r("G4"),r("G4"),r("G4",.35),r("F4"),r("E4"),r("D4"),r("C4"),r("G4",.5)]},{title:"A Holly Jolly Christmas",hint:"Someone's in a good mood.",notes:[r("D4"),r("D4"),r("E4"),r("D4"),r("B3"),r("D4"),r("E4"),r("G4"),r("E4"),r("D4",.52)]}],ot={id:1,label:"The Smith Sleigh-Off",jarCandy:"mms",tuneSongs:Et,mysteryGameRules:["Draw a card from the hat and put it on your headband. No peeking!","Ask only yes or no questions. Everyone else answers.","On your turn, ask one question, then make one guess.","Guess right and you're done. The sooner you get it, the more Christmas Cash you win.","Still guessing in round 10? We'll act it out for you."],games:[{id:"trivia",name:"Christmas Trivia",icon:"❓"},{id:"jar",name:"Guess the Jar",icon:"🫙"},{id:"tune",name:"Name That Tune",icon:"🎵"},{id:"placeholder",name:"Headbandz - Characters",icon:"🎁"}],trivia:[{question:"Unscramble NETILS.",answer:"TINSEL"},{question:"In the 1964 Rudolph special, what does Hermey the elf want to be?",answer:"A dentist"},{question:"Which Wham-O toy sold millions in 1958 and was spun around the waist?",answer:"Hula Hoop"},{question:"Which candy rings like bells in a classic Christmas TV ad?",answer:"Hershey's Kisses"},{question:"Which Nintendo console was nearly impossible to find at Christmas 2006?",answer:"The Wii"},{question:"Name one of the three reindeer of Santa's whose names start with D.",answer:"Dasher, Dancer or Donner (also Donder)"},{question:"Which squishy, pillow-like stuffed animals became a 2020s craze?",answer:"Squishmallows"},{question:"In Die Hard, what's the name of the building where the Christmas party is held?",answer:"Nakatomi Plaza"},{question:"Unscramble TRUCK CRANE.",answer:"NUTCRACKER"},{question:`Which store's Christmas toy catalog was nicknamed the "Wish Book"?`,answer:"Sears"},{question:"In Japan, which fast food chain do many families eat for Christmas dinner?",answer:"KFC"},{question:"Which Sesame Street toy that laughed when you squeezed it was 1996's must-have gift?",answer:"Tickle Me Elmo"},{question:"The poinsettia is native to which country?",answer:"Mexico"},{question:"In Elf, name one of the four main elf food groups.",answer:"Candy, candy canes, candy corn or syrup"},{question:"In A Christmas Carol, what's the name of Scrooge's dead business partner?",answer:"Jacob Marley"}]},rt={id:2,label:"The Kustanborter Kringle Klash",jarCandy:"kisses",pictionaryTeamCash:[{label:"Guessed in 30 seconds or less",amount:150},{label:"31 to 60 seconds",amount:100},{label:"61 to 90 seconds",amount:50},{label:"Time's up",amount:0}],pictionaryGameRules:["Split into two teams. Each round, one person from each team draws.","The drawer secretly gets a Christmas movie title.","Draw it on the big whiteboard. No letters, no numbers and no talking!","Your team has 90 seconds to guess it.","The faster your team gets it, the more Christmas Cash everyone on the team wins.","Teams take turns. 4 rounds each."],mysteryGameRules:["Draw a card from the hat and put it on your headband. No peeking!","Ask only yes or no questions. Everyone else answers.","On your turn, ask one question, then make one guess.","Guess right and you're done. The sooner you get it, the more Christmas Cash you win.","Still guessing in round 10? We'll hum it for you."],games:[{id:"trivia",name:"Christmas Trivia",icon:"❓"},{id:"jar",name:"Guess the Jar",icon:"🫙"},{id:"pictionary",name:"Christmas Pictionary",icon:"🎨"},{id:"placeholder",name:"Headbandz - Christmas Tunes",icon:"🎁"}],trivia:[{question:`In A Christmas Story, what "major award" does Ralphie's dad win?`,answer:"A leg lamp"},{question:"Unscramble BADGER REIGN.",answer:"GINGERBREAD"},{question:'Which doll, sold with "adoption papers," set off fights in stores in 1983?',answer:"Cabbage Patch Kids"},{question:"Which country started the Christmas tree tradition?",answer:"Germany"},{question:"In How the Grinch Stole Christmas, what's the name of the Grinch's dog?",answer:"Max"},{question:"Which robotic hamsters were 2009's hot Christmas gift?",answer:"Zhu Zhu Pets"},{question:`Which candy's ad has two characters meet Santa, and both faint and say "He does exist!"?`,answer:"M&M's"},{question:"In 1952, what became the first toy ever advertised on TV?",answer:"Mr. Potato Head"},{question:'Finish the line: "Not a creature was stirring, not even a ___."',answer:"Mouse"},{question:"In Home Alone, what do the burglars call themselves?",answer:"The Wet Bandits"},{question:"Unscramble STOMELITE.",answer:"MISTLETOE"},{question:"Which elf doll, sold with a book since 2005, keeps watch on kids for Santa?",answer:"Elf on the Shelf"},{question:"In Miracle on 34th Street, which department store hires Kris Kringle as its Santa?",answer:"Macy's"},{question:'Which "action figure" did Hasbro launch for boys in 1964?',answer:"G.I. Joe"},{question:"What do Dutch children put out for Sinterklaas to fill?",answer:"Their shoes"}]},it="christmasgamenight-v1",At=500,ue={triviaCorrect:50,jarPlace1:500,jarPlace2:300,jarPlace3:150},ge=()=>({1:null,2:null,3:null}),$e=()=>({team1:[],team2:[]}),oe=()=>({team1:0,team2:0}),Q=()=>({players:[],scores:{},triviaIndex:0,jarCount:null,jarRevealed:!1,jarWinners:ge(),tuneTeams:$e(),tuneSongIndex:0,tuneNotesRevealed:0,tuneClips:{},tuneTeamPoints:oe()});function kt(){try{const e=localStorage.getItem(it);return e?JSON.parse(e):{night:null,nights:{1:Q(),2:Q()}}}catch{return{night:null,nights:{1:Q(),2:Q()}}}}let O=kt();function G(){try{localStorage.setItem(it,JSON.stringify(O))}catch{throw new Error("STORAGE_FULL")}}function x(){return O}function Mt(e){O.night=e,G()}function xe(){O.night=null,G()}function X(){const e=O.night;return e?O.nights[String(e)]??Q():null}function E(e){const t=String(e);O.nights[t]||(O.nights[t]=Q());const n=O.nights[t];return n.jarCount===void 0&&(n.jarCount=null),n.jarRevealed===void 0&&(n.jarRevealed=!1),n.jarWinners||(n.jarWinners=ge()),n.tuneTeams||(n.tuneTeams=$e()),n.tuneSongIndex===void 0&&(n.tuneSongIndex=0),n.tuneNotesRevealed===void 0&&(n.tuneNotesRevealed=0),n.tuneClips||(n.tuneClips={}),n.tuneTeamPoints||(n.tuneTeamPoints=oe()),n}function Gt(e,t){const n=E(e),a=t.map(s=>s.trim()).filter(Boolean);n.players=a;const o={};for(const s of a)o[s]=n.scores[s]??At;n.scores=o,G()}function ne(e,t,n){const a=E(e);t in a.scores&&(a.scores[t]+=n,G())}function jt(e){const t=E(e);t.players=[],t.scores={},t.triviaIndex=0,t.tuneTeams=$e(),t.tuneSongIndex=0,t.tuneNotesRevealed=0,t.tuneTeamPoints=oe(),t.jarCount=null,t.jarRevealed=!1,t.jarWinners=ge(),G()}function Rt(e,t){const n=E(e);for(const[a,o]of Object.entries(t)){if(!(a in n.scores))continue;const s=Number(o);n.scores[a]=Number.isFinite(s)?Math.max(0,Math.round(s)):0}G()}function qt(e){return E(e).triviaIndex}function xt(e,t){E(e).triviaIndex=t,G()}function Le(e){const t=E(e);return{count:t.jarCount,revealed:!!t.jarRevealed,winners:{...ge(),...t.jarWinners}}}function Lt(e,t){const n=E(e);n.jarCount=t,n.jarRevealed=!0,G()}function Me(e,t,n){const a=E(e);a.jarWinners[String(t)]=n,G()}function Ee(e){const n=E(e).tuneTeams??$e();return{team1:[...n.team1??[]],team2:[...n.team2??[]]}}function lt(e,t,n){const a=E(e);a.tuneTeams={team1:[...t],team2:[...n]},G()}function De(e){const t=E(e);return{songIndex:t.tuneSongIndex??0,notesRevealed:t.tuneNotesRevealed??0}}function Ke(e,t){E(e).tuneNotesRevealed=Math.max(0,Math.min(10,t)),G()}function ze(e){const t=E(e);t.tuneSongIndex=(t.tuneSongIndex??0)+1,t.tuneNotesRevealed=0,G()}function Dt(e){const n=E(e).tuneTeamPoints??oe();return{team1:n.team1??0,team2:n.team2??0}}function Bt(e,t,n,a){const o=E(e);o.tuneTeamPoints||(o.tuneTeamPoints=oe());const s=t===1?"team1":"team2",l=Math.max(0,n)*Math.max(0,a);o.tuneTeamPoints[s]=(o.tuneTeamPoints[s]??0)+l,G()}function Nt(e,t){const n=E(e),a=n.tuneClips??{},o={};for(const[s,l]of Object.entries(a)){const i=Number(s);if(!Number.isFinite(i)||i===t)continue;const u=i>t?i-1:i;o[String(u)]=l}return n.tuneClips=o,G(),{old:a,next:o}}function Pt(e){const t=E(e);t.tuneSongIndex=0,t.tuneNotesRevealed=0,t.tuneTeamPoints=oe(),G()}function Ft(e,t){const n=E(e);n.tuneClips={...t},G()}function He(e,t){return E(e).tuneClips[String(t)]??null}function Se(e){return!!(e!=null&&e.hasAudio||e!=null&&e.audioDataUrl)}function ct(e,t,n){const a=E(e);a.tuneClips[String(t)]={notes:n.map(({freq:o,dur:s,gap:l,label:i})=>({freq:o,dur:s,gap:l??.07,label:i})),hasAudio:!0},G()}function Ht(e,t){const n=E(e);delete n.tuneClips[String(t)],G()}function It(e){const t=E(e);t.jarCount=null,t.jarRevealed=!1,t.jarWinners=ge(),G()}function Ot(){O={night:null,nights:{1:Q(),2:Q()}},G()}const Ut="christmasgamenight-tune-clips-v1",Z="audio";function Ie(e,t){return`${e}-${t}`}function Oe(){return new Promise((e,t)=>{const n=indexedDB.open(Ut,1);n.onupgradeneeded=()=>{n.result.objectStoreNames.contains(Z)||n.result.createObjectStore(Z)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}function Wt(e,t){return Oe().then(n=>new Promise((a,o)=>{const s=n.transaction(Z,"readwrite");s.objectStore(Z).put(t,e),s.oncomplete=()=>{n.close(),a()},s.onerror=()=>{n.close(),o(s.error)}}))}function Vt(e){return Oe().then(t=>new Promise((n,a)=>{const s=t.transaction(Z,"readonly").objectStore(Z).get(e);s.onsuccess=()=>{t.close(),n(s.result??null)},s.onerror=()=>{t.close(),a(s.error)}}))}function Jt(e){return Oe().then(t=>new Promise((n,a)=>{const o=t.transaction(Z,"readwrite");o.objectStore(Z).delete(e),o.oncomplete=()=>{t.close(),n()},o.onerror=()=>{t.close(),a(o.error)}}))}function Ae(e,t,n){return Wt(Ie(e,t),n)}function Ue(e,t){return Vt(Ie(e,t))}function pe(e,t){return Jt(Ie(e,t))}async function ut(e,t,n){return n!=null&&n.audioDataUrl?(await Ae(e,t,n.audioDataUrl),ct(e,t,n.notes),He(e,t)):n}async function dt(e,t){let n=He(e,t);if(!n)return null;if(n.audioDataUrl&&(n=await ut(e,t,n)),!Se(n))return n;const a=await Ue(e,t);return a?{...n,audioDataUrl:a}:{...n,audioDataUrl:null}}async function Kt(e,t,n){await Ae(e,t,n.audioDataUrl),ct(e,t,n.notes)}async function zt(e,t){Ht(e,t),await pe(e,t).catch(()=>{})}const be=12,Qe="christmasgamenight-tune-clip-remap-v1";async function Qt(){if(localStorage.getItem(Qe))return;const{nights:e}=x();for(const t of Object.keys(e??{})){const n=Number(t);Nt(n,be);const a=Object.keys(e[t].tuneClips??{}).map(Number).filter(s=>Number.isFinite(s)),o=a.length?Math.max(...a):be;for(let s=o;s>be;s--){const l=await Ue(n,s);l&&await Ae(n,s-1,l),await pe(n,s).catch(()=>{})}await pe(n,be).catch(()=>{})}localStorage.setItem(Qe,"1")}const ye=12,Yt=20,Ye="christmasgamenight-tune-clip-fix-v2";async function Zt(){if(localStorage.getItem(Ye))return;const{nights:e}=x(),t=Yt-1;for(const n of Object.keys(e??{})){const a=Number(n),s=e[n].tuneClips??{},l={};for(let i=0;i<ye;i++){const u=s[String(i)];u&&(l[String(i)]=u)}for(let i=ye+1;i<=t;i++){const u=s[String(i-1)];u&&(l[String(i)]=u)}Ft(a,l);for(let i=t;i>=ye+1;i--){const u=await Ue(a,i-1);await pe(a,i).catch(()=>{}),u&&await Ae(a,i,u)}await pe(a,ye).catch(()=>{})}localStorage.setItem(Ye,"1")}async function Xt(){const{nights:e}=x();for(const[t,n]of Object.entries(e??{})){const a=Number(t);for(const[o,s]of Object.entries(n.tuneClips??{}))s!=null&&s.audioDataUrl&&await ut(a,Number(o),s)}}const fe={E3:164.81,F3:174.61,Fs3:185,Gb3:185,G3:196,Gs3:207.65,A3:220,As3:233.08,Bb3:233.08,B3:246.94,C4:261.63,Cs4:277.18,Db4:277.18,D4:293.66,Ds4:311.13,Eb4:311.13,E4:329.63,Es4:349.23,F4:349.23,Fs4:369.99,Gb4:369.99,G4:392,Gs4:415.3,A4:440,Bb4:466.16,B4:493.88,C5:523.25,D5:587.33,Ds5:622.25,E5:659.25,F5:698.46,Fs5:739.99,Gb5:739.99,G5:783.99},en=["C","Db","D","Eb","E","F","Gb","G","Ab","A","Bb","B"];function tn(e,t){const n={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[e.toUpperCase()];return n===void 0?null:t==="b"?(n+11)%12:t==="s"||t==="#"?(n+1)%12:n}function nn(e){const n=e.replace(/♯/g,"#").replace(/♭/g,"b").trim().match(/^([A-Ga-g])([sb#]?)(\d*)dim7$/i);if(!n)return null;const a=n[1].toUpperCase();let o=(n[2]||"").toLowerCase();o==="#"&&(o="s");const s=n[3]?Number(n[3]):4,l=tn(a,o);if(l===null||!Number.isFinite(s))return null;const i=[];for(const u of[0,3,6,9]){let c=l+u,m=s;for(;c>=12;)c-=12,m+=1;i.push(`${en[c]}${m}`)}return i}function Ze(e,t){let n=fe[t];if(!n)throw new Error(`Unknown note: ${t}`);e.push({freq:n,dur:.42,gap:.07,label:t})}function an(e){const t=e.trim().split(/[\s,]+/).map(a=>a.trim()).filter(Boolean),n=[];for(const a of t){const o=nn(a);if(o){for(const i of o)Ze(n,i);continue}let s=a.replace(/♯/g,"#").replace(/♭/g,"b");/^[a-g]/i.test(s)?s=s[0].toUpperCase()+s.slice(1):s=s.toUpperCase(),s.includes("#")&&(s=s.replace(/#/g,"s"));let l=fe[s];if(!l&&/^[A-G](?:s|b)?$/i.test(s)){const i=`${s[0].toUpperCase()}${s.slice(1)}4`;l=fe[i],l&&(s=i)}if(!l)throw new Error(`Unknown note: ${a}`);Ze(n,s)}return n}function sn(e){return e.map(t=>t.label??We(t.freq)).filter(Boolean).join(" ")}function We(e){if(!e)return"";let t="",n=1/0;for(const[a,o]of Object.entries(fe)){const s=Math.abs(o-e);s<n&&(n=s,t=a)}return t}function Xe(e,t){if(!e.length||!t.length)return e;const n=e.map((a,o)=>({...a}));for(let a=0;a<n.length;a++){const o=t[a];if(!o)break;const s=Math.max(.06,Math.min(2.8,(o.releaseMs-o.pressMs)/1e3));if(n[a].dur=s,a<n.length-1&&t[a+1]){const l=t[a+1].pressMs-o.releaseMs;n[a].gap=Math.max(.02,Math.min(2.5,l/1e3))}else n[a].gap=.06}return n}const on={E3:"E3",F3:"F3",Fs3:"Gb3",G3:"G3",Gs3:"Ab3",A3:"A3",As3:"Bb3",Bb3:"Bb3",B3:"B3",C4:"C4",Cs4:"Db4",Db4:"Db4",D4:"D4",Ds4:"Eb4",Eb4:"Eb4",E4:"E4",Es4:"F4",F4:"F4",Fs4:"Gb4",G4:"G4",Gs4:"Ab4",A4:"A4",Bb4:"Bb4",B4:"B4",C5:"C5",D5:"D5",Ds5:"Eb5",E5:"E5",F5:"F5",Fs5:"Gb5",G5:"G5"},de=new Map,le=new Map;function rn(e){return`${"./".endsWith("/")?"./":".//"}piano/${e}.mp3`}function ht(e){return e?on[e]??null:null}async function ln(e,t){if(de.has(t))return de.get(t);if(le.has(t))return le.get(t);const n=fetch(rn(t)).then(a=>{if(!a.ok)throw new Error("missing");return a.arrayBuffer()}).then(a=>e.decodeAudioData(a)).then(a=>(de.set(t,a),a)).finally(()=>le.delete(t));le.set(t,n);try{return await n}catch{return le.delete(t),null}}async function mt(e,t){const n=new Set;for(const a of t){const o=ht(a.label);o&&n.add(o)}return await Promise.all([...n].map(a=>ln(e,a))),n.size>0&&[...n].some(a=>de.has(a))}function cn(e,t,n,a,o,s){const l=ht(t);if(!l)return!1;const i=de.get(l);if(!i)return!1;const u=s??e.destination,c=fe[t]||n,m=n/c,h=e.createBufferSource();h.buffer=i,h.playbackRate.setValueAtTime(m,a);const d=e.createGain(),g=Math.min(o,i.duration/m);return d.gain.setValueAtTime(1e-4,a),d.gain.exponentialRampToValueAtTime(.85,a+.008),d.gain.exponentialRampToValueAtTime(.25,a+g*.65),d.gain.exponentialRampToValueAtTime(1e-4,a+g),h.connect(d),d.connect(u),h.start(a),h.stop(a+g+.02),!0}function un(e,t,n,a,o){const s=o??e.destination,l=e.createGain();l.gain.setValueAtTime(.42,n);const i=e.createBiquadFilter();i.type="lowpass",i.Q.setValueAtTime(.85,n),i.frequency.setValueAtTime(Math.min(5200,t*12),n),i.frequency.exponentialRampToValueAtTime(Math.max(400,t*1.8),n+a*.92);const u=[{mult:1,type:"sine",gain:.45},{mult:2,type:"sine",gain:.22},{mult:3,type:"triangle",gain:.12},{mult:4.2,type:"sine",gain:.06}],c=e.createGain(),m=.004,h=Math.min(a*.55,.35);c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(1,n+m),c.gain.exponentialRampToValueAtTime(.55,n+m+h),c.gain.exponentialRampToValueAtTime(1e-4,n+a);for(const T of u){const M=e.createOscillator(),W=e.createGain();M.type=T.type,M.frequency.setValueAtTime(t*T.mult,n),T.mult===1&&M.detune.setValueAtTime(-4,n),W.gain.setValueAtTime(T.gain,n),M.connect(W),W.connect(i),M.start(n),M.stop(n+a+.04)}const d=Math.min(.025,a*.15),g=Math.max(1,Math.floor(e.sampleRate*d)),f=e.createBuffer(1,g,e.sampleRate),j=f.getChannelData(0);for(let T=0;T<g;T++)j[T]=(Math.random()*2-1)*(1-T/g);const R=e.createBufferSource();R.buffer=f;const w=e.createGain();w.gain.setValueAtTime(1e-4,n),w.gain.exponentialRampToValueAtTime(.18,n+.002),w.gain.exponentialRampToValueAtTime(1e-4,n+d);const _=e.createBiquadFilter();_.type="highpass",_.frequency.setValueAtTime(1800,n),R.connect(_),_.connect(w),w.connect(i),R.start(n),R.stop(n+d+.01),i.connect(c),c.connect(l),l.connect(s)}function pt(e,t,n,a,o,s={}){const l=s.label||We(t);l&&cn(e,l,t,n,a,o)||un(e,t,n,a,o)}let Ge=null,ae=null;const je=new Map;function ke(){return Ge||(Ge=new(window.AudioContext||window.webkitAudioContext)),Ge}async function Ve(){const e=ke();e.state==="suspended"&&await e.resume()}function ft(){if(ae){try{ae.stop()}catch{}ae=null}}async function dn(e){if(je.has(e))return je.get(e);const n=await(await fetch(e)).arrayBuffer(),o=await ke().decodeAudioData(n);return je.set(e,o),o}function hn(e,t,{onlyLatest:n=!1}={}){const a=Math.min(Math.max(1,t),e.length,10),o=e.slice(0,a),s=u=>u.dur+(u.gap??.07);let l=0,i=0;if(n&&a>0){for(let u=0;u<a-1;u++)i+=s(o[u]);l=i,i+=s(o[a-1])}else i=o.reduce((u,c)=>u+s(c),0);return{start:l,duration:Math.max(.05,i-l),bufferEnd:i}}async function mn(e,t,n,a={}){ft(),await Ve();const o=ke(),s=await dn(e),{start:l,duration:i,bufferEnd:u}=hn(t,n,a),c=Math.min(i,Math.max(.05,s.duration-l)),m=Math.max(c,u-l)*1e3+250,h=o.createBufferSource();return h.buffer=s,h.connect(o.destination),ae=h,new Promise(d=>{let g=!1;const f=()=>{g||(g=!0,ae===h&&(ae=null),d())};h.onended=f;try{h.start(0,l,c)}catch{f();return}window.setTimeout(f,m)})}function pn(e,t,n){const a=Math.min(Math.max(1,t),e.length,10),o=n.onlyLatest?a-1:0,s=i=>((i==null?void 0:i.dur)??0)+((i==null?void 0:i.gap)??.07);let l=80;for(let i=o;i<a;i++)l+=s(e[i])*1e3;return l+120}async function fn(e,t,n={}){const a=ke();await Ve(),ft(),await mt(a,e);const o=Math.min(Math.max(1,t),e.length,10),s=n.onlyLatest?o-1:0,l=o;let i=a.currentTime+.06;for(let u=s;u<l;u++){const{freq:c,dur:m,gap:h=.07,label:d}=e[u];if(!c||c<=0){i+=m+h;continue}pt(a,c,i,m,void 0,{label:d}),i+=m+h}await new Promise(u=>window.setTimeout(u,pn(e,t,n)))}function gn(e,t){return!(e!=null&&e.length)||!(t!=null&&t.length)||e.length!==t.length?!1:e.every((n,a)=>Math.abs((n.freq??0)-(t[a].freq??0))<.5)}async function Be(e,t,n,a={}){var l;if((e==null?void 0:e.audioDataUrl)&&((l=e==null?void 0:e.notes)==null?void 0:l.length)&&(!(t!=null&&t.length)||gn(e.notes,t)))try{await mn(e.audioDataUrl,e.notes,n,a);return}catch{}const s=t!=null&&t.length?t:(e==null?void 0:e.notes)??[];await fn(s,n,a)}function Ne(e){return 11-Math.max(1,Math.min(10,e))}function bn(e){const t=e.numberOfChannels,n=e.sampleRate,a=e.length,s=t*2,l=a*s,i=new ArrayBuffer(44+l),u=new DataView(i);function c(d,g){for(let f=0;f<g.length;f++)u.setUint8(d+f,g.charCodeAt(f))}c(0,"RIFF"),u.setUint32(4,36+l,!0),c(8,"WAVE"),c(12,"fmt "),u.setUint32(16,16,!0),u.setUint16(20,1,!0),u.setUint16(22,t,!0),u.setUint32(24,n,!0),u.setUint32(28,n*s,!0),u.setUint16(32,s,!0),u.setUint16(34,16,!0),c(36,"data"),u.setUint32(40,l,!0);const m=[];for(let d=0;d<t;d++)m.push(e.getChannelData(d));let h=44;for(let d=0;d<a;d++)for(let g=0;g<t;g++){const f=Math.max(-1,Math.min(1,m[g][d]));u.setInt16(h,f<0?f*32768:f*32767,!0),h+=2}return i}async function et(e){let n=.12;for(const c of e)n+=c.dur+(c.gap??.07);const a=Math.ceil(44100*n),o=new OfflineAudioContext(2,a,44100);await mt(o,e);let s=.08;for(const c of e)c.freq>0&&pt(o,c.freq,s,c.dur,o.destination,{label:c.label}),s+=c.dur+(c.gap??.07);const l=await o.startRendering(),i=bn(l),u=new Blob([i],{type:"audio/wav"});return await new Promise((c,m)=>{const h=new FileReader;h.onload=()=>c(h.result),h.onerror=()=>m(h.error),h.readAsDataURL(u)})}const yn={1:ot,2:rt},tt={1:"/The Smith Sleigh-Off@2x.png",2:"/The Kustanborter Kringle Klash@2x.png"},vn={trivia:"/Christmas Trivia@2x.png",jar:"/Guess the Jar@2x.png",tune:"/Name That Christmas Tune@2x.png",pictionary:"/Christmas Pictionary@2x.png",placeholder:"/Christmas Headbands@2x.png"},wn=[{rounds:"1–2",amount:500},{rounds:"3–4",amount:400},{rounds:"5–6",amount:300},{rounds:"7–8",amount:200},{rounds:"9–10",amount:100}];function Sn(e){return vn[e]??null}let k={name:"home"},ce=!1,ee=new Set,J=!1,Y=!1,D=[],F=[],te=null,L=!1,Pe=0,P=null,V="",Ce=-1;function _e(){he&&(window.removeEventListener("keydown",he,!0),he=null),me&&(window.removeEventListener("keyup",me,!0),me=null),te=null}function Te(){L=!1,P=null,_e()}let he=null,me=null;function ve(e){try{return{notes:an(e),error:null}}catch(t){return{notes:[],error:t.message}}}function we(){return D.length>0&&F.length>=D.length}function Re(e){const t=e.querySelector("[data-tune-tap-status]");if(!t)return;const n=D.length,a=F.length;te!=null?t.innerHTML=`Hold space for note <strong>${a+1}</strong> / ${n} — release when the note should end`:t.innerHTML=`Listening… <strong>${a}</strong> / ${n} — hold space for each note, release between notes`}function Cn(e){_e();const t=performance.now(),n=D.length;he=a=>{a.code!=="Space"||!L||a.repeat||(a.preventDefault(),!(F.length>=n)&&te==null&&(te=performance.now(),Re(e)))},me=a=>{if(a.code!=="Space"||!L||(a.preventDefault(),te==null))return;const o=performance.now(),s=te-t,l=o-t;l-s<30||(F.push({pressMs:s,releaseMs:l}),te=null,Re(e),F.length>=n&&(L=!1,_e(),P=null,$()))},window.addEventListener("keydown",he,!0),window.addEventListener("keyup",me,!0),Re(e)}const se={1:ue.jarPlace1,2:ue.jarPlace2,3:ue.jarPlace3};function U(){const{night:e}=x();return e?yn[e]:null}function N(e){return`$${e.toLocaleString()}`}function b(e){k=e,e.name==="tune"&&!e.step&&(k={...e,step:"split"}),e.name==="trivia"&&(ce=!1,ee=new Set),$()}function H(e){const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild}const Tn=280;function gt(e){const t=e.querySelector("[data-sparkle-layer]");if(t){t.replaceChildren();for(let n=0;n<Tn;n++){const a=document.createElement("span");a.className="sparkle-dot";const o=Math.random()<.18,s=o?10+Math.random()*14:5+Math.random()*9;o&&a.classList.add("sparkle-dot--big"),Math.random()<.45&&a.classList.add("sparkle-dot--gold"),a.style.left=`${Math.random()*100}%`,a.style.top=`${Math.random()*100}%`,a.style.width=`${s}px`,a.style.height=`${s}px`,a.style.animationDelay=`${Math.random()*1.1}s`,a.style.animationDuration=`${.35+Math.random()*.45}s`,t.appendChild(a)}}}function _n(e,t){const n=[{id:1,label:"1st place",prize:se[1]},{id:2,label:"2nd place",prize:se[2]},{id:3,label:"3rd place",prize:se[3]}],a=new Set([1,2,3].map(o=>t[o]).filter(Boolean));return`
    <div class="jar-picks">
      <p class="jar-picks__title">Closest guesses</p>
      ${n.map(({id:o,label:s,prize:l})=>{const i=t[o]??"",u=e.filter(c=>c===i||!a.has(c)).map(c=>{const m=c===i?"selected":"";return`<option value="${v(c)}" ${m}>${v(c)}</option>`}).join("");return`
        <label class="jar-pick">
          <span class="jar-pick__label">${s} <span class="jar-pick__prize">+${N(l)}</span></span>
          <select class="jar-pick__select" data-jar-place="${o}">
            <option value="">— pick —</option>
            ${u}
          </select>
        </label>`}).join("")}
    </div>`}function $n(e,t,{scoring:n=!1,notesRevealed:a=0,prize:o=0}={}){const s=(i,u,c,m)=>{const h=u.length>0?u.map(g=>`
      <li class="score-row">
        <span class="score-row__name">${v(g)}</span>
        <span class="score-row__cash">${N(t[g]??0)}</span>
      </li>`).join(""):'<li class="score-row score-row--empty"><span class="muted">No players</span></li>',d=n&&u.length?`<button type="button" class="btn btn--primary tune-sb-win" data-action="tune-win" data-team="${m}" ${a<1?"disabled":""}>
            Got it${a?` (+${N(o)} each)`:""}
          </button>`:"";return`
      <div class="tune-sb-team tune-sb-team--${c}">
        <p class="tune-sb-team__title">${i}</p>
        <ol class="score-list score-list--tune">${h}</ol>
        ${d}
      </div>`};return`${n?`<p class="tune-sb-hint muted">${a>0?"Tap the team that named the tune.":"Play notes first, then award the winner."}</p>`:""}${s("Team 1",e.team1,"one",1)}${s("Team 2",e.team2,"two",2)}`}function En(e){return e?'<button type="button" class="scoreboard__done" data-action="trivia-next" aria-label="Next question" title="Next question"><span aria-hidden="true">✓</span></button>':Y?'<button type="button" class="scoreboard__done" data-action="save-cash" aria-label="Save amounts" title="Save amounts"><span aria-hidden="true">✓</span></button>':'<button type="button" class="scoreboard__edit" data-action="edit-cash" aria-label="Edit Christmas Cash" title="Edit Christmas Cash"><span aria-hidden="true">✏️</span></button>'}function An(e,t){return[...t].sort((n,a)=>(e[a]??0)-(e[n]??0)).map(n=>`
      <li class="score-row score-row--cash-edit">
        <span class="score-row__name">${v(n)}</span>
        <input
          type="number"
          class="input score-row__cash-input"
          min="0"
          step="1"
          data-cash-for="${v(n)}"
          value="${e[n]??0}"
        />
      </li>`).join("")}function kn({triviaScoring:e=!1,triviaAwardedNames:t=null,jarScoring:n=!1,jarWinners:a=null,tuneTeamBoard:o=!1,tuneScoring:s=!1}={}){var d,g;const l=X(),i=t??new Set,u=En(e),c=u?`<div class="scoreboard__actions">${u}</div>`:"";if(!((d=l==null?void 0:l.players)!=null&&d.length)&&!Y)return`<aside class="scoreboard scoreboard--empty"><div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${c}</div><p class="muted">No players yet.</p></aside>`;if(Y&&((g=l==null?void 0:l.players)!=null&&g.length)){const f=`
      <div class="scoreboard__edit-footer">
        <button type="button" class="btn btn--ghost btn--compact" data-action="edit-player-names">Edit names</button>
        <button type="button" class="btn btn--ghost btn--compact scoreboard__clear-all" data-action="clear-all">Clear all</button>
      </div>`,j=An(l.scores,l.players);return`<aside class="${o?"scoreboard scoreboard--tune-teams scoreboard--editing":"scoreboard scoreboard--editing"}"><div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${c}</div><ol class="score-list">${j}</ol>${f}</aside>`}if(o){const{night:f}=x(),j=Ee(f),w=De(f).notesRevealed,_=w>0?Ne(w):0;return`<aside class="scoreboard scoreboard--tune-teams">
      <div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${c}</div>
      ${$n(j,l.scores,{scoring:s,notesRevealed:w,prize:_})}
    </aside>`}const m=n&&a&&!Y?_n(l.players,a):"",h=[...l.players].sort((f,j)=>(l.scores[j]??0)-(l.scores[f]??0)).map(f=>{if(e){const j=i.has(f);return`
      <li class="score-row score-row--pick">
        <label class="score-row__pick">
          <input type="checkbox" class="score-row__check" data-player="${v(f)}" ${j?"checked":""} />
          <span class="score-row__name">${v(f)}</span>
        </label>
        <span class="score-row__cash">${N(l.scores[f]??0)}</span>
      </li>`}return`
      <li class="score-row">
        <span class="score-row__name">${v(f)}</span>
        <span class="score-row__cash">${N(l.scores[f]??0)}</span>
      </li>`}).join("");return`<aside class="scoreboard"><div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${c}</div>${m}<ol class="score-list">${h}</ol></aside>`}function Mn(e){var n,a,o,s;const{night:t}=x();t&&((n=e.querySelector("[data-action=edit-cash]"))==null||n.addEventListener("click",()=>{var i;const l=X();if(!((i=l==null?void 0:l.players)!=null&&i.length)){b({name:"players"});return}Y=!0,$()}),(a=e.querySelector("[data-action=save-cash]"))==null||a.addEventListener("click",()=>{const l={};e.querySelectorAll("[data-cash-for]").forEach(i=>{l[i.dataset.cashFor]=i.value}),Rt(t,l),Y=!1,$()}),(o=e.querySelector("[data-action=clear-all]"))==null||o.addEventListener("click",()=>{confirm("Clear all players and amounts for this night?")&&(jt(t),Y=!1,$())}),(s=e.querySelector("[data-action=edit-player-names]"))==null||s.addEventListener("click",()=>{Y=!1,b({name:"players"})}))}function v(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function nt(){return`
      <div class="home-fx" aria-hidden="true">
        <div class="home-snow"></div>
        <div class="home-sparkle-layer" data-sparkle-layer></div>
      </div>`}function I(e,t,{showBack:n=!0,backLabel:a="Back",variant:o="festive",layoutClass:s="",hideTopbar:l=!1,showHomeButton:i=!1,scoreboardOptions:u={}}={}){const c=U(),m=c?c.label:"";if(o==="home")return`
    <div class="shell shell--home">
      ${nt()}
      <div class="home-stage">
        <header class="home-hero">
          <div class="home-hero__title-wrap">
            <h1 class="home-hero__title">The Jingle Jackpot</h1>
          </div>
        </header>
        <main class="main--home">${t}</main>
      </div>
    </div>
  `;const h=o!=="home";return`
    <div class="shell${h?" shell--home shell--festive-page":""}">
      ${h?nt():""}
      <div class="${h?"festive-page-inner":""}">
      ${h&&i?'<button type="button" class="festive-home btn btn--ghost" data-action="go-home">Home</button>':""}
      ${l?"":`
      <header class="topbar">
        <div class="topbar__titles">
          <h1 class="brand">${v(e)}</h1>
          ${m?`<p class="topbar__night">${v(m)}</p>`:""}
        </div>
        ${n?`<button type="button" class="btn btn--ghost" data-action="back">${v(a)}</button>`:""}
      </header>`}
      <div class="layout${s?` ${s}`:""}">
        <main class="main">${t}</main>
        ${x().night?kn({...u}):""}
      </div>
      </div>
    </div>
  `}function Gn(e){gt(e),jn(e)}function jn(e){var t;(t=e.querySelector("[data-action=go-home]"))==null||t.addEventListener("click",()=>{xe(),b({name:"home"})})}function at(){var t;const e=H(`
    ${I("",`
      <div class="home-menu">
        <p class="home-pick">Choose tonight's family showdown</p>
        <div class="night-btns">
          <button type="button" class="night-btn" data-night="1">
            <img
              class="night-btn__img"
              src="${encodeURI(tt[1])}"
              alt="${v(ot.label)}"
            />
          </button>
          <button type="button" class="night-btn" data-night="2">
            <img
              class="night-btn__img"
              src="${encodeURI(tt[2])}"
              alt="${v(rt.label)}"
            />
          </button>
        </div>
        <p class="footer-note footer-note--home"><button type="button" class="link-btn" data-action="reset-all">Reset all saved data</button></p>
      </div>
      `,{showBack:!1,variant:"home"})}
  `);return e.querySelectorAll("[data-night]").forEach(n=>{n.addEventListener("click",()=>{Mt(Number(n.dataset.night)),X().players.length?b({name:"menu"}):b({name:"players"})})}),(t=e.querySelector("[data-action=reset-all]"))==null||t.addEventListener("click",()=>{confirm("Clear all player names, scores, and progress for both nights?")&&(Ot(),b({name:"home"}))}),e}function Rn(e){const t=[],n=new Set;for(const a of e.split(/\r?\n/)){const o=a.trim();if(!o)continue;const s=o.toLowerCase();n.has(s)||(n.add(s),t.push(o))}return t}function qn(){const e=X(),{night:t}=x(),n=!!t,a=e.players.length?e.players.join(`
`):"",o=H(`
    ${I("Player names",`
      <p class="lede">One name per line. Use the ✏️ on <strong>Christmas Cash</strong> to edit amounts.</p>
      <label class="field">
        <span class="field__label">Players</span>
        <textarea class="textarea" rows="12" data-players-input placeholder="Alex&#10;Jamie&#10;...">${v(a)}</textarea>
      </label>
      <div class="actions">
        <button type="button" class="btn btn--primary" data-action="save-players">${n?"Save":"Save & continue"}</button>
      </div>
      `,{showBack:n,backLabel:"Game menu"})}
  `);return o.querySelector("[data-action=save-players]").addEventListener("click",()=>{const s=o.querySelector("[data-players-input]").value,l=Rn(s);if(!l.length){alert("Add at least one player name.");return}Gt(t,l),b({name:"menu"})}),K(o,()=>{n?b({name:"menu"}):Tt()}),o}function xn(){const e=U(),t=H(`
    ${I("",`
      <div class="card-grid card-grid--menu">
        ${e.games.map(n=>{const a=Sn(n.id);return a?`
          <button type="button" class="card card--game card--game-has-thumb" data-game="${n.id}">
            <img
              class="card__thumb"
              src="${v(encodeURI(a))}"
              alt="${v(n.name)}"
              loading="lazy"
              decoding="async"
            />
          </button>`:`
          <button type="button" class="card card--game" data-game="${n.id}">
            <span class="card__icon">${n.icon}</span>
            <span class="card__title">${v(n.name)}</span>
          </button>`}).join("")}
      </div>
      `,{showBack:!1,layoutClass:"layout--games",hideTopbar:!0,showHomeButton:!0})}
  `);return t.querySelectorAll("[data-game]").forEach(n=>{n.addEventListener("click",()=>{const a=n.dataset.game;b(a==="trivia"?{name:"trivia"}:a==="jar"?{name:"jar"}:a==="tune"?{name:"tune"}:a==="pictionary"?{name:"pictionary",step:"split"}:{name:"stub",game:"placeholder"})})}),t}function Ln(){var i,u;const e=U(),{night:t}=x();X();const n=qt(t),a=e.trivia,o=a[n],s=n>=a.length-1,l=H(`
    ${I("Christmas Trivia",`
      <div class="trivia-meta">
        <span class="pill">Question ${n+1} of ${a.length}</span>
        <span class="pill pill--cash">+${N(ue.triviaCorrect)} each correct</span>
      </div>
      <section class="trivia-card trivia-card--focus">
        <h2 class="trivia-q">${v(o.question)}</h2>
        ${ce?`<div class="trivia-answer"><span class="trivia-answer__label">Answer</span><p>${v(o.answer)}</p></div>`:'<button type="button" class="btn btn--primary btn--reveal" data-action="reveal">Reveal answer</button>'}
      </section>
      `,{backLabel:"Game menu",layoutClass:"layout--trivia",scoreboardOptions:ce?{triviaScoring:!0,triviaAwardedNames:ee}:{}})}
  `);return(i=l.querySelector("[data-action=reveal]"))==null||i.addEventListener("click",()=>{ce=!0,$()}),l.querySelectorAll(".score-row__check").forEach(c=>{c.addEventListener("change",()=>{const m=c.dataset.player;c.checked?ee.has(m)||(ne(t,m,ue.triviaCorrect),ee.add(m)):ee.has(m)&&(ne(t,m,-50),ee.delete(m)),$()})}),(u=l.querySelector("[data-action=trivia-next]"))==null||u.addEventListener("click",()=>{if(s){b({name:"menu"});return}xt(t,n+1),ce=!1,ee=new Set,$()}),K(l,()=>b({name:"menu"})),l}function Dn(){return 95+Math.floor(Math.random()*306)}function Bn(){var e;return((e=U())==null?void 0:e.jarCandy)==="kisses"?"kisses":"mms"}function Nn(e){return e==="kisses"?"Hershey&apos;s Kisses in the jar":"M&amp;Ms in the jar"}function Pn(){return Math.random()<.5?"jar-mm--red":"jar-mm--green"}function Fn(e){const t=document.createElement("span"),n=e??12+Math.floor(Math.random()*5);return t.className=`jar-mm ${Pn()}`,t.style.width=`${n}px`,t.style.height=`${n}px`,t.style.setProperty("--mm-size",`${n}px`),t}function Hn(){return Math.random()<.5?"jar-kiss--red":"jar-kiss--green"}function In(e){const t=document.createElement("span"),n=e??11+Math.floor(Math.random()*4),a=Math.round(n*1.32);t.className=`jar-kiss ${Hn()}`,t.style.width=`${n}px`,t.style.height=`${a}px`,t.style.setProperty("--kiss-w",`${n}px`);const o=document.createElement("span");return o.className="jar-kiss__foil",o.setAttribute("aria-hidden","true"),t.appendChild(o),t}function bt(e,t){return e==="kisses"?In(t):Fn(t)}function On(e){return e==="kisses"?`${Math.random()*56-28}deg`:`${Math.random()*360}deg`}function qe(e,t,n,a,o){const s=bt(t,o);return s.style.left=`${n}%`,s.style.bottom=`${a}%`,s.style.transform=`rotate(${On(t)})`,e.appendChild(s),s}function Fe(e,t=1,n="mms"){if(!e||(e.replaceChildren(),t<=.02))return;const a=n==="kisses"?11:13,o=26,s=Math.max(1,Math.ceil(o*Math.min(1,t))),l=n==="kisses"?10:11;for(let i=0;i<s;i++){const u=i%2===0?0:n==="kisses"?4.2:3.4;for(let c=0;c<a;c++){const m=6+u+c/(a-1)*78+(Math.random()-.5)*2.2;if(m<5||m>93)continue;const h=3+i/(o-1)*84;qe(e,n,m,h,l+i%3)}}if(t>=.55){const i=Math.floor(85*t);for(let u=0;u<i;u++){const c=18+Math.random()*62;qe(e,n,c,66+Math.random()*22,l+Math.floor(Math.random()*4))}}if(t>=.98)for(let i=0;i<38;i++)qe(e,n,22+Math.random()*54,84+Math.random()*10,l+Math.floor(Math.random()*3))}function Un(e,t,n){const{winners:a}=Le(e),o=se[t],s=a[t];if(s&&s!==n&&ne(e,s,-o),n){for(const l of[1,2,3])l!==t&&a[l]===n&&(Me(e,l,null),ne(e,n,-se[l]));s!==n&&ne(e,n,o),Me(e,t,n)}else Me(e,t,null)}function Wn(e,t,n,a){const o=e.querySelector("[data-jar-counter]"),s=e.querySelector("[data-jar-heap]"),l=e.querySelector("[data-jar-rain]"),i=e.querySelector(".jar-scene"),u=e.querySelector("[data-action=jar-reveal]");if(!o||!s||!l)return;J=!0,i==null||i.classList.add("jar-scene--filling"),u==null||u.setAttribute("disabled","disabled"),s.replaceChildren();const c=4e3,m=performance.now();let h=0;const d=n==="kisses"?52:46;let g=0,f=0;function j(){const w=bt(n,n==="kisses"?12:14);w.classList.add("jar-candy"),n==="kisses"&&w.classList.add("jar-candy--kiss"),w.style.left=`${12+Math.random()*76}%`,w.style.animationDuration=`${.5+Math.random()*.4}s`,w.style.animationDelay=`${Math.random()*.06}s`,l.appendChild(w),w.addEventListener("animationend",()=>w.remove())}function R(w){const _=w-m,T=Math.min(1,_/c);if(g=T<.94?(T/.94)**.92:1,_-h>=d&&(h=_,T<.9&&j()),s&&g-f>=.08&&(f=g,Fe(s,g,n)),T<.82)o.textContent=String(40+Math.floor(Math.random()*320)),o.classList.add("jar-counter--spin");else{const M=(T-.82)/.18;M<1?o.textContent=String(Math.floor(t*M+(1-M)*(t*.4+Math.random()*80))):(o.textContent=String(t),o.classList.remove("jar-counter--spin"))}T<1?requestAnimationFrame(R):(o.textContent=String(t),o.classList.remove("jar-counter--spin"),Fe(s,1,n),i==null||i.classList.remove("jar-scene--filling"),i==null||i.classList.add("jar-scene--done"),J=!1,a())}requestAnimationFrame(R)}function Vn(e){const{night:t}=x();e.querySelectorAll("[data-jar-place]").forEach(n=>{n.addEventListener("change",()=>{const a=Number(n.dataset.jarPlace),o=n.value.trim()||null;Un(t,a,o),$()})})}function Jn(){var l,i;const{night:e}=x(),t=Le(e),n=Bn(),a=t.revealed&&t.count!=null,o=a||J?t.count??"—":"???",s=H(`
    ${I("Guess the Jar",`
      <div class="jar-game">
        <div class="jar-scene jar-scene--${n}${a?" jar-scene--done":""}" data-jar-candy="${n}">
          <div class="jar-counter jar-counter--hero${J?" jar-counter--spin":""}" data-jar-counter aria-live="polite">${v(String(o))}</div>
          <p class="jar-counter-label">${Nn(n)}</p>
          <div class="jar-stage">
            <div class="jar-rain" data-jar-rain aria-hidden="true"></div>
            <figure class="jar-vessel">
              <div class="jar-glass">
                <div class="jar-heap" data-jar-heap aria-hidden="true"></div>
                <svg class="jar-silhouette" viewBox="0 0 200 254" aria-hidden="true" focusable="false">
                  <defs>
                    <clipPath id="jar-interior-clip" clipPathUnits="objectBoundingBox">
                      <path
                        transform="scale(0.005 0.003937)"
                        d="M 78 20 H 122 Q 128 20 130 27 V 35 Q 128 43 156 48 V 218 Q 156 250 100 254 Q 44 250 44 218 V 48 Q 72 43 70 35 V 27 Q 72 20 78 20 Z"
                      />
                    </clipPath>
                    <linearGradient id="jar-body-glass" x1="0.2" y1="0" x2="0.85" y2="1">
                      <stop offset="0%" stop-color="rgba(255,255,255,0.22)" />
                      <stop offset="55%" stop-color="rgba(210,235,255,0.1)" />
                      <stop offset="100%" stop-color="rgba(160,205,225,0.06)" />
                    </linearGradient>
                  </defs>
                  <path
                    class="jar-silhouette__glass"
                    d="M 78 20 H 122 Q 128 20 130 27 V 35 Q 128 43 156 48 V 218 Q 156 250 100 254 Q 44 250 44 218 V 48 Q 72 43 70 35 V 27 Q 72 20 78 20 Z"
                    fill="url(#jar-body-glass)"
                  />
                  <path
                    class="jar-silhouette__rim"
                    d="M 78 20 H 122 Q 128 20 130 27 V 32 H 70 V 27 Q 72 20 78 20 Z"
                    fill="rgba(255,255,255,0.1)"
                  />
                  <path
                    class="jar-silhouette__threads"
                    d="M 74 33 H 126"
                    fill="none"
                  />
                </svg>
                <div class="jar-lid" aria-hidden="true">
                  <span class="jar-lid__ridge" aria-hidden="true"></span>
                </div>
              </div>
            </figure>
          </div>
          ${a?'<button type="button" class="btn btn--ghost jar-again" data-action="jar-reset">Count again</button>':`<button type="button" class="btn btn--primary btn--big jar-how-many" data-action="jar-reveal" ${J?"disabled":""}>How many?</button>`}
        </div>
      </div>
      `,{backLabel:"Game menu",layoutClass:"layout--jar",scoreboardOptions:a?{jarScoring:!0,jarWinners:t.winners}:{}})}
  `);return a&&!J&&Fe(s.querySelector("[data-jar-heap]"),1,n),(l=s.querySelector("[data-action=jar-reveal]"))==null||l.addEventListener("click",()=>{if(J)return;const u=Dn();J=!0;const c=s.querySelector("[data-jar-counter]");c&&(c.textContent="···"),Wn(s,u,n,()=>{Lt(e,u),$()})}),(i=s.querySelector("[data-action=jar-reset]"))==null||i.addEventListener("click",()=>{if(!confirm("Start a new jar count? This clears the reveal and removes place prizes from scores."))return;const{winners:u}=Le(e);for(const c of[1,2,3]){const m=u[c];m&&ne(e,m,-se[c])}It(e),J=!1,$()}),a&&Vn(s),K(s,()=>b({name:"menu"})),s}function Kn(e){const t=[...e];for(let n=t.length-1;n>0;n--){const a=Math.floor(Math.random()*(n+1));[t[n],t[a]]=[t[a],t[n]]}return t}function yt(e){const t=Kn(e),n=Math.ceil(t.length/2);return{team1:t.slice(0,n),team2:t.slice(n)}}function vt(e){const t=(n,a,o)=>`
    <article class="tune-team tune-team--${o}">
      <h3 class="tune-team__title">${n}</h3>
      <p class="tune-team__count">${a.length} player${a.length===1?"":"s"}</p>
      <ul class="tune-team__list">
        ${a.map(s=>`<li>${v(s)}</li>`).join("")}
      </ul>
    </article>`;return`
    <div class="tune-teams">
      ${t("Team 1",e.team1,"one")}
      ${t("Team 2",e.team2,"two")}
    </div>`}function wt(){var e;return((e=U())==null?void 0:e.tuneSongs)??[]}function zn(e){const t=Dt(e),n=t.team1,a=t.team2;return n>a?{headline:"Team 1 wins!",detail:`Team 1 ${N(n)} · Team 2 ${N(a)} from this game`}:a>n?{headline:"Team 2 wins!",detail:`Team 1 ${N(n)} · Team 2 ${N(a)} from this game`}:{headline:"It's a tie!",detail:`Each team earned ${N(n)} from this game`}}function Qn(){var R,w,_,T,M,W,re;const{night:e}=x(),t=Ee(e),n=wt(),a=De(e),o=n.length===0||a.songIndex>=n.length,s=o?0:a.songIndex,l=o?null:n[s],i=a.notesRevealed,u=i>0?Ne(i):"—",c=o?zn(e):null,m=o?`
      <section class="panel tune-play tune-play--done">
        <h2 class="panel__title">Name That Tune — complete!</h2>
        <p class="tune-winner__headline">${v(c.headline)}</p>
        <p class="lede tune-winner__detail">${v(c.detail)}</p>
        <button type="button" class="btn btn--primary btn--big" data-action="tune-menu">Game menu</button>
      </section>`:`
      <section class="panel tune-play tune-play--active">
        <div class="tune-play__meta">
          <span class="pill">Song ${s+1} of ${n.length}</span>
          <span class="pill pill--cash">Notes played: ${i}</span>
          <span class="pill pill--cash">Prize: ${i?N(u):"—"} each</span>
        </div>
        <div class="tune-hint">
          <span class="tune-hint__label">Hint</span>
          <p class="tune-hint__text">${v(l.hint)}</p>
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
                value="${i||1}"
                data-tune-count
              />
              <button type="button" class="btn btn--primary" data-action="tune-play">Play</button>
            </div>
          </label>
          <div class="tune-play__row tune-play__extras">
            <button type="button" class="btn btn--secondary" data-action="tune-plus" ${i>=10?"disabled":""}>
              +1 note
            </button>
            <button type="button" class="btn btn--ghost" data-action="tune-replay" ${i<1?"disabled":""}>
              Replay notes
            </button>
          </div>
          <p class="muted tune-play__help">After a wrong guess, tap <strong>+1 note</strong> for the other team, then replay if needed. Award the winner on the <strong>Christmas Cash</strong> panel.</p>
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
      </section>`,h=H(`
    ${I("Name That Tune",m,{backLabel:"Game menu",layoutClass:"layout--tune",scoreboardOptions:{tuneTeamBoard:!0,tuneScoring:!o}})}
  `),d=l,g=()=>{const S=h.querySelector("[data-tune-count]"),q=Number(S==null?void 0:S.value);return Number.isFinite(q)?Math.max(1,Math.min(10,Math.floor(q))):0},f=async(S,q)=>{Ve();const z=await dt(e,s);await Be(z,d.notes,S,q)};(R=h.querySelector("[data-action=tune-play]"))==null||R.addEventListener("click",async()=>{if(!d)return;const S=h.querySelector("[data-action=tune-play]");if(S!=null&&S.disabled)return;const q=g();Ke(e,q),S&&(S.disabled=!0);try{await f(q)}finally{S&&(S.disabled=!1),$()}}),(w=h.querySelector("[data-action=tune-plus]"))==null||w.addEventListener("click",async()=>{if(!d)return;const S=Math.min(10,i+1||1);Ke(e,S);const q=h.querySelector("[data-tune-count]");q&&(q.value=String(S)),await f(S,{onlyLatest:!0}),$()}),(_=h.querySelector("[data-action=tune-replay]"))==null||_.addEventListener("click",async()=>{!d||i<1||await f(i)}),(T=h.querySelector("[data-action=tune-record-go]"))==null||T.addEventListener("click",()=>{Pe=s,D=[],F=[],P=null,L=!1,V="",Ce=-1,b({name:"tune",step:"record"})});const j=S=>{if(!d)return;const q=De(e).notesRevealed;if(q<1)return;const z=Ne(q);if(z<1)return;const y=S===1?t.team1:t.team2;if(y.length){for(const C of y)ne(e,C,z);Bt(e,S,z,y.length),ze(e),$()}};return h.querySelectorAll("[data-action=tune-win]").forEach(S=>{S.addEventListener("click",q=>{q.preventDefault(),!S.disabled&&j(Number(S.dataset.team))})}),(M=h.querySelector("[data-action=tune-skip]"))==null||M.addEventListener("click",()=>{ze(e),$()}),(W=h.querySelector("[data-action=tune-menu]"))==null||W.addEventListener("click",()=>{b({name:"menu"})}),(re=h.querySelector("[data-action=tune-teams]"))==null||re.addEventListener("click",()=>{b({name:"tune",step:"split"})}),K(h,()=>b({name:"menu"})),h}function Yn(){var j,R,w,_,T,M,W,re,S,q,z;_e();const{night:e}=x(),t=wt(),n=Math.min(Math.max(0,Pe),Math.max(0,t.length-1)),a=t[n],o=He(e,n),s=(j=o==null?void 0:o.notes)!=null&&j.length?sn(o.notes):(R=a==null?void 0:a.notes)!=null&&R.length?a.notes.map(y=>We(y.freq)).join(" "):"";Ce!==n&&(V="",Ce=n),!V.trim()&&s&&(V=s);const l=ve(V);!l.error&&l.notes.length&&(D=l.notes.slice(0,10));const i=D.length,u=l.error,c=we(),m=L?`Listening… <strong>${F.length}</strong> / ${i} (hold space each note)`:c?P?"Preview ready — tap <strong>Save clip</strong> when it sounds right.":"Rhythm captured — <strong>Preview</strong> (optional), then <strong>Save clip</strong>.":u?`Fix notes: ${v(u)} (use names like E4, F#4, Bb3)`:i?`Type your notes, then <strong>Start tapping</strong>: hold space for each note (${i} total), release between notes.`:"Enter note names above (e.g. E4 G4 C5), up to 10 notes.",h=`
    <section class="panel tune-record">
      <h2 class="panel__title">Record song clips (temp)</h2>
      <p class="lede">Type the notes, hold space for how long each note lasts, release between notes, preview, then save.</p>
      <label class="field tune-field">
        <span class="field__label">Song</span>
        <select class="tune-pick__select" data-tune-record-song>
          ${t.map((y,C)=>`<option value="${C}" ${C===n?"selected":""}>${C+1}. ${v(y.title)}</option>`).join("")}
        </select>
      </label>
      <label class="field tune-field">
        <span class="field__label">Notes (e.g. E4 E4 G4 C4)</span>
        <textarea class="textarea tune-record__notes" rows="4" data-tune-note-text>${v(V)}</textarea>
      </label>
      <div class="tune-record__actions">
        <button
          type="button"
          class="btn btn--primary tune-record__tap-start"
          data-action="tune-tap-start"
          ${!D.length||L||u?"disabled":""}
        >
          ${L?"Recording rhythm…":"Start tapping (spacebar)"}
        </button>
      </div>
      <p class="tune-record__status${L?" tune-record__status--live":""}" data-tune-tap-status>${m}</p>
      <div class="tune-record__actions">
        <button type="button" class="btn btn--secondary" data-action="tune-preview-draft" ${c?"":"disabled"}>
          Preview
        </button>
        <button type="button" class="btn btn--primary" data-action="tune-save-clip" ${c?"":"disabled"}>
          Save clip
        </button>
        <button type="button" class="btn btn--ghost" data-action="tune-preview-saved" ${Se(o)?"":"disabled"}>
          Preview saved clip
        </button>
        <button type="button" class="btn btn--ghost" data-action="tune-clip-clear" ${Se(o)?"":"disabled"}>
          Clear saved clip
        </button>
      </div>
      ${Se(o)?'<p class="pill pill--cash">Saved clip for this song ✓</p>':'<p class="muted">No clip saved yet for this song.</p>'}
      <div class="tune-record__footer">
        <button type="button" class="btn btn--ghost" data-action="tune-record-done">Back to game</button>
        <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
      </div>
    </section>`,d=H(`
    ${I("Record clips",h,{backLabel:"Game menu",layoutClass:"layout--tune"})}
  `),g=()=>{var B;const y=((B=d.querySelector("[data-tune-note-text]"))==null?void 0:B.value)??"";V=y;const{notes:C,error:A}=ve(y);return A||(D=C.slice(0,10),null)},f=()=>{var Je;const y=((Je=d.querySelector("[data-tune-note-text]"))==null?void 0:Je.value)??"",{notes:C,error:A}=ve(y),B=d.querySelector("[data-action=tune-tap-start]");B&&(B.disabled=!C.length||!!A||L);const ie=d.querySelector("[data-tune-tap-status]");ie&&!L&&!we()&&(A?ie.innerHTML=`Fix notes: ${v(A)} (use names like E4, F#4, Bb3)`:C.length&&(ie.innerHTML=`${C.length} note(s) ready — <strong>Start tapping</strong>, then hold space for each note.`))};return(w=d.querySelector("[data-tune-note-text]"))==null||w.addEventListener("input",()=>{var B;if(L)return;const y=((B=d.querySelector("[data-tune-note-text]"))==null?void 0:B.value)??"";V=y;const{notes:C,error:A}=ve(y);!A&&C.length?(D=C.slice(0,10),F=[],P=null):A&&(D=[]),f()}),(_=d.querySelector("[data-tune-record-song]"))==null||_.addEventListener("change",y=>{Pe=Number(y.target.value),D=[],F=[],P=null,L=!1,V="",Ce=-1,$()}),(T=d.querySelector("[data-action=tune-tap-start]"))==null||T.addEventListener("click",()=>{if(L)return;const y=g();if(y){alert(y);return}if(!D.length){alert("Enter at least one note.");return}F=[],P=null,L=!0,$()}),(M=d.querySelector("[data-action=tune-preview-draft]"))==null||M.addEventListener("click",async()=>{const y=g();if(y){alert(y);return}if(!we()){alert("Finish tapping the rhythm first.");return}const C=Xe(D,F),A=d.querySelector("[data-action=tune-preview-draft]");A&&(A.disabled=!0);try{const B=await et(C);P={notes:C,audioDataUrl:B},await Be(P,C,Math.min(10,C.length)),$()}catch{alert("Could not preview clip."),A&&(A.disabled=!1)}}),(W=d.querySelector("[data-action=tune-save-clip]"))==null||W.addEventListener("click",async()=>{const y=g();if(y){alert(y);return}if(!we()){alert("Finish the rhythm first (hold space for each note).");return}const C=d.querySelector("[data-action=tune-save-clip]");C&&(C.disabled=!0);let A=P;if(!(A!=null&&A.audioDataUrl)){const B=Xe(D,F);try{const ie=await et(B);A={notes:B,audioDataUrl:ie},P=A}catch{alert("Could not bake the clip."),C&&(C.disabled=!1);return}}try{await Kt(e,n,A),P=null,$()}catch{alert("Could not save the clip. Try again."),C&&(C.disabled=!1)}}),(re=d.querySelector("[data-action=tune-preview-saved]"))==null||re.addEventListener("click",async()=>{const y=await dt(e,n);y!=null&&y.audioDataUrl&&await Be(y,[],Math.min(10,y.notes.length))}),(S=d.querySelector("[data-action=tune-clip-clear]"))==null||S.addEventListener("click",async()=>{await zt(e,n),$()}),(q=d.querySelector("[data-action=tune-record-done]"))==null||q.addEventListener("click",()=>{Te(),b({name:"tune",step:"play"})}),(z=d.querySelector("[data-action=tune-menu]"))==null||z.addEventListener("click",()=>{Te(),b({name:"menu"})}),K(d,()=>{Te(),b({name:"menu"})}),L&&Cn(d),d}function Zn(){var u,c;const e=k.step??"split";if(e==="record")return Yn();if(e==="play")return Qn();const{night:t}=x(),n=X(),a=(n==null?void 0:n.players)??[],o=Ee(t),s=o.team1.length+o.team2.length>0,l=a.length<2?`
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Add at least two players on the game menu before splitting teams.</p>
      </section>`:`
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Randomly divide everyone into two teams as evenly as possible.</p>
        ${s?"":`<div class="tune-split__actions">
          <button type="button" class="btn btn--primary btn--big" data-action="tune-split">Random split</button>
        </div>
        <p class="muted tune-split__hint">Tap <strong>Random split</strong> to deal players into teams.</p>`}
        ${s?vt(o):""}
        ${s?`<div class="tune-split__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-split">Split again</button>
          <button type="button" class="btn btn--primary" data-action="tune-start">Start the game</button>
        </div>`:""}
      </section>`,i=H(`
    ${I("Name That Tune",l,{backLabel:"Game menu",layoutClass:"layout--tune",scoreboardOptions:s?{tuneTeamBoard:!0}:{}})}
  `);return(u=i.querySelector("[data-action=tune-split]"))==null||u.addEventListener("click",()=>{const m=yt(a);lt(t,m.team1,m.team2),$()}),(c=i.querySelector("[data-action=tune-start]"))==null||c.addEventListener("click",()=>{Pt(t),b({name:"tune",step:"play"})}),K(i,()=>b({name:"menu"})),i}function St(e,t){return t!=null&&t.length?`
        <div class="stub-payouts">
          <h3 class="stub-payouts__title">${v(e)}</h3>
          <ul class="stub-payouts__list">
            ${t.map(n=>`
            <li>
              <span class="stub-payouts__rounds">${v(n.label)}</span>
              <span class="stub-payouts__amount">${N(n.amount)}</span>
            </li>`).join("")}
          </ul>
        </div>`:""}function Ct(e,{extraHtml:t="",scoreHint:n="When teams earn Christmas Cash, add it with the ✏️ on the scoreboard."}={}){return`
      <div class="stub stub--rules">
        <ol class="stub-rules">
          ${e.map(a=>`<li>${v(a)}</li>`).join("")}
        </ol>
        ${t}
        <p class="lede stub__score-hint">${v(n)}</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </div>`}function st(e){return{backLabel:"Game menu",layoutClass:e?"layout--tune":void 0,scoreboardOptions:e?{tuneTeamBoard:!0}:{}}}function Xn(){var h,d,g,f,j,R,w;const e=k.step??"split",{night:t}=x(),n=X(),a=(n==null?void 0:n.players)??[],o=Ee(t),s=o.team1.length+o.team2.length>0,l=((h=U())==null?void 0:h.pictionaryGameRules)??[],i=(g=(d=U())==null?void 0:d.games)==null?void 0:g.find(_=>_.id==="pictionary"),u=(i==null?void 0:i.name)??"Christmas Pictionary";if(e==="rules"){const _=((f=U())==null?void 0:f.pictionaryTeamCash)??[],T=Ct(l,{extraHtml:St("Christmas Cash (for everyone on the team)",_)}),M=H(`
      ${I(u,T,st(s))}
    `);return(j=M.querySelector("[data-action=menu]"))==null||j.addEventListener("click",()=>b({name:"menu"})),K(M,()=>b({name:"pictionary",step:"split"})),M}const c=a.length<2?`
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Add at least two players on the game menu before splitting teams.</p>
      </section>`:`
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Randomly divide everyone into two teams as evenly as possible.</p>
        ${s?"":`<div class="tune-split__actions">
          <button type="button" class="btn btn--primary btn--big" data-action="pictionary-split">Random split</button>
        </div>
        <p class="muted tune-split__hint">Tap <strong>Random split</strong> to deal players into teams.</p>`}
        ${s?vt(o):""}
        ${s?`<div class="tune-split__footer">
          <button type="button" class="btn btn--ghost" data-action="pictionary-split">Split again</button>
          <button type="button" class="btn btn--primary" data-action="pictionary-rules">Continue</button>
        </div>`:""}
      </section>`,m=H(`
    ${I(u,c,st(s))}
  `);return(R=m.querySelector("[data-action=pictionary-split]"))==null||R.addEventListener("click",()=>{const _=yt(a);lt(t,_.team1,_.team2),$()}),(w=m.querySelector("[data-action=pictionary-rules]"))==null||w.addEventListener("click",()=>{b({name:"pictionary",step:"rules"})}),K(m,()=>b({name:"menu"})),m}function ea(){var s,l,i,u;let t={jar:"Guess the Jar",tune:"Name That Tune"}[k.game]??"Coming soon";if(k.game==="placeholder"){const c=(l=(s=U())==null?void 0:s.games)==null?void 0:l.find(m=>m.id==="placeholder");t=(c==null?void 0:c.name)??"Headbandz"}const n=((i=U())==null?void 0:i.mysteryGameRules)??[],a=k.game==="placeholder"?Ct(n,{extraHtml:St("Christmas Cash if you guess right",wn.map(c=>({label:`Rounds ${c.rounds}`,amount:c.amount}))),scoreHint:"When someone guesses right, add their Christmas Cash with the ✏️ on the scoreboard."}):`
      <div class="stub">
        <p class="stub__icon">🚧</p>
        <p class="lede">We will build this screen next. Scores still show on the right.</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </div>
      `,o=H(`
    ${I(t,a,{backLabel:"Game menu"})}
  `);return(u=o.querySelector("[data-action=menu]"))==null||u.addEventListener("click",()=>b({name:"menu"})),K(o,()=>b({name:"menu"})),o}function K(e,t){var n;(n=e.querySelector("[data-action=back]"))==null||n.addEventListener("click",()=>{t?t():Tt()})}function Tt(){k.name==="players"?x().night?b({name:"menu"}):(xe(),b({name:"home"})):k.name==="menu"?(xe(),b({name:"home"})):k.name==="tune"&&k.step==="record"?(Te(),b({name:"tune",step:"play"})):k.name==="pictionary"&&k.step==="rules"?b({name:"pictionary",step:"split"}):(k.name==="trivia"||k.name==="stub"||k.name==="jar"||k.name==="tune"||k.name==="pictionary")&&b({name:"menu"})}function $(){const e=document.getElementById("app");e.innerHTML="";let t;switch(k.name){case"home":t=at();break;case"players":t=qn();break;case"menu":t=xn();break;case"trivia":t=Ln();break;case"jar":t=Jn();break;case"tune":t=Zn();break;case"stub":t=ea();break;case"pictionary":t=Xn();break;default:t=at()}e.append(t),k.name==="home"?gt(t):(Gn(t),Mn(t))}function ta(){const{night:e}=x();e&&(k=X().players.length?{name:"menu"}:{name:"players"}),Qt().then(()=>Zt()).then(()=>Xt()).catch(()=>{}),$()}ta();
