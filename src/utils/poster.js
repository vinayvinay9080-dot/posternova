export const TEMPLATES = [
  { id:'birthday', category:'Birthday', emoji:'🎂', title:'Happy Birthday!', subtitle:'Wishing you a day full of love, laughter and cake.', footer:'With love ❤️', colors:['#ec4899','#7c3aed'], accent:'#fde68a' },
  { id:'festival', category:'Festival', emoji:'🪔', title:'Happy Festival!', subtitle:'May your home fill with light, happiness and success.', footer:'Warm wishes ✨', colors:['#f59e0b','#dc2626'], accent:'#fff7ed' },
  { id:'business', category:'Business', emoji:'🚀', title:'Grand Opening!', subtitle:'Visit us today for special launch offers.', footer:'Call now 📞', colors:['#2563eb','#06b6d4'], accent:'#fef08a' },
  { id:'offer', category:'Offer', emoji:'🔥', title:'50% OFF', subtitle:'Limited period offer. Hurry, do not miss it!', footer:'Shop now 🛍️', colors:['#dc2626','#f97316'], accent:'#ffffff' },
  { id:'college', category:'College', emoji:'🎓', title:'College Fest 2026', subtitle:'Music • Dance • Games • Food • Fun', footer:'All students are welcome!', colors:['#7c3aed','#2563eb'], accent:'#facc15' },
  { id:'quote', category:'Quote', emoji:'👑', title:'Build. Learn. Rise.', subtitle:'Small steps every day create big success.', footer:'— Vinay', colors:['#111827','#92400e'], accent:'#facc15' },
  { id:'food', category:'Food', emoji:'🍔', title:'Tasty Weekend!', subtitle:'Fresh, hot and made with love.', footer:'Order now 😋', colors:['#16a34a','#f59e0b'], accent:'#ffffff' },
  { id:'sports', category:'Sports', emoji:'🏆', title:'Match Day!', subtitle:'Come, cheer and support your team.', footer:'See you at the ground!', colors:['#065f46','#0ea5e9'], accent:'#fef08a' }
];

export const STICKERS = ['🎂','🪔','🚀','🔥','🎓','👑','🍔','🏆','❤️','✨','🎉','⭐','💪','📸','🛍️','🎵'];

export function wrapLines(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = word; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines.length ? lines : [''];
}

function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}

export async function drawPoster(canvas, design) {
  const W = 1080, H = 1350;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0,0,W,H);
  gradient.addColorStop(0, design.colors[0]); gradient.addColorStop(1, design.colors[1]);
  ctx.fillStyle = gradient; ctx.fillRect(0,0,W,H);

  ctx.globalAlpha = .16; ctx.fillStyle = '#ffffff';
  [[120,120,210],[960,210,260],[900,1210,300],[90,1240,190]].forEach(([x,y,r])=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();});
  ctx.globalAlpha = 1;

  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 6;
  roundRect(ctx,42,42,W-84,H-84,48); ctx.stroke();

  let y = 150;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '120px Arial'; ctx.fillText(design.emoji || '✨', W/2, y); y += 145;

  if (design.photo) {
    const img = await loadImage(design.photo);
    const box = 430, x = (W-box)/2;
    ctx.save(); roundRect(ctx,x,y,box,box,52); ctx.clip();
    const scale = Math.max(box/img.width, box/img.height);
    const w = img.width*scale, h = img.height*scale;
    ctx.drawImage(img, x+(box-w)/2, y+(box-h)/2, w, h); ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 8; roundRect(ctx,x,y,box,box,52); ctx.stroke();
    y += box + 78;
  }

  ctx.fillStyle = design.accent || '#ffffff';
  ctx.font = `900 ${design.titleSize || 92}px Arial`;
  const titleLines = wrapLines(ctx, design.title, W-170).slice(0,3);
  titleLines.forEach(line=>{ctx.fillText(line,W/2,y); y += (design.titleSize || 92)*1.08;});
  y += 22;

  ctx.fillStyle = '#ffffff'; ctx.font = '500 45px Arial';
  wrapLines(ctx, design.subtitle, W-190).slice(0,4).forEach(line=>{ctx.fillText(line,W/2,y); y += 58;});

  if (design.date) {
    y += 34; ctx.font = '800 42px Arial'; ctx.fillStyle = design.accent || '#fff';
    ctx.fillText(`📅 ${design.date}`, W/2, y);
  }

  ctx.font = '800 44px Arial'; ctx.fillStyle = '#ffffff';
  ctx.fillText(design.footer || '', W/2, H-150);
  ctx.font = '700 30px Arial'; ctx.globalAlpha = .85;
  ctx.fillText('Made with PosterNova • 👑 Built by Vinay 👑', W/2, H-88);
  ctx.globalAlpha = 1;
  return canvas;
}

function loadImage(src){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=src;});}

export function canvasToBlob(canvas){return new Promise(resolve=>canvas.toBlob(resolve,'image/png',1));}
