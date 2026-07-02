import { useState, useEffect } from "react";
import { Search, MapPin, Heart, Users, Baby, User, ChevronRight, Shield, Upload, Eye, EyeOff, Flame, CheckCircle, AlertCircle, ArrowRight, X, Phone, Mail } from "lucide-react";

const C = {
  saffron: "#FF6B35", saffronL: "#FF8C5A", marigold: "#FFB347", gold: "#D4A017",
  rose: "#E8394D", teal: "#0D6B6E", tealL: "#12929A", cream: "#FFF8EE",
  navy: "#0A1628", line: "#E8E0D5", text: "#2C1810", muted: "#7A6858", pink: "#E91E8C"
};

const inputSt = { width: "100%", padding: "11px 14px", borderRadius: 9, border: `1.5px solid ${C.line}`, fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit", background: "#fff", color: C.text };
const labelSt = { display: "block", fontSize: 12.5, fontWeight: 600, color: C.muted, marginBottom: 5 };
const btnBase = { border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer", transition: "all 0.2s", fontSize: 14, fontFamily: "inherit" };

const CATS = [
  { key: "all", label: "All", icon: Users, color: C.teal },
  { key: "missing_person", label: "Missing Person", icon: User, color: C.saffron },
  { key: "missing_child", label: "Missing Child", icon: Baby, color: C.rose },
  { key: "missing_elder", label: "Missing Elder", icon: User, color: C.gold },
  { key: "lost_love", label: "Lost Connection", icon: Heart, color: C.pink },
];

const SLIDES = [
  { img: "https://picsum.photos/seed/reunion1/1200/600", caption: "Bete ko baap se milaya", sub: "Father & Son Reunion · Patna" },
  { img: "https://picsum.photos/seed/family22/1200/600", caption: "Maa ki aankh mein aansu khushi ke", sub: "Mother Reunited with Family · Mumbai" },
  { img: "https://picsum.photos/seed/couple45/1200/600", caption: "Khoya pyaar phir mila", sub: "Reconnected After 7 Years · Delhi" },
];

const LISTINGS = [
  { id:1, type:"missing_person", name:"Ramesh Kumar", age:68, gender:"Male", lastSeen:"Varanasi, UP", date:"2025-11-15", desc:"Wearing white kurta, has diabetes. Last seen near Dashashwamedh Ghat at evening.", photo:"https://picsum.photos/seed/elder1/400/400", poster:"Suresh Kumar", verified:true, urgent:true },
  { id:2, type:"lost_love", name:"Priya Sharma", age:29, gender:"Female", lastSeen:"Pune, MH", date:"2023-06-20", desc:"We were college friends at Pune University 2016–2019. Lost touch after graduation. She studied CS.", photo:"https://picsum.photos/seed/girl1/400/400", poster:"Anil Mehta", verified:false, urgent:false },
  { id:3, type:"missing_child", name:"Arjun Singh", age:9, gender:"Male", lastSeen:"Chandni Chowk, Delhi", date:"2025-12-01", desc:"Blue school uniform, Chintu written on bag. Small scar on left chin. Very friendly child.", photo:"https://picsum.photos/seed/boy1/400/400", poster:"Meena Singh", verified:true, urgent:true },
  { id:4, type:"missing_elder", name:"Kamla Devi", age:74, gender:"Female", lastSeen:"Jaipur, RJ", date:"2025-10-28", desc:"Memory issues. Wearing pink saree with yellow border. Speaks only Hindi. Answers to 'Amma'.", photo:"https://picsum.photos/seed/elder2/400/400", poster:"Rohit Sharma", verified:true, urgent:false },
  { id:5, type:"lost_love", name:"Vikram Kapoor", age:34, gender:"Male", lastSeen:"Chandigarh, PB", date:"2022-03-10", desc:"Childhood best friend from Sector 22 Chandigarh. His family moved to Bangalore in 2015. We lost touch.", photo:"https://picsum.photos/seed/man1/400/400", poster:"Neha Patel", verified:false, urgent:false },
  { id:6, type:"missing_person", name:"Mohammed Alam", age:45, gender:"Male", lastSeen:"Hyderabad, TS", date:"2025-11-20", desc:"Works as driver. Left for work on Nov 20 and didn't return. Wearing grey shirt, black pants.", photo:"https://picsum.photos/seed/man2/400/400", poster:"Fatima Alam", verified:true, urgent:true },
  { id:7, type:"missing_child", name:"Riya Gupta", age:7, gender:"Female", lastSeen:"Lucknow, UP", date:"2025-12-10", desc:"Pink frock, pigtails. Has a red mole on right cheek. Was last seen near City Mall.", photo:"https://picsum.photos/seed/girl2/400/400", poster:"Deepak Gupta", verified:true, urgent:true },
  { id:8, type:"lost_love", name:"Suresh Nair", age:41, gender:"Male", lastSeen:"Kochi, KL", date:"2019-08-15", desc:"School friend from St. Thomas High School batch of 2000. Last heard he moved to UAE.", photo:"https://picsum.photos/seed/man3/400/400", poster:"Anjali Menon", verified:false, urgent:false },
];

const STORIES = [
  { name:"Sunita Devi", city:"Patna", text:"Meri maa 3 mahine se gaayab thi. Milap par post kiya aur 2 din mein kisi ne unhe Varanasi mein dekha. Bahut shukriya! Poora parivaar ro pada khushi se.", type:"missing_elder", img:"https://picsum.photos/seed/t1/80/80" },
  { name:"Rahul Verma", city:"Delhi", text:"My father went missing during Kumbh Mela 2024. Thanks to Milap, we found him in just 4 days. This platform is truly a blessing for Indian families.", type:"missing_person", img:"https://picsum.photos/seed/t2/80/80" },
  { name:"Anjali Singh", city:"Mumbai", text:"I found my college best friend Priya after 8 years through the Lost Connection feature. We met last month in Mumbai. It was the most emotional reunion of my life!", type:"lost_love", img:"https://picsum.photos/seed/t3/80/80" },
];

const ADMIN_PASS = "milap@admin2025";

function Btn({ children, onClick, full, style={}, sm, outline, dark }) {
  const [h, setH] = useState(false);
  const bg = outline ? "transparent" : dark ? C.navy : h ? C.saffronL : C.saffron;
  const border = outline ? `2px solid ${C.saffron}` : "none";
  const color = outline ? C.saffron : "#fff";
  return <button onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{ ...btnBase, background:bg, color, border, padding: sm?"8px 16px":"12px 24px", width:full?"100%":"auto", transform:h&&!outline?"translateY(-1px)":"none", boxShadow:h&&!outline?`0 6px 20px rgba(255,107,53,0.35)`:"none", display:"flex", alignItems:"center", gap:7, justifyContent:"center", ...style }}>{children}</button>;
}

function Field({ label, value, onChange, type="text", ph, req }) {
  return <div style={{marginBottom:14}}>
    <label style={labelSt}>{label}{req&&<span style={{color:C.rose}}> *</span>}</label>
    <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={ph} style={inputSt} />
  </div>;
}
function TArea({ label, value, onChange, ph }) {
  return <div style={{marginBottom:14}}>
    <label style={labelSt}>{label}</label>
    <textarea value={value} onChange={e=>onChange(e.target.value)} placeholder={ph} rows={3} style={{...inputSt,resize:"vertical",minHeight:80}} />
  </div>;
}

function Toast({ toast }) {
  if (!toast) return null;
  return <div style={{position:"fixed",top:20,right:20,zIndex:9999,background:toast.t==="error"?C.rose:C.teal,color:"#fff",padding:"12px 20px",borderRadius:10,fontWeight:600,boxShadow:"0 8px 24px rgba(0,0,0,0.2)",display:"flex",alignItems:"center",gap:8,fontSize:14,maxWidth:320}}>
    {toast.t==="error"?<AlertCircle size={16}/>:<CheckCircle size={16}/>} {toast.msg}
  </div>;
}

function Card({ l, onView }) {
  const cat = CATS.find(c=>c.key===l.type)||CATS[1];
  const Icon = cat.icon;
  const [h,setH]=useState(false);
  return <div onClick={onView} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
    style={{background:"#fff",borderRadius:16,overflow:"hidden",boxShadow:h?"0 12px 32px rgba(0,0,0,0.13)":"0 2px 12px rgba(0,0,0,0.07)",transform:h?"translateY(-4px)":"none",transition:"all 0.2s",cursor:"pointer",position:"relative"}}>
    {l.urgent&&<div style={{position:"absolute",top:10,left:10,background:C.rose,color:"#fff",padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700,zIndex:2}}>🔴 URGENT</div>}
    {l.verified&&<div style={{position:"absolute",top:10,right:10,background:C.teal,color:"#fff",padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700,zIndex:2}}>✓ Verified</div>}
    <img src={l.photo} alt={l.name} style={{width:"100%",height:190,objectFit:"cover"}} />
    <div style={{padding:18}}>
      <div style={{background:`${cat.color}18`,color:cat.color,borderRadius:6,padding:"3px 9px",fontSize:12,fontWeight:700,display:"inline-flex",alignItems:"center",gap:4,marginBottom:10}}><Icon size={11}/> {cat.label}</div>
      <div style={{fontWeight:800,fontSize:18,marginBottom:3}}>{l.name}</div>
      <div style={{color:C.muted,fontSize:13,marginBottom:4,display:"flex",alignItems:"center",gap:3}}><MapPin size={12}/> {l.lastSeen}</div>
      {l.age&&<div style={{color:C.muted,fontSize:13,marginBottom:8}}>Age: {l.age} · {l.gender}</div>}
      <p style={{fontSize:13,color:C.text,lineHeight:1.6,marginBottom:14,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{l.desc}</p>
      <Btn full sm onClick={onView}>View Details <ChevronRight size={14}/></Btn>
    </div>
  </div>;
}

function PayModal({ listing, onClose, onSuccess }) {
  const [step,setStep]=useState(1);
  const [upi,setUpi]=useState("");
  const [loading,setLoading]=useState(false);
  function pay(){
    if(!upi.trim())return;
    setLoading(true);
    setTimeout(()=>{setLoading(false);setStep(2);},2000);
  }
  return <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
    <div style={{background:"#fff",borderRadius:20,padding:32,maxWidth:380,width:"100%",boxShadow:"0 20px 60px rgba(0,0,0,0.3)",position:"relative"}}>
      <button onClick={onClose} style={{...btnBase,position:"absolute",top:16,right:16,background:"#f0ebe5",color:C.text,padding:"6px 10px",borderRadius:8}}><X size={16}/></button>
      {step===1?<>
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{fontSize:40,marginBottom:8}}>🔐</div>
          <h3 style={{fontWeight:800,fontSize:20,margin:"0 0 6px"}}>Unlock Contact Details</h3>
          <p style={{color:C.muted,fontSize:13}}>Pay ₹99 to see contact info for <strong>{listing.name}</strong></p>
        </div>
        <div style={{background:"#FFF8EE",borderRadius:12,padding:16,textAlign:"center",marginBottom:20}}>
          <div style={{fontSize:36,fontWeight:900,color:C.saffron}}>₹99</div>
          <div style={{fontSize:12,color:C.muted}}>One-time · Secure · Instant</div>
        </div>
        <Field label="Your UPI ID" value={upi} onChange={setUpi} ph="yourname@upi" />
        <Btn full onClick={pay} style={{opacity:loading?0.7:1}}>{loading?"Processing...":"Pay ₹99 via UPI"}</Btn>
        <p style={{textAlign:"center",fontSize:11,color:C.muted,marginTop:10}}>🔒 Secure payment · Helping real families reunite</p>
      </>:<>
        <div style={{textAlign:"center"}}>
          <div style={{fontSize:52,marginBottom:12}}>🎉</div>
          <h3 style={{fontWeight:800,fontSize:20,marginBottom:6}}>Payment Successful!</h3>
          <p style={{color:C.muted,fontSize:13,marginBottom:20}}>Contact details for <strong>{listing.name}</strong>:</p>
          <div style={{background:"#F0FDF4",border:"1.5px solid #86EFAC",borderRadius:12,padding:20,textAlign:"left",marginBottom:20}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10,fontSize:14}}><User size={14}/> <strong>Name:</strong> {listing.poster}</div>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10,fontSize:14}}><Phone size={14}/> <strong>Phone:</strong> +91 98765 43210</div>
            <div style={{display:"flex",alignItems:"center",gap:8,fontSize:14}}><Mail size={14}/> <strong>Email:</strong> contact@milap.in</div>
          </div>
          <Btn full onClick={onSuccess}>Done 🙏</Btn>
        </div>
      </>}
    </div>
  </div>;
}

