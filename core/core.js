/* FreeGames core: one shell for every game. It builds the top bar, the menu (modes, computer level, players),
   the Settings sheet, the stats Dashboard, the result popup, sounds, vibration and saved data.
   A game only draws its board into FG.stage and calls FG.end(...) when a game is over. Full API: core/CLAUDE.md */
(()=>{
const $=(s,r=document)=>r.querySelector(s), el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ICON={
 back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
 home:'<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7M6 10v9h12v-9"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
 chart:'<svg viewBox="0 0 24 24"><path d="M5 20V11M12 20V5M19 20v-6"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
const THEMES=[['reef','Reef'],['space','Space'],['forest','Forest'],['candy','Candy']];
const LEVELS=[['easy','Easy'],['medium','Medium'],['hard','Hard']];
const BASE_SETTINGS=[
 {id:'theme',label:'Theme',options:THEMES,default:'reef'},
 {id:'sound',label:'Sound',options:[['on','On'],['off','Off']],default:'on'},
 {id:'volume',label:'Volume',options:[['0.3','Low'],['0.6','Mid'],['1','High']],default:'0.6'},
 {id:'vibrate',label:'Vibration',options:[['on','On'],['off','Off']],default:'on'},
 {id:'speed',label:'Computer speed',options:[['slow','Slow'],['normal','Normal'],['fast','Fast']],default:'normal'},
 {id:'hints',label:'Show hints',options:[['on','On'],['off','Off']],default:'on'}];
const NAT=window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins:{};
let cfg,K,settings={},stats,menuSel={},current=null,startedAt=0,leaveGuard=true,listeners={settings:[]};
const store={get(k,d){try{const v=localStorage.getItem(K+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem(K+k,JSON.stringify(v))}catch(e){}}};

/* ---------- sound (Web Audio, no files) ---------- */
let ac;function audio(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state==='suspended')ac.resume();return ac}
function tone(f,d,type='sine',vol=.25,when=0,slide=0){const a=audio();if(!a)return;const t=a.currentTime+when,o=a.createOscillator(),g=a.createGain();
 o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d);
 const v=vol*(+settings.volume||.6);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
 o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)}
function noise(d,vol=.2,when=0,hp=800){const a=audio();if(!a)return;const t=a.currentTime+when,b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),ch=b.getChannelData(0);
 for(let i=0;i<ch.length;i++)ch[i]=(Math.random()*2-1)*(1-i/ch.length);const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();
 f.type='highpass';f.frequency.value=hp;g.gain.value=vol*(+settings.volume||.6);s.buffer=b;s.connect(f).connect(g).connect(a.destination);s.start(t)}
const SFX={
 tap:()=>tone(660,.06,'triangle',.15),
 move:()=>tone(520,.08,'triangle',.2,0,80),
 place:()=>{tone(300,.1,'sine',.3,0,-120);noise(.05,.08)},
 capture:()=>{tone(420,.12,'square',.12,0,-200);noise(.12,.15,0,1500)},
 roll:()=>{for(let i=0;i<5;i++)noise(.04,.18,i*.06,2500)},
 pop:()=>tone(880,.08,'sine',.22,0,300),
 error:()=>tone(180,.18,'sawtooth',.12),
 win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,'triangle',.25,i*.11)),
 lose:()=>[392,330,262].forEach((f,i)=>tone(f,.28,'triangle',.22,i*.15)),
 draw:()=>[440,440].forEach((f,i)=>tone(f,.18,'triangle',.2,i*.16)),
 tick:()=>tone(1200,.03,'square',.06)};
function sfx(k){if(settings.sound!=='off'&&SFX[k])try{SFX[k]()}catch(e){}}
function buzz(ms=20){if(settings.vibrate==='off')return;if(NAT.Haptics)NAT.Haptics.vibrate({duration:ms}).catch(()=>{});else if(navigator.vibrate)navigator.vibrate(ms)}

/* ---------- stats ---------- */
function blankStats(){return{modes:{},recent:[],time:0}}
function record(r){const m=stats.modes[r.key]||(stats.modes[r.key]={name:r.name,played:0,won:0,lost:0,drawn:0,streak:0,bestStreak:0,best:null,bestLow:null});
 m.name=r.name;m.played++;if(r.outcome==='win'){m.won++;m.streak++;m.bestStreak=Math.max(m.bestStreak,m.streak)}else if(r.outcome==='loss'){m.lost++;m.streak=0}else if(r.outcome==='draw')m.drawn++;
 if(typeof r.score==='number'){m.best=m.best==null?r.score:Math.max(m.best,r.score);m.bestLow=m.bestLow==null?r.score:Math.min(m.bestLow,r.score)}
 stats.time+=r.secs;stats.recent.unshift({k:r.name,o:r.outcome,s:r.score,t:Date.now(),d:r.detail||''});stats.recent.length=Math.min(stats.recent.length,12);store.set('stats',stats)}

