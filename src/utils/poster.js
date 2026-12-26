export const TEMPLATES = [
  { id:'royal-birthday', category:'Royal Birthday', emoji:'👑', badge:'BIRTHDAY KING', title:'Happy Birthday!', subtitle:'A royal day for a special person. Eat cake, smile big and shine brighter!', footer:'With love ❤️', colors:['#111827','#7c2d12'], accent:'#facc15', pattern:'royal', aiImage:'/ai/royal-birthday.svg', layout:'center', font:'Georgia' },
  { id:'party-pop', category:'Party Pop', emoji:'🎉', badge:'PARTY TIME', title:'Let’s Celebrate!', subtitle:'Music, friends, food and unforgettable memories.', footer:'See you there!', colors:['#ec4899','#7c3aed'], accent:'#fef08a', pattern:'confetti', layout:'center', font:'Arial Black' },
  { id:'festival-glow', category:'Festival Glow', emoji:'🪔', badge:'FESTIVAL WISHES', title:'Happy Festival!', subtitle:'May your home fill with light, happiness and success.', footer:'Warm wishes ✨', colors:['#7f1d1d','#f59e0b'], accent:'#fff7ed', pattern:'stars', layout:'center', font:'Georgia', aiImage:'/ai/festival-glow.svg' },
  { id:'neon-business', category:'Neon Business', emoji:'🚀', badge:'GRAND OPENING', title:'We Are Open!', subtitle:'Visit us today for special launch offers and amazing service.', footer:'Call now 📞', colors:['#020617','#155e75'], accent:'#22d3ee', pattern:'neon', aiImage:'/ai/neon-business.svg', layout:'left', font:'Arial Black' },
  { id:'mega-offer', category:'Mega Offer', emoji:'🔥', badge:'LIMITED TIME', title:'50% OFF', subtitle:'Big savings are here. Hurry before the offer ends!', footer:'Shop now 🛍️', colors:['#dc2626','#f97316'], accent:'#ffffff', pattern:'rays', layout:'center', font:'Arial Black' },
  { id:'college-fest', category:'College Fest', emoji:'🎓', badge:'CAMPUS EVENT', title:'College Fest 2026', subtitle:'Music • Dance • Games • Food • Full Fun', footer:'All students are welcome!', colors:['#312e81','#db2777'], accent:'#facc15', pattern:'waves', layout:'center', font:'Arial Black', aiImage:'/ai/college-fest.svg' },
  { id:'cyber-quote', category:'Cyber Quote', emoji:'💻', badge:'DAILY MOTIVATION', title:'Build. Learn. Rise.', subtitle:'Small steps every day create big success.', footer:'— Vinay', colors:['#020617','#14532d'], accent:'#4ade80', pattern:'grid', layout:'left', font:'Courier New' },
  { id:'food-carnival', category:'Food Carnival', emoji:'🍔', badge:'TASTY WEEKEND', title:'Food Carnival!', subtitle:'Fresh, hot and made with love. Come hungry!', footer:'Order now 😋', colors:['#14532d','#f59e0b'], accent:'#ffffff', pattern:'circles', layout:'center', font:'Arial Black' },
  { id:'sports-fire', category:'Sports Fire', emoji:'🏆', badge:'MATCH DAY', title:'Game On!', subtitle:'Come, cheer loud and support your team.', footer:'See you at the ground!', colors:['#052e16','#0284c7'], accent:'#fef08a', pattern:'diagonal', layout:'left', font:'Arial Black' },
  { id:'pink-wish', category:'Pink Wish', emoji:'💖', badge:'SPECIAL WISH', title:'You Are Special!', subtitle:'Sending you smiles, hugs and lots of happiness.', footer:'Always with you 💕', colors:['#be185d','#fb7185'], accent:'#fff1f2', pattern:'hearts', layout:'center', font:'Georgia' },
  { id:'golden-success', category:'Golden Success', emoji:'⭐', badge:'CONGRATULATIONS', title:'You Did It!', subtitle:'Your hard work created this golden moment.', footer:'Proud of you 🏆', colors:['#451a03','#b45309'], accent:'#fde68a', pattern:'stars', layout:'center', font:'Georgia' },
  { id:'travel-vibes', category:'Travel Vibes', emoji:'✈️', badge:'NEW JOURNEY', title:'Adventure Awaits!', subtitle:'Pack your bag, chase the sunset and make memories.', footer:'Let’s go 🌍', colors:['#0f766e','#2563eb'], accent:'#fef08a', pattern:'waves', layout:'left', font:'Arial Black' }
];