function AuthShell({ title, sub, children }) {
  return <div style={{fontFamily:"'Segoe UI',sans-serif",background:"linear-gradient(135deg,#FFF8EE,#F0EAE0)",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:24}}>
    <div style={{background:"#fff",borderRadius:20,padding:36,maxWidth:420,width:"100%",boxShadow:"0 12px 40px rgba(0,0,0,0.12)"}}>
      <div style={{textAlign:"center",marginBottom:24}}>
        <div style={{width:54,height:54,background:`linear-gradient(135deg,${C.saffron},${C.marigold})`,borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,margin:"0 auto 12px"}}>🪔</div>
        <h2 style={{fontSize:22,fontWeight:800,margin:"0 0 4px",color:C.text}}>{title}</h2>
        <p style={{color:C.muted,fontSize:13,margin:0}}>{sub}</p>
      </div>
      {children}
    </div>
  </div>;
}

function LoginView({ onLogin, goto }) {
  const [u,setU]=useState(""); const [p,setP]=useState(""); const [show,setShow]=useState(false);
  return <AuthShell title="Welcome back" sub="Log in to Milap · मिलाप">
    <Field label="Username" value={u} onChange={setU} req />
    <div style={{marginBottom:16,position:"relative"}}>
      <label style={labelSt}>Password <span style={{color:C.rose}}>*</span></label>
      <input type={show?"text":"password"} value={p} onChange={e=>setP(e.target.value)} style={inputSt}/>
      <span onClick={()=>setShow(!show)} style={{position:"absolute",right:12,top:33,cursor:"pointer",color:"#999"}}>{show?<EyeOff size={16}/>:<Eye size={16}/>}</span>
    </div>
    <Btn full onClick={()=>{ if(u&&p) onLogin({username:u,password:p}); }}>Login →</Btn>
    <p style={{textAlign:"center",fontSize:13,color:"#777",marginTop:14}}>New here? <span onClick={()=>goto("signup")} style={{color:C.saffron,fontWeight:700,cursor:"pointer"}}>Create account</span></p>
    <p style={{textAlign:"center",fontSize:11,color:"#bbb",marginTop:4,cursor:"pointer"}} onClick={()=>goto("admin_login")}>Admin access →</p>
  </AuthShell>;
}

