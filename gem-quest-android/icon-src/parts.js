// Icon art for Stacklets Rescue, rendered to PNG by scripts/make-icons.sh.
// Original design: a stack of smiling blocks with a little fish trapped in a bubble floating above.
const face=(x,y,s)=>`<g fill="#1a1030"><ellipse cx="${x+s*.36}" cy="${y+s*.46}" rx="${s*.07}" ry="${s*.09}"/><ellipse cx="${x+s*.64}" cy="${y+s*.46}" rx="${s*.07}" ry="${s*.09}"/></g>
 <g fill="#fff"><circle cx="${x+s*.34}" cy="${y+s*.43}" r="${s*.025}"/><circle cx="${x+s*.62}" cy="${y+s*.43}" r="${s*.025}"/></g>
 <path d="M${x+s*.4} ${y+s*.62} Q${x+s*.5} ${y+s*.72} ${x+s*.6} ${y+s*.62}" fill="none" stroke="#1a1030" stroke-width="${s*.045}" stroke-linecap="round"/>`;
const stone=(x,y,s,c)=>`<g><rect x="${x+4}" y="${y+4}" width="${s-8}" height="${s-8}" rx="${s*.28}" fill="url(#g${c})" stroke="#2a1040" stroke-width="${s*.07}"/><ellipse cx="${x+s*.3}" cy="${y+s*.24}" rx="${s*.14}" ry="${s*.07}" transform="rotate(-30 ${x+s*.3} ${y+s*.24})" fill="#fff" opacity=".45"/>${face(x,y,s)}</g>`;
const COL={a:['#3fe0d0','#1d8a80'],b:['#ffd166','#b8862a'],c:['#c77dff','#7a3fb0'],d:['#ff6b6b','#a83a3a'],e:['#4ea8ff','#2a5f9a'],f:['#7ed37a','#3f8a3a']};
const grads=Object.entries(COL).map(([k,[l,dk]])=>`<linearGradient id="g${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="${l}"/><stop offset="1" stop-color="${dk}"/></linearGradient>`).join('');
// a stack of blocks on a 4-wide grid (rows 2-4), a bubble with a fish above it
const S=150,OX=512-2*S,OY=512-2.5*S;
const cells=[[0,3,'a'],[0,4,'a'],[1,4,'a'],[2,4,'f'],[3,2,'b'],[3,3,'b'],[2,3,'d'],[3,4,'e'],[1,3,'c']];
const blocks=cells.map(([x,y,c])=>stone(OX+x*S,OY+y*S,S,c)).join('');
const BX=OX+1.6*S,BY=OY+1*S,R=S*.95;
const fish=`<g transform="translate(${BX} ${BY})">
 <path d="M${-R*.35} 0 L${-R*.78} ${-R*.32} L${-R*.78} ${R*.32}Z" fill="#ff9a3c" stroke="#2a1040" stroke-width="12" stroke-linejoin="round"/>
 <ellipse rx="${R*.5}" ry="${R*.38}" fill="#ff9a3c" stroke="#2a1040" stroke-width="12"/>
 <rect x="${-R*.12}" y="${-R*.37}" width="${R*.12}" height="${R*.74}" fill="#fff"/>
 <ellipse rx="${R*.5}" ry="${R*.38}" fill="none" stroke="#2a1040" stroke-width="12"/>
 <circle cx="${R*.22}" cy="${-R*.08}" r="${R*.12}" fill="#fff"/><circle cx="${R*.25}" cy="${-R*.06}" r="${R*.07}" fill="#1a1030"/>
 <path d="M${R*.18} ${R*.16} Q${R*.28} ${R*.24} ${R*.38} ${R*.14}" fill="none" stroke="#1a1030" stroke-width="10" stroke-linecap="round"/></g>`;
const bubble=`<circle cx="${BX}" cy="${BY}" r="${R}" fill="url(#bub)" stroke="#e8fbff" stroke-width="10"/><ellipse cx="${BX-R*.45}" cy="${BY-R*.5}" rx="${R*.25}" ry="${R*.12}" transform="rotate(-35 ${BX-R*.45} ${BY-R*.5})" fill="#fff" opacity=".85"/>`;
const art=blocks+fish+bubble;
const bg=`<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a5c"/><stop offset=".5" stop-color="#8a2f7a"/><stop offset="1" stop-color="#2a1040"/></linearGradient>
 <radialGradient id="bub" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".6" stop-color="#bff0ff" stop-opacity=".12"/><stop offset="1" stop-color="#bff0ff" stop-opacity=".5"/></radialGradient>`;
const sparkles=[[170,230,26],[860,260,20],[880,760,16],[150,800,14]].map(([x,y,r])=>`<path d="M${x} ${y-r} Q${x} ${y} ${x+r} ${y} Q${x} ${y} ${x} ${y+r} Q${x} ${y} ${x-r} ${y} Q${x} ${y} ${x} ${y-r}Z" fill="#fff3b0" opacity=".85"/>`).join('');
const svg=(inner,size=1024,vb='0 0 1024 1024')=>`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${vb}"><defs>${grads}${bg}</defs>${inner}</svg>`;
const out={
 'icon-background':svg(`<rect width="1024" height="1024" fill="url(#bg)"/>${sparkles}`),
 // adaptive icon: art kept inside the centre safe zone (66%)
 'icon-foreground':svg(`<g transform="translate(512 512) scale(.6) translate(-512 -512)">${art}</g>`),
 'icon-only':svg(`<rect width="1024" height="1024" fill="url(#bg)"/>${sparkles}<g transform="translate(512 512) scale(.78) translate(-512 -512)">${art}</g>`),
 'splash':svg(`<rect width="1024" height="1024" fill="#2a1040"/><g transform="translate(512 512) scale(.3) translate(-512 -512)">${art}</g>`,2732),
};
require('fs').mkdirSync(process.argv[2],{recursive:true});
for(const[k,v]of Object.entries(out))require('fs').writeFileSync(process.argv[2]+'/'+k+'.html',`<html><body style="margin:0;background:transparent">${v}</body></html>`);
