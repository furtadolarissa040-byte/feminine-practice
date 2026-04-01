/* eslint-disable */
import { useState, useEffect, useRef } from "react";

const P = {
  cream:"#FAF6F1", blush:"#E8C4B8", rose:"#C4796A", mauve:"#8B5E6B",
  plum:"#3D2535", gold:"#C9A96E", sage:"#A8B5A2", mist:"#D6CECC",
  white:"#FFFFFF", amber:"#E8A44A", violet:"#7B5EA7", indigo:"#5B6BA8",
  deepViolet:"#1A0F2E", starlight:"#F0E6FF",
};
const F = {
  display:"'Playfair Display',Georgia,serif",
  body:"'Cormorant Garamond','Times New Roman',serif",
  label:"'Jost',sans-serif",
};

const GOAL = 30000;
const STREAMS = [
  {id:"products",label:"AI Ops Pack",icon:"📦",color:P.rose},
  {id:"retainers",label:"Agency / Consulting",icon:"🤝",color:P.mauve},
];
const DAY_SECTIONS = {
  morning:{label:"Morning",icon:"☀️",prompt:"How did you arrive into this day?",color:P.blush},
  midday: {label:"Midday", icon:"🌿",prompt:"What is your body asking for right now?",color:P.sage},
  evening:{label:"Evening",icon:"🌙",prompt:"What are you releasing from today?",color:P.mauve},
};
const INNER=[{id:"harsh",label:"I was harsh with myself",icon:"⚡"},{id:"anxious",label:"I caught myself overthinking",icon:"🌀"},{id:"rushed",label:"I felt rushed or not enough",icon:"⏳"},{id:"numb",label:"I felt disconnected",icon:"🫧"}];
const REST=[{id:"nothing",label:"Did nothing intentionally",icon:"☁️"},{id:"slow",label:"Moved slowly on purpose",icon:"🐚"},{id:"body",label:"Listened to my body",icon:"🌸"},{id:"received",label:"Let myself receive",icon:"🤲"}];
const SOFT_SCALE=[{val:1,label:"Armored"},{val:2,label:"Guarded"},{val:3,label:"Neutral"},{val:4,label:"Open"},{val:5,label:"Soft & Present"}];
const REV_ACTIONS=[{id:"content",label:"Posted content / LinkedIn"},{id:"outreach",label:"Reached out to a lead"},{id:"followup",label:"Followed up with someone"},{id:"proposal",label:"Sent a proposal or pitch"},{id:"sale",label:"Made a sale 🎉"},{id:"call",label:"Had a discovery call"}];
const WEEKLY_PROMPTS=[{id:"win",label:"Biggest win this week",placeholder:"What actually moved forward?",icon:"🏆"},{id:"energy",label:"How was my energy overall?",placeholder:"High, low, scattered, grounded...",icon:"⚡"},{id:"money",label:"My relationship with money",placeholder:"Fear, trust, action, avoidance...",icon:"💰"},{id:"soft",label:"Where I was soft with myself",placeholder:"A moment you gave yourself grace...",icon:"🌸"},{id:"hard",label:"Where I was too hard on myself",placeholder:"A pattern worth noticing...",icon:"🪞"},{id:"next",label:"One intention for next week",placeholder:"One thing, not ten...",icon:"🌱"}];
const MILESTONES=[{label:"First dollar made",threshold:1,icon:"🌱"},{label:"First $1K month",threshold:1000,icon:"✨"},{label:"First $5K month",threshold:5000,icon:"🌸"},{label:"First $10K month",threshold:10000,icon:"🔥"},{label:"First $20K month",threshold:20000,icon:"💫"},{label:"$30K — the goal",threshold:30000,icon:"🏆"}];
const VIBE_PLAYLISTS=[{id:"morning",label:"Morning Rise",emoji:"🌅",url:"https://open.spotify.com/playlist/37i9dQZF1DX6ziVCJnEm59",desc:"Soft energy to open the day"},{id:"power",label:"Power State",emoji:"🔥",url:"https://open.spotify.com/playlist/37i9dQZF1DWUVpAXiEPK8P",desc:"High frequency activation"},{id:"flow",label:"Deep Flow",emoji:"🌊",url:"https://open.spotify.com/playlist/37i9dQZF1DWZeKCadgRdKQ",desc:"Creative & focused energy"},{id:"goddess",label:"Goddess Energy",emoji:"👑",url:"https://open.spotify.com/playlist/37i9dQZF1DX9wC1KY45plY",desc:"Feminine power & presence"}];
const GRATITUDE_PROMPTS=[["Something simple I'm grateful for today","Go one layer deeper — why does this matter?","What does having this say about who I am becoming?"]];
const VIS_SEEDS=["You wake up and $30K hit your account this month. What does your morning feel like?","A dream client just signed. How do you celebrate — alone, just you?","Your business runs while you rest. What does that freedom look like in your body?","You are fully expressed, financially free, deeply soft. Describe that version of you.","Someone asks how you built this. What do you tell them?"];

// Manifestation
const DESIRE_STARTERS=[
  {prefix:"I am",placeholder:"...a woman who receives with ease"},
  {prefix:"I have",placeholder:"...a business that generates $30K monthly"},
  {prefix:"I attract",placeholder:"...aligned clients who value my work"},
  {prefix:"I am becoming",placeholder:"...the most expressed version of myself"},
  {prefix:"I allow",placeholder:"...abundance to flow through me effortlessly"},
];
const SIGNS_PROMPTS=["A number sequence I keep seeing","A song that found me today","A conversation that felt like a sign","Something that showed up unexpectedly","A feeling I couldn't explain"];
const LETTING_GO_PROMPTS=[
  {field:"attachment",label:"What I'm holding onto too tightly",placeholder:"I keep trying to control..."},
  {field:"timeline",label:"A timeline I'm releasing",placeholder:"I release the need for this to happen by..."},
  {field:"howItLooks",label:"How I think it should look",placeholder:"I let go of needing it to look like..."},
  {field:"trust",label:"What I'm choosing to trust instead",placeholder:"I trust that the universe is..."},
];
const IDENTITY_SEEDS=[
  "She is the kind of woman who...",
  "In her next chapter, she...",
  "Money flows to her because...",
  "She built her empire by...",
  "Her softness is her superpower because...",
  "The version of me I'm stepping into today...",
];
// eslint-disable-next-line
const METHOD_STEPS=["script","369","desires","signs","release"];

const todayKey=()=>new Date().toISOString().split("T")[0];
const weekKey=()=>{const d=new Date(),diff=d.getDate()-d.getDay()+(d.getDay()===0?-6:1);return new Date(new Date().setDate(diff)).toISOString().split("T")[0];};
const monthKey=()=>new Date().toISOString().slice(0,7);
const fmtDate=()=>new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
const fmtCur=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n||0);
const greet=()=>{const h=new Date().getHours();return h<12?"Good morning":h<17?"Good afternoon":"Good evening";};
const ls={get:(k,fb)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):fb();}catch{return fb();}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}},};
const defDaily=()=>({reflections:{morning:"",midday:"",evening:""},innerDialogue:[],restPractices:[],revenueActions:[],softnessScore:null,affirmation:"",gratitude:""});
const defWeekly=()=>({reflections:{win:"",energy:"",money:"",soft:"",hard:"",next:""},energyScore:null,momentumScore:null,softnessScore:null});
const defGoals=()=>({months:{}});
const defVibe=()=>({freqScore:null,gratitude:["","",""],visualization:"",clearing:{thought:"",belief:"",story:"",choosing:""},playlistPlayed:[]});
const defManifest=()=>({
  script:"", scriptDate:null,
  affirmation369:{morning:["","",""],afternoon:["","","","","",""],night:["","","","","","","","",""]},
  desire369:"",
  desires:[{prefix:"I am",text:""},{prefix:"I have",text:""},{prefix:"I attract",text:""},{prefix:"I am becoming",text:""},{prefix:"I allow",text:""}],
  signs:[],
  release:{attachment:"",timeline:"",howItLooks:"",trust:""},
  identitySeed:"",
  completedMethods:[],
});