function SignupView({ onSignup, goto }) {
  const [f,setF]=useState({fullName:"",username:"",phone:"",email:"",password:""});
  const u=(k,v)=>setF(p=>({...p,[k]:v}));
  return <AuthShell title="Join Milap" sub="Free account · Takes 1 minute">
    <Field label="Full name" value={f.fullName} onChange={v=>u("fullName",v)} req/>
    <Field label="Username" value={f.username} onChange={v=>u("username",v)} req/>
    <Field label="Phone number" value={f.phone} onChange={v=>u("phone",v)} ph="+91 …" req/>
    <Field label="Email (optional)" value={f.email} onChange={v=>u("email",v)} type="email"/>
    <Field label="Password" value={f.password} onChange={v=>u("password",v)} type="password" req/>
    <Btn full onClick={()=>{ if(f.fullName&&f.username&&f.phone&&f.password) onSignup(f); }}>Create Account 🙏</Btn>
    <p style={{textAlign:"center",fontSize:13,color:"#777",marginTop:14}}>Have account? <span onClick={()=>goto("login")} style={{color:C.saffron,fontWeight:700,cursor:"pointer"}}>Log in</span></p>
  </AuthShell>;
}

function AdminLoginView({ onLogin }) {
  const [p,setP]=useState("");
  return <AuthShell title="Admin Access" sub="Authorized staff only">
    <Field label="Admin password" value={p} onChange={setP} type="password" req/>
    <Btn full onClick={()=>onLogin(p)}><Shield size={15}/> Enter Admin Panel</Btn>
  </AuthShell>;
}

