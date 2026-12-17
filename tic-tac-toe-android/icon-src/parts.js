// Icon art for the app, rendered to PNG by scripts/make-icons.sh. Original design: the Noughtlets
// cross and nought critters (same shapes as piece() in ../tic-tac-toe/index.html), side by side.
const face=(cx,cy,s)=>`<g transform="translate(${cx} ${cy}) scale(${s}) translate(-50 -50)" fill="none" stroke="#1c1233" stroke-width="3.6" stroke-linecap="round">
 <path d="M38.5 48q4.5-6 9 0M52.5 48q4.5-6 9 0"/><path d="M45 55q5 5 10 0"/>
 <circle cx="36" cy="55" r="3.4" fill="#ff6b8b" stroke="none" opacity=".45"/><circle cx="64" cy="55" r="3.4" fill="#ff6b8b" stroke="none" opacity=".45"/></g>`;
const cross=(cx,cy,s)=>`<g transform="translate(${cx} ${cy}) scale(${s}) translate(-50 -50)">
 <rect x="33" y="3" width="34" height="94" rx="16" fill="#ffd166" transform="rotate(45 50 50)"/><rect x="33" y="3" width="34" height="94" rx="16" fill="#ffd166" transform="rotate(-45 50 50)"/>
 <ellipse cx="24" cy="22" rx="7" ry="3.5" fill="#fff" opacity=".45" transform="rotate(-45 24 22)"/></g>${face(cx,cy,s)}`;
const nought=(cx,cy,s)=>`<g transform="translate(${cx} ${cy}) scale(${s}) translate(-50 -50)">
 <circle cx="50" cy="50" r="25" fill="#c9f6f0"/><circle cx="50" cy="50" r="34" fill="none" stroke="#3fe0d0" stroke-width="19"/>
 <ellipse cx="30" cy="27" rx="8" ry="3.5" fill="#fff" opacity=".45" transform="rotate(-40 30 27)"/></g>${face(cx,cy,s)}`;
const pair=`${cross(330,512,3.6)}${nought(694,512,3.6)}`;
const bg=`<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e6a8a"/><stop offset=".55" stop-color="#04283a"/><stop offset="1" stop-color="#021823"/></linearGradient>`;
const bubbles=[[170,230,22],[240,160,14],[840,260,18],[880,190,10],[150,820,12],[860,830,16]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#dff8ff" stroke-width="6" opacity=".6"/>`).join('');
const svg=(inner,size=1024)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1024 1024"><defs>${bg}</defs>${inner}</svg>`;
const out={
 'icon-background':svg(`<rect width="1024" height="1024" fill="url(#bg)"/>${bubbles}`),
 // adaptive icon: art kept inside the centre safe zone (66%)
 'icon-foreground':svg(`<g transform="translate(512 512) scale(.62) translate(-512 -512)">${pair}</g>`),
 'icon-only':svg(`<rect width="1024" height="1024" fill="url(#bg)"/>${bubbles}<g transform="translate(512 512) scale(.8) translate(-512 -512)">${pair}</g>`),
 'splash':svg(`<rect width="1024" height="1024" fill="#04283a"/><g transform="translate(512 512) scale(.32) translate(-512 -512)">${pair}</g>`,2732),
};
require('fs').mkdirSync(process.argv[2],{recursive:true});
for(const[k,v]of Object.entries(out))require('fs').writeFileSync(process.argv[2]+'/'+k+'.html',`<html><body style="margin:0;background:transparent">${v}</body></html>`);