/* ---------- DOM ---------- */
let app,top,titleEl,backBtn,menuS,gameS,dashS,statusEl,stage,setSheet,modal,dashBtn,setBtn;
function build(){
 document.documentElement.dataset.theme=settings.theme;
 app=el('div','fg-app');document.body.prepend(app);
 top=el('div','fg-top');backBtn=el('button','fg-ib wide');titleEl=el('h1');dashBtn=el('button','fg-ib',ICON.chart);setBtn=el('button','fg-ib',ICON.gear);
 dashBtn.setAttribute('aria-label','Dashboard');setBtn.setAttribute('aria-label','Settings');top.append(backBtn,titleEl,dashBtn,setBtn);app.append(top);
 menuS=el('section','fg-screen');gameS=el('section','fg-screen');dashS=el('section','fg-screen fg-dash');gameS.hidden=dashS.hidden=true;
 statusEl=el('div','fg-status');statusEl.setAttribute('aria-live','polite');stage=el('div','fg-stage');gameS.append(statusEl,stage);app.append(menuS,gameS,dashS);
 setSheet=el('div','fg-sheet');setSheet.hidden=true;setSheet.innerHTML='<div role="dialog" aria-label="Settings"></div>';document.body.append(setSheet);
 modal=el('div','fg-modal');modal.hidden=true;modal.innerHTML='<div role="dialog"></div>';document.body.append(modal);
 backBtn.onclick=back;dashBtn.onclick=()=>{sfx('tap');showDash()};setBtn.onclick=()=>{sfx('tap');openSettings()};
 setSheet.onclick=e=>{if(e.target===setSheet)closeSettings()};
 addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();back()}});
 if(NAT.App)NAT.App.addListener('backButton',back);
 renderMenu();showMenu();
}
function setTop(mode){ // mode: menu | game | dash
 const hub=mode==='menu';backBtn.innerHTML=(hub?ICON.home:ICON.back)+'<span>'+(hub?'All games':'Menu')+'</span>';
 titleEl.textContent=mode==='dash'?'Dashboard':mode==='game'&&current?current.modeName:'';dashBtn.hidden=mode==='dash'}
function show(s){[menuS,gameS,dashS].forEach(x=>x.hidden=x!==s);scrollTo(0,0)}
function stopGame(){if(current&&!current.stopped&&cfg.stop){current.stopped=true;try{cfg.stop(current)}catch(e){console.error(e)}}}
function showMenu(){stopGame();current=null;modal.hidden=true;show(menuS);setTop("menu")}
function back(){
 if(!modal.hidden&&modal.dataset.closable){closeModal();return}
 if(!setSheet.hidden){closeSettings();return}
 if(!dashS.hidden){current?(show(gameS),setTop('game')):showMenu();return}
 if(!gameS.hidden){if(current&&!current.over&&leaveGuard)confirmLeave();else leaveGame();return}
 sfx('tap');if(NAT.App&&!window.FG_HUB_LINK)NAT.App.minimizeApp();else location.href='../index.html'}
function confirmLeave(){openModal('Leave this game?','Your progress in this game will be lost.',[['Stay',closeModal],['Leave',()=>{closeModal();leaveGame()},true]],true)}
function leaveGame(){showMenu()}