export default function App(){
  const[tab,setTab]=useState("today");
  const[daily,_setD]=useState(()=>ls.get("fd_"+todayKey(),defDaily));
  const[weekly,_setW]=useState(()=>ls.get("fw_"+weekKey(),defWeekly));
  const[goals,_setG]=useState(()=>ls.get("fg",defGoals));
  const[vibe,_setV]=useState(()=>ls.get("fv_"+todayKey(),defVibe));
  const[manifest,_setM]=useState(()=>ls.get("fm_"+todayKey(),defManifest));
  const[history,setHistory]=useState([]);
  const[daySection,setDaySection]=useState("morning");
  const[weekPrompt,setWeekPrompt]=useState("win");
  const[rpInput,setRpInput]=useState({products:"",retainers:""});
  const[flash,setFlash]=useState({day:false,week:false,rev:false,vibe:false,manifest:false});
  const[vibeStep,setVibeStep]=useState("freq");
  const[manifestStep,setManifestStep]=useState("script");
  const[visSeed]=useState(()=>VIS_SEEDS[Math.floor(Math.random()*VIS_SEEDS.length)]);
  const[identitySeed]=useState(()=>IDENTITY_SEEDS[Math.floor(Math.random()*IDENTITY_SEEDS.length)]);
  const[newSign,setNewSign]=useState("");
  const[signPrompt,setSignPrompt]=useState(SIGNS_PROMPTS[0]);
  const[streakData,setStreak]=useState({streak:0});
  const[manifestHistory,setManifestHistory]=useState([]);
  const[insight,setInsight]=useState(()=>ls.get("fi_"+weekKey(),()=>null));
  const[insightLoading,setInsightLoading]=useState(false);
  const[insightError,setInsightError]=useState(null);
  const[currentDay,setCurrentDay]=useState(todayKey);

  // Day-change detector — runs every 60 seconds
  useEffect(()=>{
    const check=()=>{
      const today=todayKey();
      if(today!==currentDay){
        setCurrentDay(today);
        _setD(ls.get("fd_"+today,defDaily));
        _setV(ls.get("fv_"+today,defVibe));
        _setM(ls.get("fm_"+today,defManifest));
        setInsight(ls.get("fi_"+weekKey(),()=>null));
      }
    };
    const timer=setInterval(check,60000);
    // Also check immediately on visibility change (app foregrounded)
    const onVisible=()=>{ if(document.visibilityState==="visible") check(); };
    document.addEventListener("visibilitychange",onVisible);
    return()=>{ clearInterval(timer); document.removeEventListener("visibilitychange",onVisible); };
  },[currentDay]);

  const setDaily=v=>{_setD(v);ls.set("fd_"+todayKey(),v);};
  const setWeekly=v=>{_setW(v);ls.set("fw_"+weekKey(),v);};
  const setGoals=v=>{_setG(v);ls.set("fg",v);};
  const setVibe=v=>{_setV(v);ls.set("fv_"+todayKey(),v);};
  const setManifest=v=>{_setM(v);ls.set("fm_"+todayKey(),v);};

  useEffect(()=>{
    const keys=Object.keys(localStorage).filter(k=>k.startsWith("fd_"));
    setHistory(keys.map(k=>({date:k.replace("fd_",""),...JSON.parse(localStorage.getItem(k))})).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,30));
    let streak=0;const sorted=[...keys].map(k=>k.replace("fd_","")).sort().reverse();
    const today=todayKey();
    for(let i=0;i<sorted.length;i++){const diff=Math.round((new Date(today)-new Date(sorted[i]))/(86400000));if(diff<=i+1)streak++;else break;}
    setStreak({streak});
    const mkeys=Object.keys(localStorage).filter(k=>k.startsWith("fm_"));
    setManifestHistory(mkeys.map(k=>({date:k.replace("fm_",""),...JSON.parse(localStorage.getItem(k))})).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,10));
  },[flash.day,flash.manifest]);

  const updD=(f,v)=>setDaily({...daily,[f]:v});
  const updDR=(s,v)=>updD("reflections",{...daily.reflections,[s]:v});
  const togD=(f,id)=>{const a=daily[f]||[];updD(f,a.includes(id)?a.filter(x=>x!==id):[...a,id]);};
  const updW=(f,v)=>setWeekly({...weekly,[f]:v});
  const updWR=(id,v)=>updW("reflections",{...weekly.reflections,[id]:v});
  const updV=(f,v)=>setVibe({...vibe,[f]:v});
  const updVG=(i,v)=>{const g=[...vibe.gratitude];g[i]=v;updV("gratitude",g);};
  const updVC=(f,v)=>updV("clearing",{...vibe.clearing,[f]:v});
  const togVP=id=>{const a=vibe.playlistPlayed||[];updV("playlistPlayed",a.includes(id)?a.filter(x=>x!==id):[...a,id]);};
  const updM=(f,v)=>setManifest({...manifest,[f]:v});
  const updMRelease=(f,v)=>updM("release",{...manifest.release,[f]:v});
  const updMDesire=(i,v)=>{const d=[...manifest.desires];d[i]={...d[i],text:v};updM("desires",d);};
  const upd369=(period,i,v)=>{const a={...manifest.affirmation369};a[period]=[...a[period]];a[period][i]=v;updM("affirmation369",a);};
  const addSign=()=>{if(!newSign.trim())return;updM("signs",[...manifest.signs,{text:newSign,prompt:signPrompt,date:todayKey()}]);setNewSign("");};
  const removeSign=i=>{const s=[...manifest.signs];s.splice(i,1);updM("signs",s);};
  const markMethod=id=>{const c=manifest.completedMethods||[];updM("completedMethods",c.includes(id)?c.filter(x=>x!==id):[...c,id]);};

  const mData=()=>goals.months[monthKey()]||{products:0,retainers:0};
  const mTotal=()=>(mData().products||0)+(mData().retainers||0);
  const mPct=()=>Math.min(100,Math.round((mTotal()/GOAL)*100));
  const bestEver=()=>Math.max(...Object.values(goals.months||{}).map(m=>(m.products||0)+(m.retainers||0)),0);

  const addRev=id=>{const val=parseFloat(rpInput[id]);if(isNaN(val)||val<=0)return;const m=monthKey(),ex=goals.months[m]||{products:0,retainers:0};setGoals({...goals,months:{...goals.months,[m]:{...ex,[id]:(ex[id]||0)+val}}});setRpInput({...rpInput,[id]:""});setFlash(f=>({...f,rev:true}));setTimeout(()=>setFlash(f=>({...f,rev:false})),2500);};
  const generateInsight = async () => {
    setInsightLoading(true);
    setInsightError(null);
    try {
      // Gather this week's data
      const weekDays = [];
      for(let i=6;i>=0;i--){
        const d=new Date(); d.setDate(d.getDate()-i);
        const key=d.toISOString().split("T")[0];
        const dayData=ls.get("fd_"+key,()=>null);
        const vibeData=ls.get("fv_"+key,()=>null);
        const manifestData=ls.get("fm_"+key,()=>null);
        if(dayData||vibeData||manifestData) weekDays.push({date:key,day:d.toLocaleDateString("en-US",{weekday:"long"}),daily:dayData,vibe:vibeData,manifest:manifestData});
      }
      const weeklyReview = ls.get("fw_"+weekKey(),()=>null);

      const prompt = `You are a wise, warm, strategic spiritual mentor — a blend of loving friend, business coach, and soulful guide. You are giving Larissa her weekly insight based on her personal practice data.

Here is Larissa's data from this week:

DAILY ENTRIES:
${weekDays.map(d=>`
${d.day} (${d.date}):
- Morning reflection: ${d.daily?.reflections?.morning||"not logged"}
- Evening reflection: ${d.daily?.reflections?.evening||"not logged"}  
- Inner dialogue patterns: ${(d.daily?.innerDialogue||[]).join(", ")||"none logged"}
- Rest practices: ${(d.daily?.restPractices||[]).join(", ")||"none logged"}
- Revenue actions: ${(d.daily?.revenueActions||[]).join(", ")||"none logged"}
- Softness score: ${d.daily?.softnessScore||"not rated"}/5
- Gratitude: ${d.daily?.gratitude||"not logged"}
- Affirmation: ${d.daily?.affirmation||"not logged"}
- Vibe/frequency score: ${d.vibe?.freqScore||"not logged"}/10
- Visualization: ${d.vibe?.visualization||"not logged"}
- Gratitude (level 3 - becoming): ${d.vibe?.gratitude?.[2]||"not logged"}
- Manifestation scripting: ${d.manifest?.script||"not logged"}
- Signs logged: ${(d.manifest?.signs||[]).map(s=>s.text).join(", ")||"none"}
- Desire statements: ${(d.manifest?.desires||[]).filter(x=>x.text).map(x=>x.prefix+" "+x.text).join("; ")||"none logged"}
- Letting go (choosing): ${d.manifest?.release?.trust||"not logged"}
`).join("")}

WEEKLY REFLECTION:
- Biggest win: ${weeklyReview?.reflections?.win||"not logged"}
- Energy: ${weeklyReview?.reflections?.energy||"not logged"}
- Money relationship: ${weeklyReview?.reflections?.money||"not logged"}
- Where she was soft: ${weeklyReview?.reflections?.soft||"not logged"}
- Where she was hard on herself: ${weeklyReview?.reflections?.hard||"not logged"}
- Intention for next week: ${weeklyReview?.reflections?.next||"not logged"}

REVENUE THIS MONTH: ${fmtCur(mTotal())} of $30,000 goal (${mPct()}%)

Please write Larissa a deeply personal, insightful weekly reading. Structure it as follows:

1. **This Week's Energy** (2-3 sentences) — reflect on the overall frequency and emotional tone of her week based on her actual entries
2. **What the Data Is Telling You** (3-4 sentences) — connect her vibe scores to her revenue actions, notice patterns between her inner dialogue and her softness scores, be specific and honest
3. **Your Manifestation Field** (2-3 sentences) — reflect on her scripting, signs, desire statements and what they reveal about where she is in her manifesting
4. **The Pattern Worth Noticing** (2-3 sentences) — name one specific pattern — positive or something to gently look at — that showed up across the week
5. **Your Invitation for Next Week** (2-3 sentences) — one soul-level invitation, not a to-do list, that would most support her growth

Speak directly to Larissa as "you". Be warm, wise, honest and poetic. Reference her actual words where possible. Do not be generic. This should feel like it was written specifically for her.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{role:"user",content:prompt}]
        })
      });
      const data = await response.json();
      const text = data.content?.[0]?.text || "Unable to generate insight.";
      const insightData = {text, generatedAt: new Date().toISOString(), weekKey: weekKey()};
      setInsight(insightData);
      ls.set("fi_"+weekKey(), insightData);
    } catch(err) {
      setInsightError("Something went wrong generating your insight. Try again. 🌸");
    }
    setInsightLoading(false);
  };

  const dayPct=(()=>{let s=0;if(daily.reflections?.morning)s++;if(daily.reflections?.evening)s++;if((daily.innerDialogue||[]).length>0)s++;if(daily.softnessScore)s++;if(daily.gratitude)s++;if((daily.revenueActions||[]).length>0)s++;return Math.round((s/6)*100);})();
  const vibePct=(()=>{let s=0;if(vibe.freqScore)s++;if((vibe.gratitude||[]).filter(Boolean).length===3)s++;if(vibe.visualization)s++;if(vibe.clearing?.choosing)s++;if((vibe.playlistPlayed||[]).length>0)s++;return Math.round((s/5)*100);})();
  const manifestPct=(()=>{let s=0;if(manifest.script)s++;if(manifest.affirmation369?.morning?.filter(Boolean).length>0)s++;if((manifest.desires||[]).some(d=>d.text))s++;if((manifest.signs||[]).length>0)s++;if(manifest.release?.trust)s++;return Math.round((s/5)*100);})();

  const vibeColor=score=>score>=8?P.gold:score>=5?P.sage:score>=3?P.blush:P.mist;
  const vibeHistory=(()=>{const days=[];for(let i=13;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const key=d.toISOString().split("T")[0];const v=ls.get("fv_"+key,()=>null);days.push({date:key,score:v?.freqScore||0,label:d.toLocaleDateString("en-US",{weekday:"short"}).slice(0,1)});}return days;})();
  const allMonths=(()=>Object.keys(goals.months||{}).sort().reverse().slice(0,6).map(m=>{const d=goals.months[m],tot=(d.products||0)+(d.retainers||0);return{m,tot,products:d.products||0,retainers:d.retainers||0,label:new Date(m+"-15").toLocaleDateString("en-US",{month:"short",year:"2-digit"})};})());

  const css=`
    @keyframes glow{0%,100%{box-shadow:0 0 10px ${P.gold}44}50%{box-shadow:0 0 28px ${P.gold}88}}
    @keyframes starFloat{0%,100%{transform:translateY(0) scale(1);opacity:.6}50%{transform:translateY(-6px) scale(1.1);opacity:1}}
    @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    @keyframes shimmer{0%{opacity:.5}50%{opacity:1}100%{opacity:.5}}
    .manifest-card{animation:fadeUp .35s ease forwards}
    .streak-glow{animation:glow 2.5s ease-in-out infinite}
    .star{animation:starFloat 3s ease-in-out infinite}
    textarea:focus,input:focus{border-color:${P.violet}!important;outline:none}
    ::-webkit-scrollbar{width:4px;height:4px}
    ::-webkit-scrollbar-track{background:transparent}
    ::-webkit-scrollbar-thumb{background:${P.mist};border-radius:4px}
  `;

  const st={
    root:{fontFamily:F.body,background:P.cream,minHeight:"100vh",color:P.plum,overflowX:"hidden"},
    bg1:{position:"fixed",top:"-120px",right:"-80px",width:"420px",height:"420px",borderRadius:"50%",background:`radial-gradient(circle,${P.blush}55,transparent 70%)`,pointerEvents:"none",zIndex:0},
    bg2:{position:"fixed",bottom:"-100px",left:"-60px",width:"360px",height:"360px",borderRadius:"50%",background:`radial-gradient(circle,${P.sage}44,transparent 70%)`,pointerEvents:"none",zIndex:0},
    bg3:{position:"fixed",top:"35%",right:"-40px",width:"220px",height:"220px",borderRadius:"50%",background:`radial-gradient(circle,${P.violet}18,transparent 70%)`,pointerEvents:"none",zIndex:0},
    wrap:{maxWidth:"700px",margin:"0 auto",padding:"0 18px 110px",position:"relative",zIndex:1},
    hdr:{textAlign:"center",padding:"36px 0 20px",borderBottom:`1px solid ${P.mist}`,marginBottom:"22px"},
    htitle:{fontFamily:F.display,fontSize:"clamp(21px,5vw,32px)",fontWeight:400,color:P.plum,margin:"0 0 4px"},
    hdate:{fontFamily:F.label,fontSize:"11px",color:P.rose,textTransform:"uppercase",letterSpacing:"0.12em",fontWeight:500},
    hgreet:{fontFamily:F.body,fontSize:"15px",color:P.mauve,fontStyle:"italic",margin:"6px 0 0"},
    prow:{display:"flex",gap:"10px",alignItems:"center",marginTop:"12px"},
    pbar:{flex:1,background:P.mist,borderRadius:"20px",height:"4px",overflow:"hidden"},
    pfill:(p,c)=>({height:"100%",borderRadius:"20px",background:`linear-gradient(90deg,${c},${c}cc)`,width:`${p}%`,transition:"width .6s ease"}),
    plbl:{fontFamily:F.label,fontSize:"10px",minWidth:"28px",textAlign:"right"},
    tabs:{display:"flex",gap:"2px",background:P.mist,borderRadius:"40px",padding:"3px",marginBottom:"22px",overflowX:"auto"},
    tab:a=>({flex:"0 0 auto",padding:"8px 10px",borderRadius:"36px",border:"none",background:a?P.plum:"transparent",color:a?P.cream:P.mauve,fontFamily:F.label,fontSize:"11px",fontWeight:a?600:400,letterSpacing:"0.03em",cursor:"pointer",transition:"all .3s",whiteSpace:"nowrap"}),
    card:{background:P.white,borderRadius:"18px",padding:"20px",marginBottom:"14px",boxShadow:`0 2px 14px ${P.blush}44`,border:`1px solid ${P.mist}`},
    mCard:{background:`linear-gradient(160deg,${P.deepViolet},#2D1B4E)`,borderRadius:"18px",padding:"20px",marginBottom:"14px",boxShadow:`0 4px 28px ${P.violet}44`,border:`1px solid ${P.violet}44`,position:"relative",overflow:"hidden"},
    vibeCard:{background:`linear-gradient(135deg,${P.plum}f8,#2a1a2e)`,borderRadius:"18px",padding:"20px",marginBottom:"14px",boxShadow:`0 4px 22px ${P.plum}55`,border:`1px solid ${P.gold}33`},
    ctitle:{fontFamily:F.display,fontSize:"17px",fontWeight:400,color:P.plum,marginBottom:"3px"},
    vtitle:{fontFamily:F.display,fontSize:"17px",fontWeight:400,color:P.gold,marginBottom:"3px"},
    mtitle:{fontFamily:F.display,fontSize:"17px",fontWeight:400,color:P.starlight,marginBottom:"3px"},
    csub:{fontFamily:F.body,fontSize:"13px",color:P.mauve,fontStyle:"italic",marginBottom:"14px"},
    vsub:{fontFamily:F.body,fontSize:"13px",color:`${P.gold}99`,fontStyle:"italic",marginBottom:"14px"},
    msub:{fontFamily:F.body,fontSize:"13px",color:`${P.starlight}77`,fontStyle:"italic",marginBottom:"14px"},
    stabs:{display:"flex",gap:"6px",marginBottom:"11px",flexWrap:"wrap"},
    stab:(a,c)=>({padding:"5px 12px",borderRadius:"20px",border:`1.5px solid ${a?c:P.mist}`,background:a?c+"22":"transparent",color:a?P.plum:P.mauve,fontFamily:F.label,fontSize:"11px",fontWeight:a?600:400,cursor:"pointer",transition:"all .2s"}),
    ta:{width:"100%",minHeight:"88px",border:`1.5px solid ${P.mist}`,borderRadius:"12px",padding:"10px 12px",fontFamily:F.body,fontSize:"15px",color:P.plum,background:P.cream,resize:"vertical",outline:"none",boxSizing:"border-box",lineHeight:1.6},
    vta:{width:"100%",minHeight:"88px",border:`1.5px solid ${P.gold}44`,borderRadius:"12px",padding:"10px 12px",fontFamily:F.body,fontSize:"15px",color:P.cream,background:"#ffffff0d",resize:"vertical",outline:"none",boxSizing:"border-box",lineHeight:1.6},
    mta:{width:"100%",minHeight:"88px",border:`1.5px solid ${P.violet}55`,borderRadius:"12px",padding:"10px 12px",fontFamily:F.body,fontSize:"15px",color:P.starlight,background:"#ffffff08",resize:"vertical",outline:"none",boxSizing:"border-box",lineHeight:1.6},
    prompt:{fontFamily:F.body,fontStyle:"italic",fontSize:"14px",color:P.rose,marginBottom:"8px"},
    vprompt:{fontFamily:F.body,fontStyle:"italic",fontSize:"14px",color:`${P.gold}cc`,marginBottom:"8px"},
    mprompt:{fontFamily:F.body,fontStyle:"italic",fontSize:"14px",color:`${P.violet}cc`,marginBottom:"8px"},
    chips:{display:"flex",flexWrap:"wrap",gap:"8px"},
    chip:a=>({padding:"8px 14px",borderRadius:"40px",border:`1.5px solid ${a?P.rose:P.mist}`,background:a?P.rose:"transparent",color:a?"#fff":P.plum,fontFamily:F.label,fontSize:"12px",cursor:"pointer",transition:"all .22s",fontWeight:a?600:400}),
    scale:{display:"flex",gap:"5px",flexWrap:"wrap"},
    sBtn:a=>({flex:1,minWidth:"44px",padding:"7px 3px",borderRadius:"9px",border:`2px solid ${a?P.mauve:P.mist}`,background:a?P.mauve:"transparent",color:a?"#fff":P.mauve,fontFamily:F.label,fontSize:"10px",cursor:"pointer",textAlign:"center",transition:"all .2s",fontWeight:a?700:400}),
    inp:{width:"100%",border:`1.5px solid ${P.mist}`,borderRadius:"12px",padding:"10px 12px",fontFamily:F.body,fontSize:"15px",color:P.plum,background:P.cream,outline:"none",boxSizing:"border-box"},
    vinp:{width:"100%",border:`1.5px solid ${P.gold}44`,borderRadius:"12px",padding:"10px 12px",fontFamily:F.body,fontSize:"15px",color:P.cream,background:"#ffffff0d",outline:"none",boxSizing:"border-box"},
    minp:{width:"100%",border:`1.5px solid ${P.violet}55`,borderRadius:"12px",padding:"10px 12px",fontFamily:F.body,fontSize:"15px",color:P.starlight,background:"#ffffff08",outline:"none",boxSizing:"border-box"},
    saveBtn:(done,c1,c2)=>({width:"100%",padding:"14px",borderRadius:"50px",border:"none",background:done?P.sage:`linear-gradient(135deg,${c1||P.rose},${c2||P.mauve})`,color:"#fff",fontFamily:F.label,fontSize:"13px",fontWeight:600,letterSpacing:"0.1em",cursor:"pointer",transition:"all .4s",textTransform:"uppercase",marginTop:"6px"}),
    bigNum:{fontFamily:F.display,fontSize:"36px",fontWeight:400,color:P.plum,lineHeight:1,margin:"0 0 3px"},
    goalMeta:{fontFamily:F.label,fontSize:"11px",color:P.mauve,letterSpacing:"0.07em",textTransform:"uppercase"},
    gbar:{background:P.mist,borderRadius:"20px",height:"8px",overflow:"hidden",margin:"7px 0 5px"},
    gfill:p=>({height:"100%",borderRadius:"20px",background:p>=100?`linear-gradient(90deg,${P.sage},${P.gold})`:`linear-gradient(90deg,${P.gold},${P.rose})`,width:`${p}%`,transition:"width .8s ease"}),
    streamCard:c=>({flex:1,minWidth:"125px",background:c+"18",borderRadius:"12px",padding:"12px 14px",border:`1.5px solid ${c}44`}),
    sLabel:{fontFamily:F.label,fontSize:"10px",textTransform:"uppercase",letterSpacing:"0.08em",color:P.mauve,marginBottom:"3px"},
    sAmt:{fontFamily:F.display,fontSize:"19px",fontWeight:500,color:P.plum},
    revRow:{display:"flex",gap:"6px",alignItems:"center",marginTop:"8px"},
    revInp:{flex:1,border:`1.5px solid ${P.mist}`,borderRadius:"8px",padding:"8px 10px",fontFamily:F.label,fontSize:"12px",color:P.plum,background:P.cream,outline:"none"},
    revBtn:c=>({padding:"8px 13px",borderRadius:"8px",border:"none",background:c,color:"#fff",fontFamily:F.label,fontSize:"11px",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}),
    barBg:{background:P.mist,borderRadius:"6px",height:"6px",overflow:"hidden"},
    barFill:(p,c)=>({height:"100%",borderRadius:"6px",background:c,width:`${Math.min(100,p)}%`,transition:"width .6s ease"}),
    div:{border:"none",borderTop:`1px solid ${P.mist}`,margin:"16px 0"},
    vdiv:{border:"none",borderTop:`1px solid ${P.gold}33`,margin:"16px 0"},
    mdiv:{border:"none",borderTop:`1px solid ${P.violet}33`,margin:"16px 0"},
    badge:c=>({display:"inline-block",padding:"2px 8px",borderRadius:"20px",background:c+"22",color:c,fontFamily:F.label,fontSize:"10px",fontWeight:600,letterSpacing:"0.06em",textTransform:"uppercase"}),
    wPBtn:a=>({padding:"6px 11px",borderRadius:"20px",border:`1.5px solid ${a?P.gold:P.mist}`,background:a?P.gold+"22":"transparent",color:a?P.plum:P.mauve,fontFamily:F.label,fontSize:"11px",fontWeight:a?600:400,cursor:"pointer",transition:"all .2s"}),
    histItem:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 15px",borderRadius:"11px",background:P.cream,border:`1px solid ${P.mist}`,marginBottom:"7px"},
    dots:{display:"flex",gap:"3px"},
    dot:(f,c)=>({width:"6px",height:"6px",borderRadius:"50%",background:f?(c||P.rose):P.mist}),
    streakCard:{background:`linear-gradient(135deg,${P.gold}18,${P.amber}10)`,borderRadius:"14px",padding:"16px",border:`1.5px solid ${P.gold}44`,marginBottom:"14px",display:"flex",gap:"16px",alignItems:"center",justifyContent:"center"},
    streakNum:{fontFamily:F.display,fontSize:"44px",fontWeight:400,color:P.gold,lineHeight:1},
    vibeBarWrap:{display:"flex",alignItems:"flex-end",gap:"3px",height:"44px",marginTop:"7px"},
    vibeBar:s=>({flex:1,borderRadius:"4px 4px 0 0",background:s?`linear-gradient(to top,${P.gold},${P.amber})`:`${P.mist}`,height:s?`${Math.max(8,(s/10)*100)}%`:"8px",transition:"height .5s ease",minHeight:"4px"}),
    freqOrb:s=>({width:"58px",height:"58px",borderRadius:"50%",background:s?`radial-gradient(circle,${vibeColor(s)},${vibeColor(s)}88)`:"transparent",border:`2px solid ${s?vibeColor(s):P.mist}`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:F.display,fontSize:"18px",fontWeight:400,color:s?P.plum:P.mist,cursor:"pointer",transition:"all .3s",boxShadow:s?`0 0 18px ${vibeColor(s)}66`:"none"}),
    stepNav:{display:"flex",gap:"5px",marginBottom:"18px",justifyContent:"center"},
    stepDot:(a,done)=>({width:"7px",height:"7px",borderRadius:"50%",background:done?P.gold:a?P.cream:P.cream+"44",border:`1.5px solid ${done?P.gold:a?P.cream:P.cream+"44"}`,cursor:"pointer",transition:"all .3s"}),
    mStepNav:{display:"flex",gap:"5px",marginBottom:"18px",justifyContent:"center"},
    mStepDot:(a,done)=>({width:"7px",height:"7px",borderRadius:"50%",background:done?P.violet:a?P.starlight:P.starlight+"33",border:`1.5px solid ${done?P.violet:a?P.starlight:P.starlight+"33"}`,cursor:"pointer",transition:"all .3s"}),
    playCard:a=>({padding:"12px 14px",borderRadius:"13px",border:`1.5px solid ${a?P.gold:P.gold+"33"}`,background:a?P.gold+"22":"transparent",cursor:"pointer",transition:"all .25s",marginBottom:"9px",display:"flex",gap:"11px",alignItems:"center"}),
    gratLevel:i=>({background:[P.blush+"22",P.rose+"15",P.gold+"18"][i],borderRadius:"13px",padding:"13px",marginBottom:"11px",border:`1.5px solid ${[P.blush,P.rose,P.gold][i]}44`}),
    // manifest specific
    methodTab:(a,done)=>({flex:1,padding:"9px 4px",borderRadius:"10px",border:`1.5px solid ${done?P.violet:a?P.starlight:P.starlight+"22"}`,background:done?P.violet+"33":a?P.starlight+"15":"transparent",color:done?P.violet:a?P.starlight:P.starlight+"44",fontFamily:F.label,fontSize:"10px",fontWeight:a||done?600:400,cursor:"pointer",textAlign:"center",transition:"all .25s",letterSpacing:"0.04em"}),
    desireRow:{display:"flex",gap:"8px",alignItems:"center",marginBottom:"10px"},
    desirePrefix:{fontFamily:F.display,fontSize:"16px",color:P.violet,minWidth:"100px",fontStyle:"italic"},
    signTag:{display:"inline-flex",alignItems:"center",gap:"6px",padding:"6px 12px",borderRadius:"20px",background:`${P.violet}22`,border:`1px solid ${P.violet}44`,fontFamily:F.body,fontSize:"13px",color:P.starlight,margin:"4px",fontStyle:"italic"},
    identityCard:{background:`linear-gradient(135deg,${P.violet}22,${P.indigo}18)`,borderRadius:"14px",padding:"16px",marginBottom:"14px",border:`1.5px solid ${P.violet}44`},
    manifestLogItem:{padding:"13px 15px",borderRadius:"12px",background:"#ffffff08",border:`1px solid ${P.violet}33`,marginBottom:"8px"},
    progressRing:{position:"relative",width:"56px",height:"56px"},
  };

  // eslint-disable-next-line
  const VIBE_STEPS=["freq","gratitude","visualization","clearing","playlist"];

  return(
    <div style={st.root}>
      <style>{css}</style>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Jost:wght@400;500;600&display=swap" rel="stylesheet"/>
      <div style={st.bg1}/><div style={st.bg2}/><div style={st.bg3}/>
      <div style={st.wrap}>

        {/* ── Header ── */}
        <div style={st.hdr}>
          <div style={st.hdate}>{fmtDate()}</div>
          <h1 style={st.htitle}>Your Feminine Practice</h1>
          <p style={st.hgreet}>{greet()}, Larissa 🌸</p>
          {[["Daily",dayPct,P.rose],["Vibe ✨",vibePct,P.gold],["Manifest 🌙",manifestPct,P.violet]].map(([lbl,pct,c])=>(
            <div key={lbl} style={st.prow}>
              <span style={{fontFamily:F.label,fontSize:"10px",color:c,minWidth:"66px"}}>{lbl}</span>
              <div style={st.pbar}><div style={st.pfill(pct,c)}/></div>
              <span style={{...st.plbl,color:c}}>{pct}%</span>
            </div>
          ))}
        </div>

        {/* ── Tabs ── */}
        <div style={st.tabs}>
          {[["today","Today"],["vibe","✨ Vibe"],["manifest","🌙 Manifest"],["goals","$30K"],["weekly","Week"],["insight","🔮 Insight"],["history","Journey"]].map(([id,lbl])=>(
            <button key={id} style={st.tab(tab===id)} onClick={()=>setTab(id)}>{lbl}</button>
          ))}
        </div>

        {/* ────────── TODAY ────────── */}
        {tab==="today"&&<>
          <div style={st.card}><div style={st.ctitle}>Daily Reflections</div><div style={st.csub}>Three moments of honest pause</div>
            <div style={st.stabs}>{Object.entries(DAY_SECTIONS).map(([k,s])=>(<button key={k} style={st.stab(daySection===k,s.color)} onClick={()=>setDaySection(k)}>{s.icon} {s.label}</button>))}</div>
            <p style={st.prompt}>"{DAY_SECTIONS[daySection].prompt}"</p>
            <textarea style={st.ta} placeholder="Write freely, without judgment..." value={daily.reflections?.[daySection]||""} onChange={e=>updDR(daySection,e.target.value)}/>
          </div>
          <div style={st.card}><div style={st.ctitle}>Inner Dialogue Check-In</div><div style={st.csub}>What showed up in your mind today?</div>
            <div style={st.chips}>{INNER.map(p=>(<button key={p.id} style={st.chip((daily.innerDialogue||[]).includes(p.id))} onClick={()=>togD("innerDialogue",p.id)}>{p.icon} {p.label}</button>))}</div>
          </div>
          <div style={st.card}><div style={st.ctitle}>Rest Practice</div><div style={st.csub}>Softness is not laziness. It's wisdom.</div>
            <div style={st.chips}>{REST.map(p=>(<button key={p.id} style={st.chip((daily.restPractices||[]).includes(p.id))} onClick={()=>togD("restPractices",p.id)}>{p.icon} {p.label}</button>))}</div>
          </div>
          <div style={st.card}><div style={st.ctitle}>Revenue Actions Today</div><div style={st.csub}>What moved you toward $30K?</div>
            <div style={st.chips}>{REV_ACTIONS.map(a=>(<button key={a.id} style={st.chip((daily.revenueActions||[]).includes(a.id))} onClick={()=>togD("revenueActions",a.id)}>{a.label}</button>))}</div>
          </div>
          <div style={st.card}><div style={st.ctitle}>Softness Score</div><div style={st.csub}>How open did you feel today?</div>
            <div style={st.scale}>{SOFT_SCALE.map(sc=>(<button key={sc.val} style={st.sBtn(daily.softnessScore===sc.val)} onClick={()=>updD("softnessScore",sc.val)}><div style={{fontSize:"12px",marginBottom:"2px"}}>{"🌸".repeat(Math.min(sc.val,3))}</div><div>{sc.label}</div></button>))}</div>
          </div>
          <div style={st.card}><div style={st.ctitle}>One Thing I'm Grateful For</div><div style={st.csub}>Receiving begins with noticing</div>
            <input style={st.inp} placeholder="Even something small..." value={daily.gratitude||""} onChange={e=>updD("gratitude",e.target.value)}/>
          </div>
          <div style={st.card}><div style={st.ctitle}>Today's Affirmation</div><div style={st.csub}>Write one to yourself, from softness</div>
            <input style={st.inp} placeholder="I am allowed to..." value={daily.affirmation||""} onChange={e=>updD("affirmation",e.target.value)}/>
          </div>
          <button style={st.saveBtn(flash.day)} onClick={()=>{ls.set("fd_"+todayKey(),daily);setFlash(f=>({...f,day:true}));setTimeout(()=>setFlash(f=>({...f,day:false})),3000);}}>
            {flash.day?"✓ Saved with love":"Complete Today's Practice"}
          </button>
        </>}

        {/* ────────── MANIFEST ────────── */}
        {tab==="manifest"&&<>

          {/* Identity card */}
          <div style={st.mCard} className="manifest-card">
            <div style={{position:"absolute",top:"12px",right:"16px",fontSize:"22px",opacity:.4}} className="star">🌟</div>
            <div style={{position:"absolute",bottom:"16px",right:"40px",fontSize:"14px",opacity:.25}} className="star">✦</div>
            <div style={st.mtitle}>Identity & Becoming</div>
            <div style={st.msub}>You are not waiting to become her. You are already her, remembering.</div>
            <div style={st.identityCard}>
              <div style={{fontFamily:F.label,fontSize:"10px",color:`${P.violet}cc`,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"6px"}}>Today's identity seed 🌱</div>
              <p style={{fontFamily:F.display,fontStyle:"italic",fontSize:"17px",color:P.starlight,margin:"0 0 12px",lineHeight:1.5}}>"{identitySeed}"</p>
              <textarea style={st.mta} placeholder="Continue this sentence as the woman you are becoming..." value={manifest.script&&manifest.identitySeed===identitySeed?manifest.script:""} onChange={e=>updM("script",e.target.value)}/>
            </div>
            <div style={{display:"flex",gap:"6px",flexWrap:"wrap",marginTop:"4px"}}>
              {(manifest.completedMethods||[]).map(m=>(<span key={m} style={st.badge(P.violet)}>✓ {m}</span>))}
            </div>
          </div>

          {/* Method navigator */}
          <div style={st.mCard} className="manifest-card">
            <div style={st.mtitle}>Daily Methods</div>
            <div style={st.msub}>Five practices, one after the other, or whatever calls to you today</div>
            <div style={{display:"flex",gap:"5px",marginBottom:"18px",flexWrap:"wrap"}}>
              {[["script","📝 Script"],["369","🔢 369"],["desires","💫 Desires"],["signs","🪄 Signs"],["release","🫧 Release"]].map(([id,lbl])=>(
                <button key={id} style={st.methodTab(manifestStep===id,(manifest.completedMethods||[]).includes(id))} onClick={()=>setManifestStep(id)}>{lbl}</button>
              ))}
            </div>

            {/* SCRIPTING */}
            {manifestStep==="script"&&<div className="manifest-card">
              <p style={st.mprompt}>"Write as if it has already happened. Present tense, past tense, fully felt."</p>
              <div style={{fontFamily:F.label,fontSize:"10px",color:`${P.violet}88`,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"8px"}}>Today's scripting session</div>
              <textarea style={{...st.mta,minHeight:"130px"}} placeholder={"Today I woke up and everything felt different. I am the woman who..."} value={manifest.script||""} onChange={e=>updM("script",e.target.value)}/>
              <button style={{...st.saveBtn(false,P.violet,P.indigo),marginTop:"10px"}} onClick={()=>{markMethod("script");setManifestStep("369");}}>Mark Complete + Next → 🔢</button>
            </div>}

            {/* 369 METHOD */}
            {manifestStep==="369"&&<div className="manifest-card">
              <p style={st.mprompt}>"Write your desire 3× now. Return for 6× afternoon. 9× tonight."</p>
              <div style={{fontFamily:F.label,fontSize:"10px",color:`${P.violet}88`,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:"6px"}}>Your 369 affirmation</div>
              <input style={{...st.minp,marginBottom:"14px"}} placeholder="I am a magnet for aligned clients and abundant income..." value={manifest.desire369||""} onChange={e=>updM("desire369",e.target.value)}/>
              {[["morning","Write 3×",3],["afternoon","Write 6×",6],["night","Write 9×",9]].map(([period,label,count])=>(
                <div key={period} style={{marginBottom:"14px"}}>
                  <div style={{fontFamily:F.label,fontSize:"11px",color:P.starlight,fontWeight:600,marginBottom:"6px"}}>
                    {period==="morning"?"🌅":period==="afternoon"?"🌿":"🌙"} {label}
                  </div>
                  {Array.from({length:count}).map((_,i)=>(
                    <input key={i} style={{...st.minp,marginBottom:"6px",fontSize:"14px",opacity:(manifest.affirmation369?.[period]?.[i])?1:0.5}}
                      placeholder={`${i+1}. ${manifest.desire369||"Write your affirmation..."}`}
                      value={manifest.affirmation369?.[period]?.[i]||""} onChange={e=>upd369(period,i,e.target.value)}/>
                  ))}
                </div>
              ))}
              <button style={{...st.saveBtn(false,P.violet,P.indigo),marginTop:"8px"}} onClick={()=>{markMethod("369");setManifestStep("desires");}}>Mark Complete + Next → 💫</button>
            </div>}

            {/* DESIRE STATEMENTS */}
            {manifestStep==="desires"&&<div className="manifest-card">
              <p style={st.mprompt}>"Complete each statement as the woman you already are."</p>
              {(manifest.desires||[]).map((d,i)=>(
                <div key={i} style={st.desireRow}>
                  <div style={st.desirePrefix}>{d.prefix}</div>
                  <input style={{...st.minp,flex:1}} placeholder={DESIRE_STARTERS[i]?.placeholder||"..."} value={d.text||""} onChange={e=>updMDesire(i,e.target.value)}/>
                </div>
              ))}
              <button style={{...st.saveBtn(false,P.violet,P.indigo),marginTop:"10px"}} onClick={()=>{markMethod("desires");setManifestStep("signs");}}>Mark Complete + Next → 🪄</button>
            </div>}

            {/* SIGNS & SYNCHRONICITIES */}
            {manifestStep==="signs"&&<div className="manifest-card">
              <p style={st.mprompt}>"The universe is always talking. What did you notice today?"</p>
              <div style={{marginBottom:"12px"}}>
                <div style={{fontFamily:F.label,fontSize:"10px",color:`${P.violet}88`,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:"6px"}}>Type of sign</div>
                <div style={{display:"flex",gap:"6px",flexWrap:"wrap",marginBottom:"10px"}}>
                  {SIGNS_PROMPTS.map(p=>(<button key={p} style={{padding:"5px 11px",borderRadius:"20px",border:`1.5px solid ${signPrompt===p?P.violet:P.starlight+"22"}`,background:signPrompt===p?P.violet+"33":"transparent",color:signPrompt===p?P.starlight:P.starlight+"66",fontFamily:F.label,fontSize:"10px",cursor:"pointer",transition:"all .2s"}} onClick={()=>setSignPrompt(p)}>{p}</button>))}
                </div>
                <div style={{display:"flex",gap:"8px"}}>
                  <input style={{...st.minp,flex:1}} placeholder="Describe what you noticed..." value={newSign} onChange={e=>setNewSign(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addSign()}/>
                  <button style={{padding:"10px 16px",borderRadius:"10px",border:"none",background:P.violet,color:"#fff",fontFamily:F.label,fontSize:"12px",fontWeight:600,cursor:"pointer"}} onClick={addSign}>+ Add</button>
                </div>
              </div>
              {(manifest.signs||[]).length>0&&<div style={{marginTop:"10px"}}>
                {(manifest.signs||[]).map((s,i)=>(
                  <div key={i} style={st.signTag}>
                    <span style={{fontSize:"12px"}}>🪄</span>
                    <span style={{flex:1}}><em style={{color:`${P.starlight}66`,fontSize:"11px"}}>{s.prompt}: </em>{s.text}</span>
                    <span onClick={()=>removeSign(i)} style={{cursor:"pointer",color:`${P.starlight}44`,fontSize:"11px"}}>✕</span>
                  </div>
                ))}
              </div>}
              {(manifest.signs||[]).length===0&&<p style={{fontFamily:F.body,fontStyle:"italic",fontSize:"13px",color:`${P.starlight}44`}}>No signs logged yet — stay open today 🌙</p>}
              <button style={{...st.saveBtn(false,P.violet,P.indigo),marginTop:"12px"}} onClick={()=>{markMethod("signs");setManifestStep("release");}}>Mark Complete + Next → 🫧</button>
            </div>}

            {/* LETTING GO */}
            {manifestStep==="release"&&<div className="manifest-card">
              <p style={st.mprompt}>"Manifestation is 50% asking, 50% releasing. Let it go with love."</p>
              {LETTING_GO_PROMPTS.map(row=>(
                <div key={row.field} style={{marginBottom:"12px"}}>
                  <div style={{fontFamily:F.label,fontSize:"10px",color:`${P.starlight}66`,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:"5px"}}>{row.label}</div>
                  <input style={st.minp} placeholder={row.placeholder} value={manifest.release?.[row.field]||""} onChange={e=>updMRelease(row.field,e.target.value)}/>
                </div>
              ))}
              {manifest.release?.trust&&<div style={{textAlign:"center",fontFamily:F.body,fontStyle:"italic",fontSize:"16px",color:P.violet,padding:"10px 0",lineHeight:1.5}}>✨ "{manifest.release.trust}"</div>}
              <button style={{...st.saveBtn((manifest.completedMethods||[]).length>=4,P.violet,P.indigo),marginTop:"10px"}}
                onClick={()=>{markMethod("release");ls.set("fm_"+todayKey(),manifest);setFlash(f=>({...f,manifest:true}));setTimeout(()=>setFlash(f=>({...f,manifest:false})),3000);}}>
                {flash.manifest?"✓ Manifestation practice complete 🌙":"Complete & Save Manifestation Practice"}
              </button>
            </div>}
          </div>

          {/* All-time signs across days */}
          {manifestHistory.some(d=>(d.signs||[]).length>0)&&<div style={st.mCard}>
            <div style={st.mtitle}>Signs Archive</div>
            <div style={st.msub}>Every sign is confirmation you're on the right path</div>
            {manifestHistory.filter(d=>(d.signs||[]).length>0).slice(0,5).map(entry=>(
              <div key={entry.date} style={st.manifestLogItem}>
                <div style={{fontFamily:F.label,fontSize:"10px",color:`${P.violet}88`,marginBottom:"6px"}}>{new Date(entry.date+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}</div>
                {(entry.signs||[]).map((s,i)=>(<div key={i} style={{fontFamily:F.body,fontStyle:"italic",fontSize:"13px",color:P.starlight,marginBottom:"3px"}}>🪄 {s.text}</div>))}
              </div>
            ))}
          </div>}

          {/* Vibe connection */}
          <div style={st.mCard}>
            <div style={st.mtitle}>Manifestation × Frequency</div>
            <div style={st.msub}>Your vibe is your signal to the universe</div>
            <div style={{display:"flex",gap:"14px",alignItems:"center"}}>
              <div style={{textAlign:"center"}}>
                <div style={{fontFamily:F.display,fontSize:"36px",color:vibe.freqScore?vibeColor(vibe.freqScore):P.starlight+"33",lineHeight:1}}>{vibe.freqScore||"—"}</div>
                <div style={{fontFamily:F.label,fontSize:"10px",color:`${P.starlight}66`,textTransform:"uppercase",letterSpacing:"0.07em"}}>Today's freq</div>
              </div>
              <div style={{flex:1}}>
                <div style={{fontFamily:F.body,fontStyle:"italic",fontSize:"14px",color:P.starlight,lineHeight:1.5}}>
                  {!vibe.freqScore?"Complete your vibe check-in to see your signal strength.":
                   vibe.freqScore>=8?"Your signal is strong. What you're calling in is on its way. ✨":
                   vibe.freqScore>=5?"Good foundation. Your practices are raising your frequency. 🌿":
                   "Lower frequency today — that's okay. Clarity sometimes looks like contrast. 🌸"}
                </div>
                {!vibe.freqScore&&<button style={{marginTop:"8px",padding:"7px 14px",borderRadius:"20px",border:`1px solid ${P.violet}55`,background:"transparent",color:P.violet,fontFamily:F.label,fontSize:"11px",cursor:"pointer"}} onClick={()=>setTab("vibe")}>→ Go to Vibe tab</button>}
              </div>
            </div>
          </div>
        </>}

        {/* ────────── HIGH VIBE ────────── */}
        {tab==="vibe"&&<>
          <div style={{...st.streakCard}} className="streak-glow">
            <div style={{textAlign:"center"}}><div style={st.streakNum}>{streakData.streak}</div><div style={{fontFamily:F.label,fontSize:"11px",color:P.gold,textTransform:"uppercase",letterSpacing:"0.08em"}}>Day Streak 🔥</div></div>
            <div style={{width:"1px",background:P.gold+"44",alignSelf:"stretch"}}/>
            <div style={{textAlign:"center"}}><div style={{fontFamily:F.display,fontSize:"26px",color:`${P.gold}bb`,lineHeight:1}}>{vibeHistory.filter(d=>d.score>0).length}</div><div style={{fontFamily:F.label,fontSize:"11px",color:`${P.gold}88`,textTransform:"uppercase",letterSpacing:"0.08em"}}>Days Logged</div></div>
            <div style={{width:"1px",background:P.gold+"44",alignSelf:"stretch"}}/>
            <div style={{textAlign:"center"}}><div style={{fontFamily:F.display,fontSize:"26px",color:`${P.gold}bb`,lineHeight:1}}>{vibeHistory.filter(d=>d.score>0).length>0?Math.round(vibeHistory.filter(d=>d.score>0).reduce((a,d)=>a+d.score,0)/vibeHistory.filter(d=>d.score>0).length*10)/10:"—"}</div><div style={{fontFamily:F.label,fontSize:"11px",color:`${P.gold}88`,textTransform:"uppercase",letterSpacing:"0.08em"}}>Avg Freq</div></div>
          </div>
          <div style={st.vibeCard}>
            <div style={st.vtitle}>14-Day Frequency</div><div style={st.vsub}>Your energy, mapped over time</div>
            <div style={st.vibeBarWrap}>{vibeHistory.map((d,i)=>(<div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"3px"}}><div style={st.vibeBar(d.score)}/><div style={{fontFamily:F.label,fontSize:"9px",color:d.score?P.gold:P.cream+"44"}}>{d.label}</div></div>))}</div>
          </div>
          <div style={st.vibeCard}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"4px"}}>
              <div><div style={st.vtitle}>{["freq","gratitude","visualization","clearing","playlist"].map((s,i)=>vibeStep===s?["Frequency Check-In","Gratitude Amplification","$30K Visualization","Energy Clearing","High Vibe Playlist"][i]:"").filter(Boolean)[0]}</div><div style={st.vsub}>{["freq","gratitude","visualization","clearing","playlist"].map((s,i)=>vibeStep===s?["How high is your frequency right now?","Three levels deep — feel each one fully","See it before it's real","Release what isn't yours to carry","Sound is frequency — choose yours"][i]:"").filter(Boolean)[0]}</div></div>
              <div style={st.stepNav}>{VIBE_STEPS.map((step,i)=>(<div key={step} style={st.stepDot(vibeStep===step,VIBE_STEPS.indexOf(vibeStep)>i)} onClick={()=>setVibeStep(step)}/>))}</div>
            </div>
            <hr style={st.vdiv}/>
            {vibeStep==="freq"&&<><p style={st.vprompt}>"On a scale of 1–10, how alive does your energy feel right now?"</p><div style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"9px",padding:"6px 0 14px"}}>{[1,2,3,4,5,6,7,8,9,10].map(v=>(<div key={v} style={st.freqOrb(vibe.freqScore===v?v:0)} onClick={()=>updV("freqScore",v)}>{vibe.freqScore===v?v:<span style={{fontSize:"12px",color:P.mist}}>{v}</span>}</div>))}</div>{vibe.freqScore&&<div style={{textAlign:"center",fontFamily:F.body,fontStyle:"italic",fontSize:"15px",color:P.gold}}>{vibe.freqScore>=8?"You're radiating. Stay here. ✨":vibe.freqScore>=5?"Good foundation. Let's raise it. 🌿":"Awareness is the first step. You showed up. 🌸"}</div>}<button style={{...st.saveBtn(false,P.gold,P.amber),marginTop:"18px"}} onClick={()=>setVibeStep("gratitude")}>Next → Gratitude ✨</button></>}
            {vibeStep==="gratitude"&&<>{[0,1,2].map(i=>(<div key={i} style={st.gratLevel(i)}><div style={{fontFamily:F.label,fontSize:"10px",textTransform:"uppercase",letterSpacing:"0.08em",color:[P.blush,P.rose,P.gold][i],marginBottom:"5px"}}>{["Level 1 — Surface","Level 2 — Why it matters","Level 3 — Who I'm becoming"][i]}</div><p style={{...st.vprompt,color:[P.blush,P.rose,P.gold][i]+"cc",margin:"0 0 6px"}}>"{GRATITUDE_PROMPTS[0][i]}"</p><input style={{...st.vinp,borderColor:[P.blush,P.rose,P.gold][i]+"66"}} placeholder={["Something I'm grateful for...","Because it means...","This shows me I am..."][i]} value={vibe.gratitude?.[i]||""} onChange={e=>updVG(i,e.target.value)}/></div>))}<button style={{...st.saveBtn(false,P.rose,P.gold),marginTop:"8px"}} onClick={()=>setVibeStep("visualization")}>Next → Visualize 👑</button></>}
            {vibeStep==="visualization"&&<><div style={{background:`${P.gold}11`,borderRadius:"12px",padding:"13px 15px",marginBottom:"13px",border:`1px solid ${P.gold}33`}}><div style={{fontFamily:F.label,fontSize:"10px",color:`${P.gold}99`,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"5px"}}>Today's seed 🌟</div><p style={{fontFamily:F.body,fontStyle:"italic",fontSize:"15px",color:P.gold,margin:0,lineHeight:1.5}}>"{visSeed}"</p></div><p style={st.vprompt}>"Close your eyes for 60 seconds. Then write what you saw."</p><textarea style={st.vta} placeholder="I saw myself..." value={vibe.visualization||""} onChange={e=>updV("visualization",e.target.value)}/><button style={{...st.saveBtn(false,P.mauve,P.violet),marginTop:"12px"}} onClick={()=>setVibeStep("clearing")}>Next → Clear Energy 🫧</button></>}
            {vibeStep==="clearing"&&<><p style={st.vprompt}>"Name it to release it."</p>{[{field:"thought",label:"A thought I keep carrying",placeholder:"I keep thinking that..."},{field:"belief",label:"A money belief I'm releasing",placeholder:"I used to believe..."},{field:"story",label:"An old story I'm letting go",placeholder:"The old story says..."},{field:"choosing",label:"What I'm choosing instead 🌸",placeholder:"I now choose to believe..."}].map(row=>(<div key={row.field} style={{marginBottom:"11px"}}><div style={{fontFamily:F.label,fontSize:"10px",color:`${P.gold}88`,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:"5px"}}>{row.label}</div><input style={st.vinp} placeholder={row.placeholder} value={vibe.clearing?.[row.field]||""} onChange={e=>updVC(row.field,e.target.value)}/></div>))}<button style={{...st.saveBtn(false,P.indigo,P.mauve),marginTop:"8px"}} onClick={()=>setVibeStep("playlist")}>Next → Playlist 🎵</button></>}
            {vibeStep==="playlist"&&<><p style={st.vprompt}>"Match your music to your intention."</p>{VIBE_PLAYLISTS.map(pl=>(<div key={pl.id} style={st.playCard((vibe.playlistPlayed||[]).includes(pl.id))} onClick={()=>togVP(pl.id)}><span style={{fontSize:"22px"}}>{pl.emoji}</span><div style={{flex:1}}><div style={{fontFamily:F.label,fontSize:"12px",color:P.cream,fontWeight:600}}>{pl.label}</div><div style={{fontFamily:F.body,fontStyle:"italic",fontSize:"11px",color:`${P.cream}88`,marginTop:"1px"}}>{pl.desc}</div></div><a href={pl.url} target="_blank" rel="noopener noreferrer" style={{fontFamily:F.label,fontSize:"10px",color:P.gold,textDecoration:"none",padding:"4px 9px",border:`1px solid ${P.gold}55`,borderRadius:"20px"}} onClick={e=>e.stopPropagation()}>Open ↗</a>{(vibe.playlistPlayed||[]).includes(pl.id)&&<span style={{fontSize:"13px"}}>✓</span>}</div>))}<button style={{...st.saveBtn(flash.vibe,P.gold,P.amber),marginTop:"12px"}} onClick={()=>{ls.set("fv_"+todayKey(),vibe);setFlash(f=>({...f,vibe:true}));setTimeout(()=>setFlash(f=>({...f,vibe:false})),3000);}}>{flash.vibe?"✓ High Vibe Practice Complete ✨":"Complete Vibe Practice 🌟"}</button></>}
          </div>
          <div style={st.card}>
            <div style={st.ctitle}>Momentum Badges</div><div style={st.csub}>Earned through consistency, not perfection</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:"9px"}}>
              {[{label:"First Vibe Check",condition:vibeHistory.some(d=>d.score>0),icon:"🌱",desc:"You started"},{label:"3-Day Streak",condition:streakData.streak>=3,icon:"🔥",desc:"3 days in a row"},{label:"7-Day Streak",condition:streakData.streak>=7,icon:"💫",desc:"A full week"},{label:"High Freq (8+)",condition:vibeHistory.some(d=>d.score>=8),icon:"⚡",desc:"Reached 8+/10"},{label:"Gratitude Deep Dive",condition:(vibe.gratitude||[]).filter(Boolean).length===3,icon:"🙏",desc:"All 3 levels"},{label:"Vision Held",condition:!!vibe.visualization,icon:"👁",desc:"Visualized today"},{label:"Energy Cleared",condition:!!vibe.clearing?.choosing,icon:"🫧",desc:"Released & chose"},{label:"Signs Collector",condition:(manifest.signs||[]).length>=3,icon:"🪄",desc:"3+ signs logged"},{label:"Identity Written",condition:!!manifest.script,icon:"✍️",desc:"Scripted today"},{label:"All 5 Methods",condition:(manifest.completedMethods||[]).length>=5,icon:"🏆",desc:"Full practice done"}].map(b=>(<div key={b.label} style={{padding:"11px 12px",borderRadius:"13px",background:b.condition?P.gold+"15":P.mist+"44",border:`1.5px solid ${b.condition?P.gold:P.mist}`,opacity:b.condition?1:0.4,minWidth:"120px",flex:"1"}}><div style={{fontSize:"20px",marginBottom:"3px"}}>{b.icon}</div><div style={{fontFamily:F.label,fontSize:"11px",color:b.condition?P.plum:P.mist,fontWeight:600}}>{b.label}</div><div style={{fontFamily:F.body,fontStyle:"italic",fontSize:"11px",color:b.condition?P.mauve:P.mist,marginTop:"1px"}}>{b.desc}</div>{b.condition&&<div style={{...st.badge(P.gold),marginTop:"5px"}}>Earned ✓</div>}</div>))}
            </div>
          </div>
        </>}

        {/* ────────── $30K GOAL ────────── */}
        {tab==="goals"&&<>
          <div style={st.card}><div style={st.ctitle}>$30K Monthly Goal</div><div style={st.csub}>AI Ops Pack + Agency Retainers</div>
            <div style={{textAlign:"center",padding:"6px 0 12px"}}>
              <div style={st.bigNum}>{fmtCur(mTotal())}</div><div style={st.goalMeta}>of {fmtCur(GOAL)} this month</div>
              <div style={st.gbar}><div style={st.gfill(mPct())}/></div>
              <div style={{fontFamily:F.label,fontSize:"12px",color:mPct()>=100?P.sage:P.rose,fontWeight:600}}>{mPct()>=100?"🎉 Goal reached!":mTotal()===0?"Start logging your first revenue →":`${mPct()}% there — ${fmtCur(GOAL-mTotal())} to go`}</div>
            </div>
            <hr style={st.div}/>
            <div style={{display:"flex",gap:"11px",flexWrap:"wrap"}}>
              {STREAMS.map(stream=>(<div key={stream.id} style={st.streamCard(stream.color)}><div style={st.sLabel}>{stream.icon} {stream.label}</div><div style={st.sAmt}>{fmtCur(mData()[stream.id])}</div><div style={st.revRow}><input style={st.revInp} type="number" placeholder="Add $..." value={rpInput[stream.id]} onChange={e=>setRpInput({...rpInput,[stream.id]:e.target.value})} onKeyDown={e=>e.key==="Enter"&&addRev(stream.id)}/><button style={st.revBtn(stream.color)} onClick={()=>addRev(stream.id)}>+ Add</button></div></div>))}
            </div>
            {flash.rev&&<div style={{textAlign:"center",fontFamily:F.label,fontSize:"11px",color:P.sage,fontWeight:600,padding:"6px"}}>✓ Revenue logged</div>}
          </div>
          {allMonths.length>0&&<div style={st.card}><div style={st.ctitle}>Revenue History</div><div style={st.csub}>Your momentum, month by month</div>{allMonths.map(({m,tot,products,retainers,label})=>(<div key={m} style={{marginBottom:"13px"}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:"4px"}}><span style={{fontFamily:F.label,fontSize:"12px",color:P.plum,fontWeight:600}}>{label}</span><span style={{fontFamily:F.label,fontSize:"12px",color:P.rose,fontWeight:600}}>{fmtCur(tot)}</span></div><div style={{...st.barBg,marginBottom:"3px"}}><div style={st.barFill(Math.round(products/GOAL*100),P.rose)}/></div><div style={st.barBg}><div style={st.barFill(Math.round(retainers/GOAL*100),P.mauve)}/></div><div style={{display:"flex",gap:"11px",marginTop:"3px"}}><span style={{fontFamily:F.label,fontSize:"10px",color:P.rose}}>📦 {fmtCur(products)}</span><span style={{fontFamily:F.label,fontSize:"10px",color:P.mauve}}>🤝 {fmtCur(retainers)}</span></div></div>))}</div>}
          <div style={st.card}><div style={st.ctitle}>Milestones</div><div style={st.csub}>Every threshold deserves to be marked</div>{MILESTONES.map(ms=>{const reached=bestEver()>=ms.threshold;return(<div key={ms.threshold} style={{display:"flex",alignItems:"center",gap:"11px",padding:"8px 0",borderBottom:`1px solid ${P.mist}`}}><span style={{fontSize:"17px",opacity:reached?1:0.25}}>{ms.icon}</span><div style={{flex:1}}><div style={{fontFamily:F.label,fontSize:"12px",color:reached?P.plum:P.mist,fontWeight:reached?600:400}}>{ms.label}</div><div style={{fontFamily:F.body,fontSize:"12px",color:P.mauve,fontStyle:"italic"}}>{fmtCur(ms.threshold)}</div></div>{reached&&<span style={st.badge(P.sage)}>Reached ✓</span>}</div>);})}</div>
        </>}

        {/* ────────── WEEKLY ────────── */}
        {tab==="weekly"&&<>
          <div style={st.card}><div style={st.ctitle}>Weekly Review</div><div style={st.csub}>Honest reflection — energy + momentum</div>
            <div style={{display:"flex",gap:"6px",flexWrap:"wrap",marginBottom:"12px"}}>{WEEKLY_PROMPTS.map(p=>(<button key={p.id} style={st.wPBtn(weekPrompt===p.id)} onClick={()=>setWeekPrompt(p.id)}>{p.icon} {p.label.split(" ").slice(0,3).join(" ")}</button>))}</div>
            {WEEKLY_PROMPTS.filter(p=>p.id===weekPrompt).map(p=>(<div key={p.id}><p style={st.prompt}>"{p.label}"</p><textarea style={{...st.ta,minHeight:"108px"}} placeholder={p.placeholder} value={weekly.reflections?.[p.id]||""} onChange={e=>updWR(p.id,e.target.value)}/></div>))}
          </div>
          <div style={st.card}><div style={st.ctitle}>This Week's Pulse</div><div style={st.csub}>Rate yourself with honesty, not judgment</div>
            {[{field:"energyScore",label:"Energy Level",emoji:"⚡"},{field:"momentumScore",label:"Business Momentum",emoji:"📈"},{field:"softnessScore",label:"Softness with Myself",emoji:"🌸"}].map(row=>(<div key={row.field} style={{marginBottom:"17px"}}><div style={{fontFamily:F.label,fontSize:"12px",color:P.plum,marginBottom:"6px",fontWeight:600}}>{row.emoji} {row.label}</div><div style={st.scale}>{[1,2,3,4,5].map(v=>(<button key={v} style={st.sBtn(weekly[row.field]===v)} onClick={()=>updW(row.field,v)}><div style={{fontSize:"12px"}}>{v}</div></button>))}</div></div>))}
          </div>
          <div style={st.card}><div style={st.ctitle}>This Month's Progress</div><div style={st.csub}>Where you stand toward $30K</div>
            <div style={{textAlign:"center",padding:"5px 0 11px"}}><div style={{...st.bigNum,fontSize:"28px"}}>{fmtCur(mTotal())}</div><div style={st.goalMeta}>{mPct()}% of monthly goal</div><div style={st.gbar}><div style={st.gfill(mPct())}/></div></div>
          </div>
          <button style={st.saveBtn(flash.week,P.gold,P.rose)} onClick={()=>{ls.set("fw_"+weekKey(),weekly);setFlash(f=>({...f,week:true}));setTimeout(()=>setFlash(f=>({...f,week:false})),3000);}}>{flash.week?"✓ Week reviewed":"Save Weekly Review"}</button>
        </>}

        {/* ────────── WEEKLY AI INSIGHT ────────── */}
        {tab==="insight"&&<>
          <div style={{...st.mCard,background:`linear-gradient(160deg,#1A0F2E,#2D1B4E,#1a0f2e)`}}>
            <div style={{position:"absolute",top:"14px",right:"18px",fontSize:"20px",opacity:.3}} className="star">🔮</div>
            <div style={{position:"absolute",bottom:"20px",left:"20px",fontSize:"12px",opacity:.2}} className="star">✦</div>
            <div style={st.mtitle}>Weekly AI Insight</div>
            <div style={st.msub}>A personal reading based on your week's practice, reflections & energy</div>

            {/* Week summary stats */}
            {(()=>{
              const days=[];
              for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const key=d.toISOString().split("T")[0];const dd=ls.get("fd_"+key,()=>null);const vd=ls.get("fv_"+key,()=>null);if(dd||vd)days.push({dd,vd});}
              const daysLogged=days.length;
              const avgVibe=days.filter(d=>d.vd?.freqScore).length>0?Math.round(days.filter(d=>d.vd?.freqScore).reduce((a,d)=>a+(d.vd?.freqScore||0),0)/days.filter(d=>d.vd?.freqScore).length*10)/10:null;
              const revDays=days.filter(d=>(d.dd?.revenueActions||[]).length>0).length;
              const avgSoft=days.filter(d=>d.dd?.softnessScore).length>0?Math.round(days.filter(d=>d.dd?.softnessScore).reduce((a,d)=>a+(d.dd?.softnessScore||0),0)/days.filter(d=>d.dd?.softnessScore).length*10)/10:null;
              return(
                <div style={{display:"flex",gap:"10px",flexWrap:"wrap",marginBottom:"20px"}}>
                  {[
                    {label:"Days logged",val:daysLogged+"/7",icon:"📅"},
                    {label:"Avg frequency",val:avgVibe?avgVibe+"/10":"—",icon:"✨"},
                    {label:"Revenue action days",val:revDays+"/7",icon:"💰"},
                    {label:"Avg softness",val:avgSoft?avgSoft+"/5":"—",icon:"🌸"},
                  ].map(s=>(
                    <div key={s.label} style={{flex:1,minWidth:"100px",background:"#ffffff0d",borderRadius:"12px",padding:"12px",border:`1px solid ${P.violet}33`,textAlign:"center"}}>
                      <div style={{fontSize:"18px",marginBottom:"4px"}}>{s.icon}</div>
                      <div style={{fontFamily:F.display,fontSize:"20px",color:P.starlight,lineHeight:1}}>{s.val}</div>
                      <div style={{fontFamily:F.label,fontSize:"9px",color:`${P.starlight}66`,textTransform:"uppercase",letterSpacing:"0.07em",marginTop:"3px"}}>{s.label}</div>
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* Generate button */}
            {!insight&&!insightLoading&&(
              <div style={{textAlign:"center",padding:"10px 0 6px"}}>
                <p style={{fontFamily:F.body,fontStyle:"italic",fontSize:"15px",color:`${P.starlight}88`,marginBottom:"16px",lineHeight:1.6}}>
                  "Ready to hear what your week is really telling you? Your reflections, your frequency, your signs — read together."
                </p>
                <button style={{...st.saveBtn(false,P.violet,P.indigo),maxWidth:"320px",margin:"0 auto"}} onClick={generateInsight}>
                  ✨ Generate My Weekly Insight
                </button>
              </div>
            )}

            {/* Loading state */}
            {insightLoading&&(
              <div style={{textAlign:"center",padding:"30px 0"}}>
                <div style={{fontSize:"32px",marginBottom:"12px"}} className="star">🔮</div>
                <div style={{fontFamily:F.body,fontStyle:"italic",fontSize:"16px",color:`${P.starlight}88`,lineHeight:1.7}}>
                  Reading your week...<br/>
                  <span style={{fontSize:"13px",color:`${P.starlight}55`}}>This takes about 15 seconds</span>
                </div>
              </div>
            )}

            {/* Error */}
            {insightError&&<div style={{fontFamily:F.label,fontSize:"12px",color:P.rose,textAlign:"center",padding:"10px"}}>{insightError}</div>}

            {/* Insight result */}
            {insight&&!insightLoading&&(
              <div>
                <div style={{fontFamily:F.label,fontSize:"10px",color:`${P.violet}88`,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:"16px",textAlign:"center"}}>
                  Week of {new Date(weekKey()+"T12:00:00").toLocaleDateString("en-US",{month:"long",day:"numeric"})}
                </div>
                <div style={{fontFamily:F.body,fontSize:"15px",color:P.starlight,lineHeight:1.85,whiteSpace:"pre-wrap"}}>
                  {insight.text}
                </div>
                <hr style={st.mdiv}/>
                <div style={{display:"flex",gap:"10px",justifyContent:"center",flexWrap:"wrap",marginTop:"8px"}}>
                  <button style={{padding:"10px 20px",borderRadius:"30px",border:`1.5px solid ${P.violet}55`,background:"transparent",color:P.violet,fontFamily:F.label,fontSize:"12px",cursor:"pointer",fontWeight:600}} onClick={()=>{setInsight(null);ls.set("fi_"+weekKey(),null);}}>
                    ↺ Regenerate
                  </button>
                  <button style={{padding:"10px 20px",borderRadius:"30px",border:"none",background:P.violet,color:"#fff",fontFamily:F.label,fontSize:"12px",cursor:"pointer",fontWeight:600}}
                    onClick={()=>{
                      const text = `MY WEEKLY INSIGHT\nWeek of ${new Date(weekKey()+"T12:00:00").toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}\n\n${insight.text}`;
                      const blob = new Blob([text],{type:"text/plain"});
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href=url; a.download="weekly-insight.txt"; a.click();
                    }}>
                    ↓ Save Insight
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Past insights */}
          {(()=>{
            const pastKeys=Object.keys(localStorage).filter(k=>k.startsWith("fi_")&&k!=="fi_"+weekKey());
            const past=pastKeys.map(k=>({wk:k.replace("fi_",""),...JSON.parse(localStorage.getItem(k))})).filter(x=>x.text).sort((a,b)=>b.wk.localeCompare(a.wk)).slice(0,4);
            if(!past.length) return null;
            return(
              <div style={st.mCard}>
                <div style={st.mtitle}>Past Insights</div>
                <div style={st.msub}>Your journey of self-awareness, week by week</div>
                {past.map(p=>(
                  <div key={p.wk} style={st.manifestLogItem}>
                    <div style={{fontFamily:F.label,fontSize:"10px",color:`${P.violet}88`,marginBottom:"8px",textTransform:"uppercase",letterSpacing:"0.07em"}}>
                      Week of {new Date(p.wk+"T12:00:00").toLocaleDateString("en-US",{month:"long",day:"numeric"})}
                    </div>
                    <div style={{fontFamily:F.body,fontSize:"13px",color:P.starlight,lineHeight:1.7,opacity:.8}}>
                      {p.text?.slice(0,300)}...
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </>}

        {/* ────────── JOURNEY ────────── */}
        {tab==="history"&&<div style={st.card}>
          <div style={st.ctitle}>Your Journey</div><div style={st.csub}>Every day you showed up matters</div>
          {history.length===0&&<p style={{color:P.mauve,fontStyle:"italic",fontSize:"14px"}}>Your history will appear here as you build your practice.</p>}
          {history.map(entry=>{
            const vEntry=ls.get("fv_"+entry.date,()=>null);
            const mEntry=ls.get("fm_"+entry.date,()=>null);
            const lbl=new Date(entry.date+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"});
            const filled=[entry.reflections?.morning,entry.reflections?.evening,(entry.innerDialogue||[]).length>0,entry.softnessScore,entry.gratitude,(entry.revenueActions||[]).length>0].filter(Boolean).length;
            return(<div key={entry.date} style={st.histItem}>
              <div>
                <div style={{fontFamily:F.label,fontSize:"12px",color:P.plum,fontWeight:600}}>{lbl}</div>
                <div style={{fontFamily:F.body,fontSize:"11px",color:P.mauve,fontStyle:"italic",marginTop:"1px"}}>{entry.softnessScore?SOFT_SCALE.find(x=>x.val===entry.softnessScore)?.label:"Not rated"}</div>
                <div style={{display:"flex",gap:"8px",marginTop:"3px"}}>
                  {vEntry?.freqScore&&<span style={{fontFamily:F.label,fontSize:"10px",color:P.gold}}>✨ {vEntry.freqScore}/10</span>}
                  {(mEntry?.completedMethods||[]).length>0&&<span style={{fontFamily:F.label,fontSize:"10px",color:P.violet}}>🌙 {mEntry.completedMethods.length} methods</span>}
                </div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={st.dots}>
                  {[1,2,3,4,5,6].map(i=><div key={i} style={st.dot(i<=filled)}/>)}
                  <div style={{width:"3px"}}/>
                  <div style={st.dot(!!vEntry?.freqScore,P.gold)}/>
                  <div style={st.dot((mEntry?.completedMethods||[]).length>0,P.violet)}/>
                </div>
                <div style={{fontFamily:F.label,fontSize:"10px",color:P.rose,marginTop:"3px"}}>{filled}/6 daily</div>
              </div>
            </div>);
          })}
        </div>}

      </div>
    </div>
  );
}
