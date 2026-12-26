import { useEffect, useRef, useState } from 'react';
import { Camera, Download, ImagePlus, Share2, Shuffle, Sparkles, Trash2, Wand2 } from 'lucide-react';
import { TEMPLATES, STICKERS, drawPoster, canvasToBlob } from './utils/poster';

const COLOR_PAIRS = [
  ['#ec4899','#7c3aed'],['#f59e0b','#dc2626'],['#2563eb','#06b6d4'],['#16a34a','#f59e0b'],
  ['#111827','#92400e'],['#065f46','#0ea5e9'],['#be123c','#fb7185'],['#312e81','#9333ea']
];

export default function App(){
  const canvasRef = useRef(null);
  const fileRef = useRef(null);
  const [templateId,setTemplateId]=useState('birthday');
  const [design,setDesign]=useState({...TEMPLATES[0],date:'',photo:'',titleSize:92});
  const [message,setMessage]=useState('');
  const [aiPrompt,setAiPrompt]=useState('royal birthday party with golden crown and balloons');
  const [aiLoading,setAiLoading]=useState(false);

  useEffect(()=>{ if(canvasRef.current) drawPoster(canvasRef.current,design); },[design]);

  const chooseTemplate=(t)=>{setTemplateId(t.id);setDesign(d=>({...t,date:d.date,photo:d.photo,titleSize:d.titleSize}));};
  const update=(key,value)=>setDesign(d=>({...d,[key]:value}));
  const addPhoto=(e)=>{
    const file=e.target.files?.[0]; if(!file)return;
    const reader=new FileReader(); reader.onload=()=>update('photo',reader.result); reader.readAsDataURL(file);
  };
  const randomDesign=()=>{
    const t=TEMPLATES[Math.floor(Math.random()*TEMPLATES.length)];
    const colors=COLOR_PAIRS[Math.floor(Math.random()*COLOR_PAIRS.length)];
    const emoji=STICKERS[Math.floor(Math.random()*STICKERS.length)];
    setTemplateId(t.id); setDesign(d=>({...t,colors,emoji,date:d.date,photo:d.photo,titleSize:d.titleSize}));
  };
  const generateAi=()=>{
    if(!aiPrompt.trim())return;
    setAiLoading(true);setMessage('AI is creating your professional poster background… ✨');
    const prompt=`${aiPrompt}, premium vertical poster background, cinematic lighting, professional graphic designer edit, ultra detailed, empty clean space in center for text, no text, no words, no letters`;
    const seed=Math.floor(Math.random()*999999);
    const url=`https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=864&height=1080&seed=${seed}&model=flux&nologo=true`;
    const img=new Image();img.crossOrigin='anonymous';
    img.onload=()=>{update('aiImage',url);setAiLoading(false);setMessage('AI poster background ready 🔥');};
    img.onerror=()=>{setAiLoading(false);setMessage('AI is busy right now. Tap Generate again after a few seconds.');};
    img.src=url;
  };
  const getFile=async()=>{
    const blob=await canvasToBlob(canvasRef.current);
    return new File([blob],'posternova-by-vinay.png',{type:'image/png'});
  };
  const download=async()=>{
    const file=await getFile(); const url=URL.createObjectURL(file);
    const a=document.createElement('a');a.href=url;a.download=file.name;a.click();URL.revokeObjectURL(url);
    setMessage('Poster downloaded ✅');
  };
  const share=async()=>{
    const file=await getFile();
    if(navigator.canShare?.({files:[file]})){
      await navigator.share({title:'PosterNova by Vinay',text:'I made this poster with PosterNova 👑',files:[file]});
    }else{
      await download();
      window.open(`https://wa.me/?text=${encodeURIComponent('I made a poster with PosterNova by Vinay 👑 Download it and share it here.')}`,'_blank');
      setMessage('Poster downloaded. Attach it in WhatsApp ✅');
    }
  };

  return <div className="min-h-screen bg-[#0f0a1f]">
    <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_10%_0%,#ec489955,transparent_34%),radial-gradient(circle_at_95%_8%,#7c3aed66,transparent_36%),radial-gradient(circle_at_50%_105%,#f59e0b44,transparent_42%)]"/>
    <header className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
      <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 via-pink-500 to-violet-600 text-2xl font-black shadow-lg">P</span><div><h1 className="text-xl font-black leading-none">PosterNova</h1><p className="mt-1 text-xs font-bold text-slate-300">Poster in 1 minute</p></div></div>
      <span className="rounded-full bg-amber-400/15 px-3 py-2 text-xs font-black text-amber-200">👑 Built by Vinay</span>
    </header>

    <main className="relative mx-auto max-w-6xl px-4 pb-32 sm:px-6 lg:pb-14">
      <section className="py-4 text-center sm:py-8">
        <h2 className="mx-auto max-w-3xl text-4xl font-black leading-tight sm:text-6xl">Make a beautiful poster <span className="bg-gradient-to-r from-amber-300 via-pink-400 to-violet-400 bg-clip-text text-transparent">from your phone.</span></h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-slate-300 sm:text-lg">No login. Choose a design, add your photo and words, then download or share.</p>
      </section>

      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-xl font-black">Choose an AI poster style</h3>
        <button onClick={randomDesign} className="chip"><Shuffle className="mr-1 inline" size={16}/>Surprise me</button>
      </div>
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
        {TEMPLATES.map(t=><button key={t.id} onClick={()=>chooseTemplate(t)} className={`relative min-h-28 overflow-hidden rounded-3xl border-2 p-3 text-left shadow-lg transition active:scale-95 ${templateId===t.id?'border-amber-300 ring-4 ring-amber-300/25':'border-white/15'}`} style={{background:t.aiImage?`linear-gradient(rgba(0,0,0,.18),rgba(0,0,0,.62)),url(${t.aiImage}) center/cover`:`linear-gradient(145deg,${t.colors[0]},${t.colors[1]})`}}>
          <span className="absolute -right-3 -top-4 text-6xl opacity-25">{t.emoji}</span>
          <span className="relative text-3xl">{t.emoji}</span>
          <span className="relative mt-3 block text-sm font-black leading-tight">{t.category}</span>
          <span className="relative mt-1 block text-[10px] font-black tracking-wider" style={{color:t.accent}}>{t.badge}</span>
        </button>)}
      </div>

      <section className="card mt-5 border-pink-400/30 bg-gradient-to-br from-violet-600/25 via-pink-600/15 to-amber-500/15">
        <h3 className="flex items-center gap-2 text-2xl font-black"><Sparkles className="text-amber-300"/> Create with AI</h3>
        <p className="mt-2 text-slate-200">Type any idea. AI will create a cool professional-editor style background for your poster.</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input className="input flex-1" value={aiPrompt} onChange={e=>setAiPrompt(e.target.value)} placeholder="Example: cyberpunk hacker king, neon city"/>
          <button className="btn shrink-0" onClick={generateAi} disabled={aiLoading}><Sparkles/>{aiLoading?'Creating AI…':'Generate AI Poster'}</button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {['royal birthday king golden crown','cyberpunk hacker neon city','luxury festival diya lights','anime college fest concert','cinematic food burger advertisement'].map(x=><button key={x} className="chip !py-2 text-xs" onClick={()=>setAiPrompt(x)}>{x}</button>)}
        </div>
      </section>

      <section className="mt-4 grid items-start gap-5 lg:grid-cols-[1fr_420px]">
        <div className="card order-2 lg:order-1">
          <h3 className="flex items-center gap-2 text-2xl font-black"><Wand2 className="text-pink-400"/> Edit your poster</h3>
          <div className="mt-5 grid gap-4">
            <div><label className="label">Main title</label><input className="input" value={design.title} onChange={e=>update('title',e.target.value)} placeholder="Happy Birthday!"/></div>
            <div><label className="label">Message</label><textarea className="input min-h-24 resize-none" value={design.subtitle} onChange={e=>update('subtitle',e.target.value)} placeholder="Write your message"/></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label">Date / place (optional)</label><input className="input" value={design.date} onChange={e=>update('date',e.target.value)} placeholder="Sunday • Bangalore"/></div>
              <div><label className="label">Bottom line</label><input className="input" value={design.footer} onChange={e=>update('footer',e.target.value)} placeholder="With love ❤️"/></div>
            </div>

            <div>
              <label className="label">Add your photo</label>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={addPhoto}/>
              <div className="flex gap-2">
                <button className="btn2 flex-1" onClick={()=>fileRef.current?.click()}><ImagePlus/> {design.photo?'Change photo':'Choose photo'}</button>
                {design.photo && <button className="btn2 !px-4" aria-label="Remove photo" onClick={()=>update('photo','')}><Trash2/></button>}
              </div>
              <p className="mt-2 text-sm text-slate-400">Your photo stays in your browser. It is not uploaded.</p>
            </div>

            <div><label className="label">Sticker</label><div className="flex flex-wrap gap-2">{STICKERS.map(s=><button key={s} onClick={()=>update('emoji',s)} className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl ${design.emoji===s?'bg-pink-500':'bg-white/10'}`}>{s}</button>)}</div></div>

            <div><label className="label">Colour style</label><div className="flex flex-wrap gap-3">{COLOR_PAIRS.map(colors=><button key={colors.join()} aria-label="Choose colours" onClick={()=>update('colors',colors)} className="h-12 w-12 rounded-full border-2 border-white/30" style={{background:`linear-gradient(135deg,${colors[0]},${colors[1]})`}}/>)}</div></div>

            <div><label className="label">Title size: {design.titleSize}</label><input type="range" min="64" max="118" value={design.titleSize} onChange={e=>update('titleSize',Number(e.target.value))} className="w-full accent-pink-500"/></div>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:sticky lg:top-5">
          <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-black/30 shadow-2xl">
            <canvas ref={canvasRef} className="block aspect-[4/5] w-full" aria-label="Poster preview"/>
          </div>
          <p className="mt-3 flex items-center justify-center gap-2 text-center text-sm font-bold text-slate-300"><Sparkles size={16} className="text-amber-300"/> High-quality 1080 × 1350 poster</p>
          {message && <p className="mt-3 rounded-2xl bg-green-500/15 p-3 text-center font-black text-green-200">{message}</p>}
          <div className="mt-4 hidden gap-3 lg:grid lg:grid-cols-2">
            <button className="btn" onClick={download}><Download/>Download</button>
            <button className="btn2" onClick={share}><Share2/>Share</button>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-3 text-center sm:grid-cols-3">
        {[['1','Choose design'],['2','Add photo & words'],['3','Download & share']].map(([n,text])=><div className="card !p-4" key={n}><span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-pink-500 font-black">{n}</span><p className="mt-2 font-black">{text}</p></div>)}
      </section>
    </main>

    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-[#0f0a1f]/90 p-3 pb-[calc(.75rem+env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-2 gap-3">
        <button className="btn" onClick={download}><Download/>Download</button>
        <button className="btn2" onClick={share}><Share2/>Share</button>
      </div>
    </div>

    <footer className="relative hidden border-t border-white/10 p-6 text-center text-slate-400 lg:block">PosterNova • <b className="text-amber-300">👑 Built by Vinay 👑</b> • B.Tech CSE, CMR University Bangalore</footer>
  </div>;
}
