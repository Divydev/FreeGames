// Icon art for the app, rendered to PNG by scripts/make-icons.sh. Original design: a stack of glowing stones.
const stone=(x,y,s,c,d)=>`<g><rect x="${x+4}" y="${y+4}" width="${s-8}" height="${s-8}" rx="${s*.28}" fill="url(#g${c})" stroke="#06243a" stroke-width="${s*.07}"/><ellipse cx="${x+s*.34}" cy="${y+s*.3}" rx="${s*.16}" ry="${s*.09}" transform="rotate(-34 ${x+s*.34} ${y+s*.3})" fill="#fff" opacity=".45"/></g>`;
const COL={a:['#3fe0d0','#1d8a80'],b:['#ffd166','#b8862a'],c:['#c77dff','#7a3fb0'],d:['#ff6b6b','#a83a3a'],e:['#4ea8ff','#2a5f9a'],f:['#ff9f43','#a8621f']};
const grads=Object.entries(COL).map(([k,[l,dk]])=>`<linearGradient id="g${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="${l}"/><stop offset="1" stop-color="${dk}"/></linearGradient>`).join('');
// pieces of four on a 4x5 grid: a falling T on top, a stack below
const S=150,OX=512-2*S,OY=512-2.5*S;
const cells=[[1,0,'c'],[2,0,'c'],[3,0,'c'],[2,1,'c'],  [0,3,'a'],[0,4,'a'],[1,4,'a'],[2,4,'a'],  [3,2,'b'],[3,3,'b'],[2,3,'d'],[3,4,'e'],[1,3,'f']];
const blocks=cells.map(([x,y,c])=>stone(OX+x*S,OY+y*S,S,c)).join('');
const bg=`<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e6a8a"/><stop offset=".55" stop-color="#04283a"/><stop offset="1" stop-color="#021823"/></linearGradient>`;
const bubbles=[[170,250,22],[230,170,14],[840,300,18],[880,220,10],[150,780,12]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#dff8ff" stroke-width="6" opacity=".7"/>`).join('');
const svg=(inner,size=1024,vb='0 0 1024 1024')=>`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${vb}"><defs>${grads}${bg}</defs>${inner}</svg>`;
const out={
 'icon-background':svg(`<rect width="1024" height="1024" fill="url(#bg)"/>${bubbles}`),
 // adaptive icon: art kept inside the centre safe zone (66%)
 'icon-foreground':svg(`<g transform="translate(512 512) scale(.6) translate(-512 -512)">${blocks}</g>`),
 'icon-only':svg(`<rect width="1024" height="1024" fill="url(#bg)"/>${bubbles}<g transform="translate(512 512) scale(.78) translate(-512 -512)">${blocks}</g>`),
 'splash':svg(`<rect width="1024" height="1024" fill="#04283a"/><g transform="translate(512 512) scale(.3) translate(-512 -512)">${blocks}</g>`,2732),
};
require('fs').mkdirSync(process.argv[2],{recursive:true});
for(const[k,v]of Object.entries(out))require('fs').writeFileSync(process.argv[2]+'/'+k+'.html',`<html><body style="margin:0;background:transparent">${v}</body></html>`);
