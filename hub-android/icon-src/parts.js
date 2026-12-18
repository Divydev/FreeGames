// Icon art for the FreeGames hub app, rendered to PNG by scripts/make-icons.sh.
// Original design: three critter blocks (yellow, teal, coral) stacked like the hub logo in ../index.html.
const face=(x,y)=>`<g fill="none" stroke="#1c1233" stroke-width="14" stroke-linecap="round"><path d="M${x-62} ${y-8}q18-22 36 0M${x+26} ${y-8}q18-22 36 0M${x-26} ${y+30}q26 26 52 0"/></g>
<circle cx="${x-80}" cy="${y+30}" r="16" fill="#ff6b8b" opacity=".45"/><circle cx="${x+80}" cy="${y+30}" r="16" fill="#ff6b8b" opacity=".45"/>`;
const blk=(x,y,c)=>`<rect x="${x-140}" y="${y-140}" width="280" height="280" rx="76" fill="${c}"/><ellipse cx="${x-70}" cy="${y-92}" rx="40" ry="16" fill="#fff" opacity=".4"/>${face(x,y)}`;
const trio=`${blk(512,330,'#ffd166')}${blk(358,664,'#3fe0d0')}${blk(666,664,'#ff7a59')}`;
const bg=`<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e6a8a"/><stop offset=".55" stop-color="#04283a"/><stop offset="1" stop-color="#021823"/></linearGradient>`;
const bubbles=[[150,200,22],[220,130,14],[860,220,18],[900,150,10],[120,880,12],[900,880,16]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#dff8ff" stroke-width="6" opacity=".6"/>`).join('');
const svg=(inner,size=1024)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1024 1024"><defs>${bg}</defs>${inner}</svg>`;
const out={
 'icon-background':svg(`<rect width="1024" height="1024" fill="url(#bg)"/>${bubbles}`),
 // adaptive icon: art kept inside the centre safe zone (66%)
 'icon-foreground':svg(`<g transform="translate(512 512) scale(.6) translate(-512 -512)">${trio}</g>`),
 'icon-only':svg(`<rect width="1024" height="1024" fill="url(#bg)"/>${bubbles}<g transform="translate(512 512) scale(.78) translate(-512 -512)">${trio}</g>`),
 'splash':svg(`<rect width="1024" height="1024" fill="#04283a"/><g transform="translate(512 512) scale(.32) translate(-512 -512)">${trio}</g>`,2732),
};
require('fs').mkdirSync(process.argv[2],{recursive:true});
for(const[k,v]of Object.entries(out))require('fs').writeFileSync(process.argv[2]+'/'+k+'.html',`<html><body style="margin:0;background:transparent">${v}</body></html>`);