function PostView({ onPost, goto }) {
  const [type,setType]=useState("missing_person");
  const [f,setF]=useState({name:"",age:"",gender:"",loc:"",date:"",desc:"",pName:"",pPhone:"",pEmail:"",photo:""});
  const u=(k,v)=>setF(p=>({...p,[k]:v}));
  const [imgErr,setImgErr]=useState("");

  function handleFile(e) {
    const file=e.target.files[0]; if(!file) return;
    if(file.size>2097152){setImgErr("Max 2MB");return;}
    const r=new FileReader(); r.onload=()=>{u("photo",r.result);setImgErr("");};r.readAsDataURL(file);
  }
  function submit(){
    if(!f.name||!f.loc||!f.pName||!f.pPhone){alert("Please fill required fields (*)");return;}
    onPost({...f,type,photo:f.photo||`https://picsum.photos/seed/${Date.now()}/400/400`,poster:f.pName,desc:f.desc,lastSeen:f.loc,verified:false,urgent:false});
  }
  const typeInfo={missing_person:{label:"Missing Person",color:C.saffron},missing_child:{label:"Missing Child",color:C.rose},missing_elder:{label:"Missing Elder",color:C.gold},lost_love:{label:"Lost Connection / Pyaar",color:C.pink}};

  return <div style={{fontFamily:"'Segoe UI',sans-serif",background:"#F8F4EF",minHeight:"100vh",padding:"36px 24px"}}>
    <div style={{maxWidth:620,margin:"0 auto"}}>
      <button onClick={()=>goto("home")} style={{...btnBase,background:"none",border:`1px solid ${C.line}`,padding:"8px 16px",fontSize:13,color:C.text,marginBottom:24,display:"flex",alignItems:"center",gap:6}}>← Back</button>
      <h2 style={{fontSize:26,fontWeight:800,marginBottom:4}}>Post a New Listing</h2>
      <p style={{color:C.muted,marginBottom:28,fontSize:14}}>Our team reviews every listing within 24 hours before publishing.</p>

      <div style={{background:"#fff",borderRadius:14,padding:22,marginBottom:18,boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
        <div style={{fontWeight:700,marginBottom:14}}>What type of listing?</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {Object.entries(typeInfo).map(([k,v])=>(
            <div key={k} onClick={()=>setType(k)} style={{border:`2px solid ${type===k?v.color:C.line}`,borderRadius:10,padding:"12px 14px",cursor:"pointer",background:type===k?`${v.color}12`:"#fff",transition:"all 0.2s"}}>
              <div style={{fontWeight:700,fontSize:13.5,color:type===k?v.color:C.text}}>{v.label}</div>
            </div>
          ))}
        </div>
        {type==="lost_love"&&<div style={{background:"#FFF0F6",border:"1.5px solid #FCB9D4",borderRadius:10,padding:"12px 14px",marginTop:12,fontSize:13,color:"#C4366A"}}>💗 Looking for a childhood friend, lost love, or someone you lost touch with? Post respectfully — this feature is for genuine reconnections.</div>}
      </div>

      <div style={{background:"#fff",borderRadius:14,padding:22,marginBottom:18,boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
        <div style={{fontWeight:700,fontSize:16,marginBottom:16}}>About the Person</div>
        <Field label="Full name" value={f.name} onChange={v=>u("name",v)} req/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Field label="Age" value={f.age} onChange={v=>u("age",v)} type="number"/>
          <Field label="Gender" value={f.gender} onChange={v=>u("gender",v)} ph="e.g. Male"/>
        </div>
        <Field label={type==="lost_love"?"Last known location / City":"Last seen location"} value={f.loc} onChange={v=>u("loc",v)} ph="City, State" req/>
        <Field label="Date" value={f.date} onChange={v=>u("date",v)} type="date"/>
        <TArea label="Details / Description" value={f.desc} onChange={v=>u("desc",v)} ph={type==="lost_love"?"How did you know them? Where did you meet? Any identifying details...":" Clothing, health conditions, marks, anything helpful..."}/>
        <div style={{marginBottom:14}}>
          <label style={labelSt}>Photo (optional)</label>
          <label style={{display:"flex",alignItems:"center",gap:8,border:`1.5px dashed ${C.line}`,borderRadius:9,padding:"12px 14px",cursor:"pointer",fontSize:13.5,color:"#666"}}>
            <Upload size={15}/> {f.photo?"✓ Photo selected — click to change":"Upload a clear photo"}
            <input type="file" accept="image/*" onChange={handleFile} style={{display:"none"}}/>
          </label>
          {imgErr&&<div style={{color:C.rose,fontSize:12,marginTop:4}}>{imgErr}</div>}
          {f.photo&&<img src={f.photo} alt="" style={{marginTop:10,height:90,borderRadius:8,objectFit:"cover"}}/>}
        </div>
      </div>

      <div style={{background:"#fff",borderRadius:14,padding:22,marginBottom:24,boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
        <div style={{fontWeight:700,fontSize:16,marginBottom:4}}>Your Contact Info</div>
        <div style={{fontSize:12.5,color:C.muted,marginBottom:16}}>🔒 Shown only after someone pays ₹99 to unlock. Keeps listings genuine.</div>
        <Field label="Your name" value={f.pName} onChange={v=>u("pName",v)} req/>
        <Field label="Phone number" value={f.pPhone} onChange={v=>u("pPhone",v)} ph="+91 …" req/>
        <Field label="Email (optional)" value={f.pEmail} onChange={v=>u("pEmail",v)} type="email"/>
      </div>

      <Btn full onClick={submit} style={{padding:"14px",fontSize:15}}><Flame size={16}/> Submit Listing (Free) →</Btn>
      <p style={{textAlign:"center",fontSize:11,color:C.muted,marginTop:10}}>By submitting you agree to our community guidelines. All listings are reviewed before publishing.</p>
    </div>
  </div>;
}

function AdminView({ listings, onApprove, onRemove, goto }) {
  const pending = listings.filter(l=>!l.verified);
  const approved = listings.filter(l=>l.verified);
  return <div style={{fontFamily:"'Segoe UI',sans-serif",background:"#F8F4EF",minHeight:"100vh",padding:"36px 24px"}}>
    <div style={{maxWidth:900,margin:"0 auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:28}}>
        <div>
          <h2 style={{fontSize:24,fontWeight:800,margin:0}}>🛡️ Admin Panel</h2>
          <p style={{color:C.muted,fontSize:13,margin:"4px 0 0"}}>{pending.length} pending · {approved.length} approved</p>
        </div>
        <Btn onClick={()=>goto("home")} outline>← Back to site</Btn>
      </div>
      {pending.length>0&&<>
        <div style={{fontWeight:700,fontSize:15,marginBottom:12,color:C.rose}}>⏳ Pending Review ({pending.length})</div>
        <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:28}}>
          {pending.map(l=>(
            <div key={l.id} style={{background:"#fff",borderRadius:12,padding:16,display:"flex",alignItems:"center",gap:14,boxShadow:"0 2px 8px rgba(0,0,0,0.06)",border:`1.5px solid ${C.line}`}}>
              <img src={l.photo} alt="" style={{width:52,height:52,borderRadius:10,objectFit:"cover",flexShrink:0}}/>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,fontSize:15}}>{l.name} <span style={{fontWeight:400,fontSize:12,color:C.muted}}>· {l.type.replace(/_/g," ")}</span></div>
                <div style={{fontSize:12,color:C.muted}}>{l.lastSeen} · {l.date}</div>
                <div style={{fontSize:12,color:C.text,marginTop:3}}>{l.desc.slice(0,70)}...</div>
              </div>
              <div style={{display:"flex",gap:8,flexShrink:0}}>
                <button onClick={()=>onApprove(l.id)} style={{...btnBase,background:C.teal,color:"#fff",padding:"7px 14px",fontSize:12}}>✓ Approve</button>
                <button onClick={()=>onRemove(l.id)} style={{...btnBase,background:C.rose,color:"#fff",padding:"7px 14px",fontSize:12}}>✕ Remove</button>
              </div>
            </div>
          ))}
        </div>
      </>}
      <div style={{fontWeight:700,fontSize:15,marginBottom:12,color:C.teal}}>✅ Approved ({approved.length})</div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {approved.map(l=>(
          <div key={l.id} style={{background:"#fff",borderRadius:12,padding:16,display:"flex",alignItems:"center",gap:14,boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>
            <img src={l.photo} alt="" style={{width:48,height:48,borderRadius:10,objectFit:"cover",flexShrink:0}}/>
            <div style={{flex:1}}>
              <div style={{fontWeight:700}}>{l.name} <span style={{fontWeight:400,fontSize:12,color:C.muted}}>· {l.type.replace(/_/g," ")}</span></div>
              <div style={{fontSize:12,color:C.muted}}>{l.lastSeen}</div>
            </div>
            <button onClick={()=>onRemove(l.id)} style={{...btnBase,background:C.rose,color:"#fff",padding:"6px 12px",fontSize:12}}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  </div>;
}

function DetailView({ listing, onPay, goto }) {
  const cat = CATS.find(c=>c.key===listing.type)||CATS[1];
  return <div style={{fontFamily:"'Segoe UI',sans-serif",background:"#F8F4EF",minHeight:"100vh",padding:"28px 24px"}}>
    <div style={{maxWidth:700,margin:"0 auto"}}>
      <button onClick={()=>goto("listings")} style={{...btnBase,background:"none",border:`1px solid ${C.line}`,padding:"8px 16px",fontSize:13,color:C.text,marginBottom:20,display:"flex",alignItems:"center",gap:6}}>← All Listings</button>
      <div style={{background:"#fff",borderRadius:20,overflow:"hidden",boxShadow:"0 4px 24px rgba(0,0,0,0.1)"}}>
        <div style={{position:"relative"}}>
          <img src={listing.photo} alt={listing.name} style={{width:"100%",height:300,objectFit:"cover"}}/>
          <div style={{position:"absolute",bottom:0,left:0,right:0,height:80,background:"linear-gradient(to top,rgba(0,0,0,0.5),transparent)"}}/>
        </div>
        <div style={{padding:28}}>
          <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap"}}>
            <span style={{background:`${cat.color}18`,color:cat.color,padding:"3px 10px",borderRadius:20,fontSize:12,fontWeight:700}}>{cat.label}</span>
            {listing.urgent&&<span style={{background:C.rose,color:"#fff",padding:"3px 10px",borderRadius:20,fontSize:12,fontWeight:700}}>🔴 URGENT</span>}
            {listing.verified&&<span style={{background:C.teal,color:"#fff",padding:"3px 10px",borderRadius:20,fontSize:12,fontWeight:700}}>✓ Verified</span>}
          </div>
          <h1 style={{fontSize:28,fontWeight:900,marginBottom:16}}>{listing.name}</h1>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
            {[["📍 Last Seen",listing.lastSeen],["📅 Date",listing.date||"Unknown"],["👤 Age",listing.age||"Unknown"],["⚧ Gender",listing.gender||"Unknown"]].map(([k,v])=>(
              <div key={k} style={{background:"#F8F4EF",borderRadius:10,padding:"12px 16px"}}>
                <div style={{fontSize:11,color:C.muted,fontWeight:600,marginBottom:3}}>{k}</div>
                <div style={{fontWeight:700,fontSize:14}}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{marginBottom:24}}>
            <div style={{fontWeight:700,marginBottom:8,fontSize:15}}>Description</div>
            <p style={{lineHeight:1.8,color:C.text,fontSize:14}}>{listing.desc}</p>
          </div>
          <div style={{background:"linear-gradient(135deg,#FFF8EE,#FFF0E0)",border:`1.5px solid ${C.line}`,borderRadius:16,padding:24,textAlign:"center"}}>
            <div style={{fontSize:28,marginBottom:8}}>🔒</div>
            <div style={{fontWeight:800,fontSize:17,marginBottom:6}}>Contact details are locked</div>
            <div style={{color:C.muted,fontSize:14,marginBottom:18,maxWidth:300,margin:"0 auto 18px"}}>Pay just ₹99 to unlock the poster's phone & email. This keeps listings genuine and scam-free.</div>
            <Btn onClick={onPay} style={{margin:"0 auto"}}>Pay ₹99 · Unlock Contact →</Btn>
          </div>
          <div style={{marginTop:14,textAlign:"center",color:C.muted,fontSize:12}}>Posted by: {listing.poster} · Listing ID: #MLP{listing.id}</div>
        </div>
      </div>
    </div>
  </div>;
}

export default function App() {
  const [view,setView]=useState("home");
  const [user,setUser]=useState(null);
  const [isAdmin,setIsAdmin]=useState(false);
  const [listings,setListings]=useState(LISTINGS);
  const [selected,setSelected]=useState(null);
  const [filterCat,setFilterCat]=useState("all");
  const [query,setQuery]=useState("");
  const [toast,setToast]=useState(null);
  const [payModal,setPayModal]=useState(null);
  const [slide,setSlide]=useState(0);
  const [menuOpen,setMenuOpen]=useState(false);

  useEffect(()=>{
    const t=setInterval(()=>setSlide(i=>(i+1)%SLIDES.length),4500);
    return()=>clearInterval(t);
  },[]);

  const showToast=(msg,t="success")=>{setToast({msg,t});setTimeout(()=>setToast(null),3500);};
  const goto=(v)=>{setView(v);setMenuOpen(false);};

  const filtered=listings.filter(l=>{
    const mc=filterCat==="all"||l.type===filterCat;
    const q=query.toLowerCase();
    const mq=!q||l.name.toLowerCase().includes(q)||l.lastSeen.toLowerCase().includes(q)||(l.desc||"").toLowerCase().includes(q);
    return mc&&mq;
  });

  if(view==="login") return <LoginView onLogin={u=>{setUser(u);goto("home");showToast(`Welcome back, ${u.username}! 🙏`);}} goto={goto}/>;
  if(view==="signup") return <SignupView onSignup={u=>{setUser({username:u.username});goto("home");showToast(`Welcome to Milap, ${u.fullName}! 🙏`);}} goto={goto}/>;
  if(view==="admin_login") return <AdminLoginView onLogin={pw=>{if(pw===ADMIN_PASS){setIsAdmin(true);goto("admin");showToast("Admin access granted!");}else showToast("Incorrect password","error");}}/>;
  if(view==="admin") return <AdminView listings={listings} onApprove={id=>{setListings(l=>l.map(x=>x.id===id?{...x,verified:true}:x));showToast("Listing approved ✓");}} onRemove={id=>{setListings(l=>l.filter(x=>x.id!==id));showToast("Listing removed","error");}} goto={goto}/>;
  if(view==="post") return user?<PostView onPost={n=>{setListings(l=>[{...n,id:Date.now()},...l]);goto("listings");showToast("Listing submitted! Under review. 🙏");}} goto={goto}/>:<LoginView onLogin={u=>{setUser(u);goto("post");}} goto={goto}/>;
  if(view==="detail"&&selected) return <><DetailView listing={selected} onPay={()=>setPayModal(selected)} goto={goto}/>{payModal&&<PayModal listing={payModal} onClose={()=>setPayModal(null)} onSuccess={()=>{setPayModal(null);showToast("Contact unlocked! 🙏");}}/>}</>;

  return <div style={{fontFamily:"'Segoe UI',sans-serif",background:"#F8F4EF",minHeight:"100vh",color:C.text}}>
    <Toast toast={toast}/>
    {payModal&&<PayModal listing={payModal} onClose={()=>setPayModal(null)} onSuccess={()=>{setPayModal(null);showToast("Contact unlocked! 🙏");}}/>}

    {/* NAV */}
    <nav style={{background:"#fff",borderBottom:`1px solid ${C.line}`,position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",height:64}}>
        <div onClick={()=>goto("home")} style={{cursor:"pointer",display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:38,height:38,background:`linear-gradient(135deg,${C.saffron},${C.marigold})`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>🪔</div>
          <div>
            <div style={{fontSize:21,fontWeight:900,color:C.saffron,letterSpacing:"-0.5px"}}>Milap</div>
            <div style={{fontSize:9.5,color:C.muted,marginTop:-3,fontWeight:500}}>मिलाप · Reuniting Hearts</div>
          </div>
        </div>
        <div style={{display:"flex",gap:28,alignItems:"center"}}>
          {[["home","Home"],["listings","Search"],["post","Post Listing"]].map(([v,l])=>(
            <span key={v} onClick={()=>goto(v)} style={{fontSize:14,fontWeight:600,cursor:"pointer",color:view===v?C.saffron:C.text,borderBottom:view===v?`2px solid ${C.saffron}`:"2px solid transparent",paddingBottom:2,transition:"all 0.2s"}}>{l}</span>
          ))}
          {isAdmin&&<span onClick={()=>goto("admin")} style={{fontSize:13,fontWeight:700,cursor:"pointer",color:C.teal,display:"flex",alignItems:"center",gap:4}}><Shield size={13}/> Admin</span>}
          {user?(
            <div style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer"}} onClick={()=>{setUser(null);setIsAdmin(false);showToast("Logged out");}}>
              <div style={{width:32,height:32,background:`linear-gradient(135deg,${C.saffron},${C.marigold})`,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:13}}>{user.username[0].toUpperCase()}</div>
              <span style={{fontSize:13,fontWeight:600}}>{user.username}</span>
            </div>
          ):<Btn sm onClick={()=>goto("login")}>Login / Sign Up</Btn>}
        </div>
      </div>
    </nav>

    {view==="home"&&<>
      {/* HERO SLIDER */}
      <div style={{position:"relative",height:520,overflow:"hidden"}}>
        {SLIDES.map((s,i)=>(
          <div key={i} style={{position:"absolute",inset:0,transition:"opacity 1.2s ease",opacity:i===slide?1:0}}>
            <img src={s.img} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>{e.target.src="https://picsum.photos/seed/fallback/1200/600";}}/>
            <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(10,22,40,0.55),rgba(10,22,40,0.82))"}}/>
          </div>
        ))}
        <div style={{position:"relative",zIndex:2,maxWidth:680,margin:"0 auto",padding:"90px 24px 0",textAlign:"center",color:"#fff"}}>
          <div style={{background:"rgba(255,179,71,0.18)",border:"1px solid rgba(255,179,71,0.45)",borderRadius:20,display:"inline-block",padding:"5px 18px",fontSize:13,fontWeight:600,marginBottom:18,color:C.marigold}}>🇮🇳 India's #1 Missing Persons Platform</div>
          <h1 style={{fontSize:42,fontWeight:900,margin:"0 0 14px",lineHeight:1.15,textShadow:"0 2px 12px rgba(0,0,0,0.4)"}}>
            Apne Khoye Hue<br/><span style={{color:C.marigold}}>Apno Ko Dhoondho</span>
          </h1>
          <p style={{fontSize:16,opacity:0.88,marginBottom:14,lineHeight:1.6}}>{SLIDES[slide].caption}</p>
          <p style={{fontSize:13,opacity:0.6,marginBottom:30}}>📍 {SLIDES[slide].sub}</p>
          <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
            <Btn onClick={()=>goto("listings")} style={{fontSize:15,padding:"13px 28px"}}><Search size={16}/> Search Listings</Btn>
            <button onClick={()=>goto("post")} style={{...btnBase,background:"rgba(255,255,255,0.12)",border:"2px solid rgba(255,255,255,0.45)",color:"#fff",padding:"13px 28px",fontSize:15,backdropFilter:"blur(8px)",display:"flex",alignItems:"center",gap:7}}><Flame size={16}/> Post a Listing</button>
          </div>
          <div style={{display:"flex",gap:8,justifyContent:"center",marginTop:26}}>
            {SLIDES.map((_,i)=>(
              <div key={i} onClick={()=>setSlide(i)} style={{width:i===slide?24:8,height:8,borderRadius:4,background:i===slide?C.marigold:"rgba(255,255,255,0.35)",cursor:"pointer",transition:"all 0.3s"}}/>
            ))}
          </div>
        </div>
      </div>

      {/* STATS BAR */}
      <div style={{background:C.saffron}}>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"18px 24px",display:"flex",justifyContent:"space-around",flexWrap:"wrap",gap:16}}>
          {[["12,000+","Happy Reunions"],["45,000+","Active Listings"],["28","States Covered"],["4.9 ★","User Rating"]].map(([n,l])=>(
            <div key={l} style={{textAlign:"center",color:"#fff"}}>
              <div style={{fontSize:24,fontWeight:900}}>{n}</div>
              <div style={{fontSize:12,opacity:0.85}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"56px 24px 0"}}>
        <h2 style={{fontSize:26,fontWeight:800,textAlign:"center",marginBottom:6}}>Aap Kise Dhoondh Rahe Hain?</h2>
        <p style={{textAlign:"center",color:C.muted,marginBottom:32,fontSize:14}}>Choose a category to find the right listing</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16}}>
          {CATS.filter(c=>c.key!=="all").map(cat=>{
            const Icon=cat.icon;
            const cnt=listings.filter(l=>l.type===cat.key).length;
            return <div key={cat.key} onClick={()=>{setFilterCat(cat.key);goto("listings");}} style={{background:"#fff",borderRadius:16,padding:"22px 16px",textAlign:"center",cursor:"pointer",border:"2px solid transparent",transition:"all 0.2s",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}
              onMouseEnter={e=>{e.currentTarget.style.border=`2px solid ${cat.color}`;e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 10px 28px rgba(0,0,0,0.12)";}}
              onMouseLeave={e=>{e.currentTarget.style.border="2px solid transparent";e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 2px 12px rgba(0,0,0,0.06)";}}>
              <div style={{width:52,height:52,borderRadius:"50%",background:`${cat.color}16`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}><Icon size={24} color={cat.color}/></div>
              <div style={{fontWeight:700,fontSize:14.5}}>{cat.label}</div>
              <div style={{fontSize:12,color:C.muted,marginTop:4}}>{cnt} listings</div>
            </div>;
          })}
        </div>
      </div>

      {/* RECENT LISTINGS */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"52px 24px 0"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
          <h2 style={{fontSize:24,fontWeight:800,margin:0}}>Recent Listings</h2>
          <span onClick={()=>goto("listings")} style={{color:C.saffron,fontWeight:700,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",gap:3}}>View all <ChevronRight size={15}/></span>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))",gap:18}}>
          {listings.filter(l=>l.verified).slice(0,3).map(l=><Card key={l.id} l={l} onView={()=>{setSelected(l);goto("detail");}}/>)}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={{background:C.navy,color:"#fff",marginTop:60,padding:"60px 24px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <h2 style={{fontSize:26,fontWeight:800,textAlign:"center",marginBottom:6}}>How Milap Works</h2>
          <p style={{textAlign:"center",color:"rgba(255,255,255,0.55)",marginBottom:44,fontSize:14}}>Simple 3-step process to reunite with your loved ones</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:28}}>
            {[
              {n:"01",emoji:"📝",title:"Post a Listing",desc:"Fill in details about the missing person or lost connection. Add a photo for better reach."},
              {n:"02",emoji:"📡",title:"Reach Thousands",desc:"Your verified listing reaches users across 28 states — on web, WhatsApp & social media."},
              {n:"03",emoji:"🤝",title:"Reunite!",desc:"Someone recognizes them and unlocks contact via ₹99 secure payment. You connect and reunite!"},
            ].map(s=>(
              <div key={s.n} style={{textAlign:"center",padding:24,borderRadius:14,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)"}}>
                <div style={{fontSize:34,marginBottom:14}}>{s.emoji}</div>
                <div style={{color:C.marigold,fontWeight:800,fontSize:12,marginBottom:8}}>STEP {s.n}</div>
                <div style={{fontWeight:700,fontSize:16,marginBottom:10}}>{s.title}</div>
                <div style={{color:"rgba(255,255,255,0.6)",fontSize:13.5,lineHeight:1.7}}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"60px 24px"}}>
        <h2 style={{fontSize:26,fontWeight:800,textAlign:"center",marginBottom:6}}>💛 Success Stories</h2>
        <p style={{textAlign:"center",color:C.muted,marginBottom:32,fontSize:14}}>Real families, real reunions</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:18}}>
          {STORIES.map((s,i)=>{
            const cat=CATS.find(c=>c.key===s.type);
            return <div key={i} style={{background:"#fff",borderRadius:16,padding:24,boxShadow:"0 2px 12px rgba(0,0,0,0.07)",borderTop:`4px solid ${cat?.color||C.saffron}`}}>
              <div style={{color:C.marigold,fontSize:18,marginBottom:10}}>★★★★★</div>
              <p style={{color:C.text,lineHeight:1.75,fontSize:13.5,marginBottom:16}}>"{s.text}"</p>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <img src={s.img} alt="" style={{width:38,height:38,borderRadius:"50%",objectFit:"cover"}}/>
                <div>
                  <div style={{fontWeight:700,fontSize:14}}>{s.name}</div>
                  <div style={{fontSize:12,color:C.muted}}>{s.city}</div>
                </div>
              </div>
            </div>;
          })}
        </div>
      </div>

      {/* CTA */}
      <div style={{background:`linear-gradient(135deg,${C.saffron},${C.gold})`,color:"#fff",padding:"52px 24px",textAlign:"center"}}>
        <h2 style={{fontSize:28,fontWeight:900,marginBottom:10}}>Kya Aapka Koi Kho Gaya?</h2>
        <p style={{fontSize:15,opacity:0.9,marginBottom:28,maxWidth:480,margin:"0 auto 28px"}}>Post a listing now — free, takes 2 minutes, and thousands will see it across India.</p>
        <Btn onClick={()=>goto("post")} style={{background:"#fff",color:C.saffron,padding:"13px 32px",fontSize:15,margin:"0 auto"}}>Post a Listing — Free <ArrowRight size={16}/></Btn>
      </div>

      {/* FOOTER */}
      <footer style={{background:C.navy,color:"rgba(255,255,255,0.65)",padding:"44px 24px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:32,marginBottom:32}}>
            <div>
              <div style={{fontSize:20,fontWeight:900,color:"#fff",marginBottom:8}}>🪔 Milap</div>
              <div style={{fontSize:13,lineHeight:1.7,maxWidth:220}}>India's most trusted missing persons reunification platform.</div>
              <div style={{marginTop:12,fontSize:13,color:C.marigold,fontWeight:700}}>🌐 www.milap.in</div>
              <div style={{marginTop:4,fontSize:12}}>📧 help@milap.in</div>
            </div>
            <div>
              <div style={{fontWeight:700,color:"#fff",marginBottom:12}}>Platform</div>
              {[["home","Home"],["listings","Search Listings"],["post","Post a Listing"],["admin_login","Admin Login"]].map(([v,l])=>(
                <div key={v} onClick={()=>goto(v)} style={{marginBottom:8,cursor:"pointer",fontSize:13}}>{l}</div>
              ))}
            </div>
            <div>
              <div style={{fontWeight:700,color:"#fff",marginBottom:12}}>Categories</div>
              {CATS.filter(c=>c.key!=="all").map(c=>(
                <div key={c.key} onClick={()=>{setFilterCat(c.key);goto("listings");}} style={{marginBottom:8,cursor:"pointer",fontSize:13}}>{c.label}</div>
              ))}
            </div>
            <div>
              <div style={{fontWeight:700,color:"#fff",marginBottom:12}}>Contact</div>
              <div style={{fontSize:13,marginBottom:6}}>📞 1800-MILAP-IN</div>
              <div style={{fontSize:13,marginBottom:6}}>📧 help@milap.in</div>
              <div style={{fontSize:13}}>📍 New Delhi, India</div>
            </div>
          </div>
          <div style={{borderTop:"1px solid rgba(255,255,255,0.1)",paddingTop:20,textAlign:"center",fontSize:12}}>
            © 2025 Milap (मिलाप) · All rights reserved · <span style={{color:C.marigold}}>milap.in</span> · Made with 🧡 for India
          </div>
        </div>
      </footer>
    </>}

    {view==="listings"&&<div style={{maxWidth:1100,margin:"0 auto",padding:"36px 24px"}}>
      <h2 style={{fontSize:26,fontWeight:800,marginBottom:4}}>Search Listings</h2>
      <p style={{color:C.muted,marginBottom:22,fontSize:14}}>{filtered.length} of {listings.length} listings shown</p>
      <div style={{background:"#fff",borderRadius:14,padding:18,marginBottom:22,boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
        <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:14,flexWrap:"wrap"}}>
          <div style={{flex:1,minWidth:200,position:"relative"}}>
            <Search size={15} style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:C.muted}}/>
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name, city, description..." style={{...inputSt,paddingLeft:36}}/>
          </div>
          {query&&<button onClick={()=>setQuery("")} style={{...btnBase,background:"#f0ebe5",color:C.text,padding:"10px 14px",fontSize:13,display:"flex",alignItems:"center",gap:4}}><X size={14}/> Clear</button>}
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {CATS.map(cat=>(
            <button key={cat.key} onClick={()=>setFilterCat(cat.key)} style={{...btnBase,padding:"7px 14px",fontSize:12.5,background:filterCat===cat.key?cat.color:"#f0ebe5",color:filterCat===cat.key?"#fff":C.text,transition:"all 0.2s"}}>{cat.label} {cat.key==="all"?"":`(${listings.filter(l=>l.type===cat.key).length})`}</button>
          ))}
        </div>
      </div>
      {filtered.length===0?(
        <div style={{textAlign:"center",padding:60,color:C.muted}}>
          <div style={{fontSize:40,marginBottom:12}}>🔍</div>
          <div style={{fontWeight:700,fontSize:16}}>No listings found</div>
          <div style={{fontSize:13,marginTop:6}}>Try different keywords or category</div>
        </div>
      ):(
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))",gap:18}}>
          {filtered.map(l=><Card key={l.id} l={l} onView={()=>{setSelected(l);goto("detail");}}/>)}
        </div>
      )}
    </div>}
  </div>;
}