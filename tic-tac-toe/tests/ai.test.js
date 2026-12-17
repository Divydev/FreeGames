// Tests for the Noughtlets rules and computer players. No packages needed: node tic-tac-toe/tests/ai.test.js
// It reads the pure logic block straight out of ../index.html, so it always tests the shipped code.
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const src=html.slice(html.indexOf('/* ---------- rules and computer players'),html.indexOf('/* ---------- the app'));
const L=new Function(src+';return {winner,empties,aiClassic,aiFade,fadePlace,other,FADE_CAP}')();
const {winner,empties,aiClassic,aiFade,fadePlace,other}=L;
let fails=0;const ok=(c,msg)=>{console.log((c?'ok   ':'FAIL ')+msg);if(!c)fails++};

// 1) Classic Hard never loses: every human move, both starting orders, several AI choices per position
let games=0,losses=0;
function explore(b,turn){const w=winner(b);if(w||!empties(b).length){games++;if(w&&w.p==='X')losses++;return}
 if(turn==='X'){for(const i of empties(b)){const n=b.slice();n[i]='X';explore(n,'O')}}
 else for(let k=0;k<4;k++){const n=b.slice();n[aiClassic(b.slice(),'O','hard')]='O';explore(n,'X')}}
explore(Array(9).fill(''),'X');explore(Array(9).fill(''),'O');
ok(losses===0&&games>100000,`classic hard never loses (${games} games, ${losses} lost)`);

// 2) Every level always returns a legal move, and Medium takes a win / blocks a win
const b1=['O','O','','X','X','','','',''];
ok(aiClassic(b1.slice(),'O','medium')===2,'medium takes the winning move');
const b2=['X','X','','O','','','','',''];
ok(aiClassic(b2.slice(),'O','medium')===2,'medium blocks the win');
ok(aiClassic(b2.slice(),'O','hard')===2,'hard blocks the win');

// 3) Fade rules: 4th piece removes the oldest before the win check
let st={b:Array(9).fill(''),q:{X:[],O:[]}};
for(const i of[0,1,2]){st=fadePlace(st,i,'X')} // X X X would win in classic
ok(!!winner(st.b),'three in a row with 3 pieces wins');
st={b:['X','','','','X','','','',''],q:{X:[0,4],O:[]}};st=fadePlace(st,8,'X');
ok(winner(st.b)?.p==='X'&&st.gone===-1,'diagonal win with exactly 3 pieces');
st={b:['X','X','','','','','','','X'],q:{X:[8,0,1],O:[]}};const n=fadePlace(st,2,'X');
ok(n.gone===8&&!n.b[8]&&n.b[2]==='X'&&n.q.X.join()==='0,1,2','4th piece removes the oldest');
ok(winner(n.b)?.p==='X','win counted after the oldest fades');

// 4) Win rates against a random player, all legal moves
function sim(lvl,fade,games){let r={w:0,l:0,d:0};for(let g=0;g<games;g++){let s={b:Array(9).fill(''),q:{X:[],O:[]}},t=g%2?'X':'O',m=0;
 for(;;){const e=empties(s.b);const i=t==='O'?(fade?aiFade(s,'O',lvl):aiClassic(s.b.slice(),'O',lvl)):e[Math.random()*e.length|0];
  if(!e.includes(i)){r.illegal=1;return r}
  s=fade?fadePlace(s,i,t):{b:Object.assign(s.b.slice(),{[i]:t}),q:s.q};m++;const w=winner(s.b);
  if(w){w.p==='O'?r.w++:r.l++;break}if(!fade&&!empties(s.b).length||fade&&m>=L.FADE_CAP){r.d++;break}t=other(t)}}return r}
for(const[l,f,n,minW,maxL]of[['easy',0,300,.3,1],['medium',0,300,.75,.08],['hard',0,300,.8,0],['easy',1,200,.4,1],['medium',1,200,.8,.15],['hard',1,60,.9,.02]]){
 const r=sim(l,f,n);ok(!r.illegal&&r.w/n>=minW&&r.l/n<=maxL,`${f?'fade':'classic'} ${l} vs random: ${r.w} won, ${r.l} lost, ${r.d} draw of ${n}`)}

// 5) Fade Hard stays fast on the busiest position (empty board)
let t=Date.now();aiFade({b:Array(9).fill(''),q:{X:[],O:[]}},'O','hard');const ms=Date.now()-t;
ok(ms<500,`fade hard first move in ${ms} ms`);

console.log(fails?`${fails} FAILED`:'all passed');process.exit(fails?1:0);