function renderMenu(){
 const lv=cfg.modes.some(m=>m.cpu);menuSel.level=menuSel.level||store.get('level','medium');
 menuS.innerHTML='';const brand=el('div','fg-brand',`<div class="fg-logo">${cfg.logo||''}</div><h2>${esc(cfg.name)}</h2><p>${esc(cfg.tagline||'')}</p>`);menuS.append(brand);
 if(lv){const f=el('div','fg-field',`<span>${esc(cfg.levelLabel||'Computer')}</span>`),seg=segment(LEVELS,menuSel.level,v=>{menuSel.level=v;store.set('level',v)});seg.setAttribute('aria-label',cfg.levelLabel||'Computer level');f.append(seg);menuS.append(f)}
 cfg.modes.forEach((m,i)=>{
  if(m.players){const key='players-'+m.id;menuSel[key]=menuSel[key]||store.get(key,m.players[0]);}
  const b=el('button','fg-mode'+(i===0?' hot':''),`<b>${esc(m.name)}${m.badge?`<span class="fg-tag">${esc(m.badge)}</span>`:''}</b><small>${esc(m.desc||'')}</small>`);
  b.onclick=()=>start(m.id);menuS.append(b);
  if(m.players&&m.players[1]>m.players[0]){const f=el('div','fg-field',`<span>${esc(m.name)}: players</span>`),opts=[];for(let n=m.players[0];n<=m.players[1];n++)opts.push([n,String(n)]);
   f.append(segment(opts,menuSel['players-'+m.id],v=>{menuSel['players-'+m.id]=+v;store.set('players-'+m.id,+v)}));menuS.append(f)}});
 if(cfg.rules){const d=el('details','fg-how',`<summary>How to play</summary>${cfg.rules}`);menuS.append(d)}
}
function segment(opts,cur,on){const s=el('div','fg-seg');s.setAttribute('role','group');opts.forEach(([v,l])=>{const b=el('button',null,esc(l));b.setAttribute('aria-pressed',String(v)===String(cur));
 b.onclick=()=>{sfx('tap');[...s.children].forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');on(v)};s.append(b)});return s}

/* ---------- game flow ---------- */
function start(modeId,extra){
 const m=cfg.modes.find(x=>x.id===modeId)||cfg.modes[0];audio();sfx('tap');
 stopGame();modal.hidden=true;
 current={mode:m.id,modeName:m.name,cpu:!!m.cpu,level:m.cpu?menuSel.level:null,players:m.players?(menuSel['players-'+m.id]||m.players[0]):null,
  settings:{...settings},stage,over:false,...(extra||{})};
 stage.innerHTML='';statusEl.innerHTML='';show(gameS);setTop('game');startedAt=Date.now();
 try{cfg.start(current)}catch(e){console.error(e);statusEl.textContent='Something went wrong starting this mode.'}
 return current}
function end(r={}){
 if(!current||current.over)return;current.over=true;const o=r.outcome||'done',secs=Math.round((Date.now()-startedAt)/1000);
 const key=current.mode+(current.level?'-'+current.level:'')+(current.players?'-'+current.players+'p':''),
  name=current.modeName+(current.level?' ('+cap(current.level)+')':'')+(current.players?' · '+current.players+'p':'');
 if(r.record!==false)record({key,name,outcome:o,score:r.score,secs,detail:r.detail});
 const title=r.title||({win:'You win!',loss:'You lose',draw:"It's a draw",done:'Well done!'})[o];
 sfx(o==='loss'?'lose':o==='draw'?'draw':'win');buzz(o==='loss'?120:60);if(o==='win'||o==='done')confetti();
 const m=stats.modes[key],extraLine=r.score!=null?`<br>Score <b>${r.score}</b>${m&&m.best!=null&&cfg.scoreLow!==true?` · best <b>${m.best}</b>`:''}${m&&m.bestLow!=null&&cfg.scoreLow===true?` · best <b>${m.bestLow}</b>`:''}`:'';
 setTimeout(()=>openModal(title,(r.text?esc(r.text):'')+extraLine,[['Menu',()=>{closeModal();showMenu()}],['Play again',()=>{closeModal();start(current.mode)},true]]),r.delay??600)}
const cap=s=>s[0].toUpperCase()+s.slice(1);

/* ---------- modal / toast / confetti ---------- */
function openModal(title,html,buttons,closable){const d=modal.firstChild;d.innerHTML=`<h3>${esc(title)}</h3><p>${html||''}</p><div class="fg-row"></div>`;
 buttons.forEach(([l,fn,hot])=>{const b=el('button','fg-btn'+(hot?' hot':''),esc(l));b.onclick=()=>{sfx('tap');fn()};d.lastChild.append(b)});
 modal.dataset.closable=closable?'1':'';modal.hidden=false;d.querySelector('.hot')?.focus()}
function closeModal(){modal.hidden=true}
let toastT;function toast(t,ms=1600){let e=$('.fg-toast');if(!e){e=el('div','fg-toast');document.body.append(e)}e.textContent=t;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,ms)}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=el('div','fg-confetti'),cols=['var(--p1)','var(--p2)','var(--p3)','var(--p4)','var(--gold)'];
 for(let i=0;i<40;i++){const p=el('i');p.style.cssText=`left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${Math.random()*.5}s;animation-duration:${1.2+Math.random()}s`;c.append(p)}
 document.body.append(c);setTimeout(()=>c.remove(),2600)}

/* ---------- settings ---------- */
function allSettings(){return[...BASE_SETTINGS.filter(s=>!(s.id==='speed'&&(cfg.levelLabel||!cfg.modes.some(m=>m.cpu)))&&!(s.id==='hints'&&cfg.hints===false)),...(cfg.settings||[])]}
function openSettings(){const d=setSheet.firstChild;d.innerHTML='<h3>Settings</h3>';const x=el('button','fg-ib',ICON.x);x.setAttribute('aria-label','Close');x.onclick=closeSettings;d.firstChild.append(x);
 allSettings().forEach(s=>{const f=el('div','fg-field',`<span>${esc(s.label)}</span>`);f.append(segment(s.options,settings[s.id],v=>{settings[s.id]=v;store.set('settings',settings);applySettings(s.id)}));d.append(f)});
 const reset=el('button','fg-btn','Reset stats');reset.style.marginTop='8px';let armed=0;
 reset.onclick=()=>{if(!armed){armed=1;reset.textContent='Tap again to reset';setTimeout(()=>{armed=0;reset.textContent='Reset stats'},2500);return}stats=blankStats();store.set('stats',stats);reset.textContent='Stats reset';toast('Stats reset')};
 d.append(reset);setSheet.hidden=false;x.focus()}
function closeSettings(){setSheet.hidden=true}
function applySettings(id){document.documentElement.dataset.theme=settings.theme;const meta=$('meta[name=theme-color]');if(meta)meta.content=getComputedStyle(document.documentElement).getPropertyValue('--bg2').trim();
 if(current)current.settings={...settings};listeners.settings.forEach(f=>{try{f(id,settings)}catch(e){console.error(e)}})}

/* ---------- dashboard ---------- */
function showDash(){const rows=Object.values(stats.modes),T=rows.reduce((a,m)=>(a.p+=m.played,a.w+=m.won,a.l+=m.lost,a.d+=m.drawn,a.s=Math.max(a.s,m.bestStreak),a),{p:0,w:0,l:0,d:0,s:0});
 const decided=T.w+T.l,rate=decided?Math.round(T.w/decided*100)+'%':'–',mins=Math.round(stats.time/60);
 const hasScore=rows.some(m=>m.best!=null);
 dashS.innerHTML=`<div class="fg-tiles"><div class="fg-tile"><b>${T.p}</b><span>games played</span></div><div class="fg-tile"><b>${T.w}</b><span>won</span></div>
 <div class="fg-tile"><b>${rate}</b><span>win rate</span></div><div class="fg-tile"><b>${T.s}</b><span>best streak</span></div><div class="fg-tile"><b>${mins<60?mins+'m':Math.floor(mins/60)+'h '+mins%60+'m'}</b><span>time played</span></div></div>
 <h4>By mode</h4>${rows.length?`<table class="fg-table"><tr><th>Mode</th><th>Played</th><th>Won</th><th>Lost</th><th>Draw</th>${hasScore?'<th>Best</th>':''}</tr>${rows.map(m=>`<tr><td>${esc(m.name)}</td><td>${m.played}</td><td>${m.won}</td><td>${m.lost}</td><td>${m.drawn}</td>${hasScore?`<td>${m.best==null?'–':cfg.scoreLow?m.bestLow:m.best}</td>`:''}</tr>`).join('')}</table>`:'<p class="fg-empty">Play a game and your stats show up here.</p>'}
 <h4>Recent games</h4>${stats.recent.length?`<ul class="fg-recent">${stats.recent.map(r=>`<li><span>${esc(r.k)}${r.d?' · '+esc(r.d):''}</span><span class="${r.o==='win'||r.o==='done'?'w':r.o==='loss'?'l':'d'}">${({win:'Won',loss:'Lost',draw:'Draw',done:'Done'})[r.o]||r.o}${typeof r.s==='number'?' · '+r.s:''}</span></li>`).join('')}</ul>`:'<p class="fg-empty">No games yet.</p>'}`;
 show(dashS);setTop('dash')}

/* ---------- helpers for games ---------- */
const SPEED={slow:1.6,normal:1,fast:.45};
const FG={
 init(c){cfg=c;K=c.id+'-';stats=store.get('stats',null)||blankStats();
  const saved=store.get('settings',{});allSettings().forEach(s=>settings[s.id]=saved[s.id]??s.default);
  document.title=c.name;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build()},
 start,end,toMenu:showMenu,sfx,buzz,toast,store,
 get stage(){return stage},get current(){return current},get settings(){return settings},
 status(html){statusEl.innerHTML=html},
 onSettings(fn){listeners.settings.push(fn)},
 guardLeave(on){leaveGuard=on}, // false = Back leaves a game without asking
 wait(ms){return new Promise(r=>setTimeout(r,ms*(SPEED[settings.speed]||1)))}, // computer "thinking" delays follow the speed setting
 rand:(n)=>Math.floor(Math.random()*n),
 shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
 css:(name)=>getComputedStyle(document.documentElement).getPropertyValue('--'+name).trim(), // theme colour for canvas drawing
 playerColors:()=>['p1','p2','p3','p4'].map(n=>FG.css(n)),
 modal:openModal,closeModal,el,esc};
window.FG=FG;
})();