export const STICKERS = ['👑','🎉','🪔','🚀','🔥','🎓','💻','🍔','🏆','💖','⭐','✈️','🎂','❤️','✨','🎵'];

export function wrapLines(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = []; let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines.length ? lines : [''];
}

function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function seeded(seed){let s=seed;return()=>{s=(s*9301+49297)%233280;return s/233280;};}

function drawPattern(ctx, design, W, H){
  const rand=seeded(design.id?.length*997 || 12345);
  ctx.save();
  if(design.pattern==='confetti'){
    const cols=['#fff','#fde68a','#67e8f9','#f9a8d4'];
    for(let i=0;i<150;i++){ctx.save();ctx.translate(rand()*W,rand()*H);ctx.rotate(rand()*Math.PI);ctx.fillStyle=cols[i%cols.length];ctx.globalAlpha=.55;ctx.fillRect(-14,-4,28,8);ctx.restore();}
  }else if(design.pattern==='stars'||design.pattern==='royal'){
    ctx.fillStyle=design.accent;
    for(let i=0;i<90;i++){ctx.globalAlpha=.25+rand()*.65;ctx.font=`${18+rand()*34}px Arial`;ctx.fillText(rand()>.5?'✦':'✧',rand()*W,rand()*H);}
  }else if(design.pattern==='rays'){
    ctx.translate(W/2,H/2);ctx.fillStyle='rgba(255,255,255,.13)';
    for(let i=0;i<24;i++){ctx.rotate(Math.PI/12);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W,-70);ctx.lineTo(W,70);ctx.closePath();ctx.fill();}
  }else if(design.pattern==='waves'){
    ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=10;
    for(let y=80;y<H;y+=130){ctx.beginPath();for(let x=0;x<=W;x+=20)ctx.lineTo(x,y+Math.sin(x/90+y)*28);ctx.stroke();}
  }else if(design.pattern==='grid'||design.pattern==='neon'){
    ctx.strokeStyle=design.pattern==='neon'?'rgba(34,211,238,.35)':'rgba(74,222,128,.25)';ctx.lineWidth=3;
    for(let x=0;x<=W;x+=72){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(let y=0;y<=H;y+=72){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  }else if(design.pattern==='diagonal'){
    ctx.fillStyle='rgba(255,255,255,.14)';
    for(let x=-H;x<W;x+=150){ctx.save();ctx.translate(x,0);ctx.rotate(.55);ctx.fillRect(0,-300,58,H+600);ctx.restore();}
  }else if(design.pattern==='hearts'){
    for(let i=0;i<70;i++){ctx.globalAlpha=.2+rand()*.55;ctx.font=`${28+rand()*54}px Arial`;ctx.fillText('♥',rand()*W,rand()*H);}
  }else{
    ctx.fillStyle='rgba(255,255,255,.15)';
    for(let i=0;i<55;i++){ctx.beginPath();ctx.arc(rand()*W,rand()*H,18+rand()*85,0,Math.PI*2);ctx.fill();}
  }
  ctx.restore();ctx.globalAlpha=1;
}

export async function drawPoster(canvas, design) {
  const W=1080,H=1350;canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext('2d');
  const gradient=ctx.createLinearGradient(0,0,W,H);
  gradient.addColorStop(0,design.colors[0]);gradient.addColorStop(1,design.colors[1]);
  ctx.fillStyle=gradient;ctx.fillRect(0,0,W,H);
  if(design.aiImage){
    try{
      const bg=await loadImage(design.aiImage);
      const scale=Math.max(W/bg.width,H/bg.height),bw=bg.width*scale,bh=bg.height*scale;
      ctx.drawImage(bg,(W-bw)/2,(H-bh)/2,bw,bh);
      const shade=ctx.createLinearGradient(0,0,0,H);
      shade.addColorStop(0,'rgba(0,0,0,.52)');shade.addColorStop(.48,'rgba(0,0,0,.18)');shade.addColorStop(1,'rgba(0,0,0,.72)');
      ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
    }catch{ drawPattern(ctx,design,W,H); }
  }else drawPattern(ctx,design,W,H);

  const glow=ctx.createRadialGradient(W/2,430,80,W/2,430,620);
  glow.addColorStop(0,'rgba(255,255,255,.28)');glow.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);

  ctx.strokeStyle=design.accent;ctx.lineWidth=7;roundRect(ctx,38,38,W-76,H-76,52);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=2;roundRect(ctx,58,58,W-116,H-116,42);ctx.stroke();

  const left=design.layout==='left';
  const x=left?105:W/2;
  ctx.textAlign=left?'left':'center';ctx.textBaseline='middle';

  // Badge
  ctx.font='900 34px Arial';
  const badge=design.badge||'POSTERNOVA';
  const badgeW=ctx.measureText(badge).width+64;
  const badgeX=left?105:(W-badgeW)/2;
  ctx.fillStyle='rgba(0,0,0,.38)';roundRect(ctx,badgeX,92,badgeW,66,33);ctx.fill();
  ctx.strokeStyle=design.accent;ctx.lineWidth=3;roundRect(ctx,badgeX,92,badgeW,66,33);ctx.stroke();
  ctx.fillStyle=design.accent;ctx.textAlign='center';ctx.fillText(badge,badgeX+badgeW/2,126);

  let y=245;
  ctx.textAlign=left?'left':'center';
  ctx.shadowColor='rgba(0,0,0,.45)';ctx.shadowBlur=24;ctx.shadowOffsetY=8;
  ctx.font='118px Arial';ctx.fillText(design.emoji||'✨',x,y);y+=132;

  if(design.photo){
    const box=430,px=left?105:(W-box)/2;
    const img=await loadImage(design.photo);
    ctx.save();roundRect(ctx,px,y,box,box,58);ctx.clip();
    const scale=Math.max(box/img.width,box/img.height),w=img.width*scale,h=img.height*scale;
    ctx.drawImage(img,px+(box-w)/2,y+(box-h)/2,w,h);ctx.restore();
    ctx.shadowBlur=0;ctx.strokeStyle=design.accent;ctx.lineWidth=9;roundRect(ctx,px,y,box,box,58);ctx.stroke();
    y+=box+82;
  }

  ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=18;ctx.shadowOffsetY=6;
  ctx.fillStyle=design.accent;
  ctx.font=`900 ${design.titleSize||92}px "${design.font||'Arial'}", Arial`;
  wrapLines(ctx,design.title,left?W-190:W-170).slice(0,3).forEach(line=>{ctx.fillText(line,x,y);y+=(design.titleSize||92)*1.08;});
  y+=24;

  ctx.fillStyle='#ffffff';ctx.font='600 45px Arial';
  wrapLines(ctx,design.subtitle,left?W-210:W-190).slice(0,4).forEach(line=>{ctx.fillText(line,x,y);y+=58;});
  ctx.shadowBlur=0;ctx.shadowOffsetY=0;

  if(design.date){
    y+=38;ctx.font='900 40px Arial';
    const label=`📅 ${design.date}`,w=ctx.measureText(label).width+58,px=left?105:(W-w)/2;
    ctx.fillStyle='rgba(255,255,255,.92)';roundRect(ctx,px,y-36,w,72,36);ctx.fill();
    ctx.fillStyle='#111827';ctx.textAlign='center';ctx.fillText(label,px+w/2,y);
  }

  ctx.textAlign=left?'left':'center';
  ctx.font='900 46px Arial';ctx.fillStyle='#ffffff';ctx.fillText(design.footer||'',x,H-155);
  ctx.font='700 29px Arial';ctx.globalAlpha=.88;
  ctx.fillText('Made with PosterNova • 👑 Built by Vinay 👑',left?105:W/2,H-92);
  ctx.globalAlpha=1;
  return canvas;
}

function loadImage(src){return new Promise((resolve,reject)=>{const img=new Image();if(/^https?:/.test(src))img.crossOrigin='anonymous';img.onload=()=>resolve(img);img.onerror=reject;img.src=src;});}
export function canvasToBlob(canvas){return new Promise(resolve=>canvas.toBlob(resolve,'image/png',1));}
