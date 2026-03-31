import { useState } from "react";

// ── CONFIG ────────────────────────────────────────────────────────────────────
const API_URL      = "http://127.0.0.1:8000/api/evaluations";
const DASHBOARD_PIN = "1234"; // 👈 change ton PIN ici

const TEST_DATA = [
  { id:1,  qualite_travail:4, respect_temps:"À l'heure",            qualite_service:4, commentaire:"Excellent travail!",  created_at:"2026-03-01T10:00:00" },
  { id:2,  qualite_travail:3, respect_temps:"Légèrement en avance",  qualite_service:3, commentaire:"Bon service",         created_at:"2026-03-05T11:30:00" },
  { id:3,  qualite_travail:2, respect_temps:"En retard",             qualite_service:2, commentaire:"Peut mieux faire",    created_at:"2026-03-08T09:15:00" },
  { id:4,  qualite_travail:4, respect_temps:"Très en avance",        qualite_service:4, commentaire:"Parfait!",            created_at:"2026-03-10T14:00:00" },
  { id:5,  qualite_travail:3, respect_temps:"À l'heure",             qualite_service:3, commentaire:"",                   created_at:"2026-03-12T16:45:00" },
  { id:6,  qualite_travail:1, respect_temps:"En retard",             qualite_service:1, commentaire:"Très déçu",          created_at:"2026-03-15T08:00:00" },
  { id:7,  qualite_travail:4, respect_temps:"Très en avance",        qualite_service:4, commentaire:"Super rapide",       created_at:"2026-03-18T10:30:00" },
  { id:8,  qualite_travail:3, respect_temps:"Légèrement en avance",  qualite_service:3, commentaire:"Correct",            created_at:"2026-03-20T13:00:00" },
  { id:9,  qualite_travail:4, respect_temps:"À l'heure",             qualite_service:4, commentaire:"Je recommande",      created_at:"2026-03-25T15:00:00" },
  { id:10, qualite_travail:2, respect_temps:"En retard",             qualite_service:2, commentaire:"Délai non respecté", created_at:"2026-03-28T09:00:00" },
];
// ─────────────────────────────────────────────────────────────────────────────

const EMOJIS = [
  { label: "Mauvais",   emoji: "😡", value: 1, color: "#ef4444" },
  { label: "Moyen",     emoji: "😕", value: 2, color: "#f97316" },
  { label: "Bon",       emoji: "🙂", value: 3, color: "#facc15" },
  { label: "Excellent", emoji: "😄", value: 4, color: "#22c55e" },
];
const TIME_EMOJIS = [
  { label: "Très en avance", emoji: "🚀", value: "Très en avance",       color: "#22c55e" },
  { label: "En avance",      emoji: "⏩", value: "Légèrement en avance",  color: "#3b82f6" },
  { label: "À l'heure",      emoji: "🕐", value: "À l'heure",             color: "#facc15" },
  { label: "En retard",      emoji: "🐢", value: "En retard",             color: "#ef4444" },
];
const EMOJI_MAP = { 1:"😡", 2:"😕", 3:"🙂", 4:"😄" };
const TIME_EMOJI_MAP = {
  "Très en avance":"🚀", "Légèrement en avance":"⏩", "À l'heure":"🕐", "En retard":"🐢",
};
const TEMPSCORE = { "Très en avance":4, "Légèrement en avance":3, "À l'heure":2, "En retard":1 };

// ─── PIN Screen ───────────────────────────────────────────────────────────────
function PinScreen({ onSuccess }) {
  const [pin, setPin]       = useState("");
  const [error, setError]   = useState(false);
  const [shake, setShake]   = useState(false);

  const handleKey = (digit) => {
    if (pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    setError(false);
    if (next.length === 4) {
      if (next === DASHBOARD_PIN) {
        setTimeout(() => onSuccess(), 200);
      } else {
        setShake(true);
        setError(true);
        setTimeout(() => { setPin(""); setShake(false); }, 600);
      }
    }
  };

  const handleDel = () => { setPin((p) => p.slice(0, -1)); setError(false); };

  return (
    <div style={styles.card}>
      <div style={styles.logo}>
        <span style={styles.logoIcon}>✦</span> Votre Service
        <span style={{ marginLeft: "auto", fontSize: 12, color: "#94a3b8" }}>Dashboard</span>
      </div>
      <div style={{ padding: "32px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🔐</div>
          <p style={{ fontSize: 14, fontWeight: 700, color: "#1e293b", margin: 0 }}>Accès Dashboard</p>
          <p style={{ fontSize: 12, color: "#94a3b8", margin: "4px 0 0" }}>Entrez le code PIN à 4 chiffres</p>
        </div>

        {/* Dots */}
        <div style={{
          display: "flex", gap: 14,
          animation: shake ? "shake 0.4s ease" : "none",
        }}>
          {[0,1,2,3].map((i) => (
            <div key={i} style={{
              width: 14, height: 14, borderRadius: "50%",
              background: i < pin.length
                ? (error ? "#ef4444" : "#3b82f6")
                : "#e2e8f0",
              transition: "background 0.15s",
            }} />
          ))}
        </div>

        {error && (
          <p style={{ fontSize: 12, color: "#ef4444", margin: "-12px 0 0", fontWeight: 600 }}>
            PIN incorrect
          </p>
        )}

        {/* Keypad */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, width: "100%" }}>
          {[1,2,3,4,5,6,7,8,9].map((d) => (
            <button key={d} style={styles.pinBtn} onClick={() => handleKey(String(d))}>{d}</button>
          ))}
          <div />
          <button style={styles.pinBtn} onClick={() => handleKey("0")}>0</button>
          <button style={{ ...styles.pinBtn, fontSize: 18, color: "#64748b" }} onClick={handleDel}>⌫</button>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20%      { transform: translateX(-8px); }
          40%      { transform: translateX(8px); }
          60%      { transform: translateX(-6px); }
          80%      { transform: translateX(6px); }
        }
      `}</style>
    </div>
  );
}

// ─── Welcome ──────────────────────────────────────────────────────────────────
function WelcomeScreen({ onStart }) {
  return (
    <div style={styles.card}>
      <div style={styles.logo}><span style={styles.logoIcon}>✦</span> Votre Service</div>
      <div style={styles.welcomeBody}>
        <p style={styles.welcomeText}>Merci de prendre quelques secondes pour évaluer notre service.</p>
        <button style={styles.primaryBtn} onClick={onStart}>Commencer l'évaluation</button>
      </div>
    </div>
  );
}

// ─── EmojiRow ─────────────────────────────────────────────────────────────────
function EmojiRow({ value, onChange, emojis }) {
  return (
    <div style={styles.emojiSection}>
      <div style={styles.emojiRow}>
        {emojis.map((e) => (
          <button key={e.value} onClick={() => onChange(e.value)} style={{
            ...styles.emojiBtn,
            background: value === e.value ? e.color + "22" : "transparent",
            border: `2px solid ${value === e.value ? e.color : "#e2e8f0"}`,
            transform: value === e.value ? "scale(1.15)" : "scale(1)",
          }}>
            <span style={{ fontSize: 26 }}>{e.emoji}</span>
            <span style={{ ...styles.emojiLabel, color: value === e.value ? e.color : "#94a3b8" }}>{e.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Form ─────────────────────────────────────────────────────────────────────
function FormScreen({ onSubmit }) {
  const [ratings, setRatings] = useState({ travail: null, temps: null, service: null });
  const [comment, setComment] = useState("");
  const allFilled = ratings.travail && ratings.temps && ratings.service;

  const handleSubmit = async () => {
    const entry = { qualite_travail: ratings.travail, respect_temps: ratings.temps, qualite_service: ratings.service, commentaire: comment };
    try {
      await fetch(API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(entry) });
    } catch (e) { console.error(e); }
    onSubmit({ ...entry, id: Date.now(), created_at: new Date().toISOString() });
  };

  return (
    <div style={styles.card}>
      <div style={styles.logo}><span style={styles.logoIcon}>✦</span> Votre Service</div>
      <div style={styles.formBody}>
        <h2 style={styles.sectionTitle}>Qualité du travail</h2>
        <p style={styles.subLabel}>Êtes-vous satisfait de la qualité du travail réalisé ?</p>
        <EmojiRow emojis={EMOJIS} value={ratings.travail} onChange={(v) => setRatings((r) => ({ ...r, travail: v }))} />

        <h2 style={styles.sectionTitle}>Respect du temps</h2>
        <p style={styles.subLabel}>Le service a-t-il été rendu dans les délais ?</p>
        <EmojiRow emojis={TIME_EMOJIS} value={ratings.temps} onChange={(v) => setRatings((r) => ({ ...r, temps: v }))} />

        <h2 style={styles.sectionTitle}>Qualité du service</h2>
        <p style={styles.subLabel}>Comment évaluez-vous notre service ?</p>
        <EmojiRow emojis={EMOJIS} value={ratings.service} onChange={(v) => setRatings((r) => ({ ...r, service: v }))} />

        <textarea style={styles.textarea} placeholder="Laissez un commentaire..." value={comment} onChange={(e) => setComment(e.target.value)} />
        <button style={{ ...styles.primaryBtn, opacity: allFilled ? 1 : 0.5 }} disabled={!allFilled} onClick={handleSubmit}>
          Envoyer l'évaluation
        </button>
      </div>
    </div>
  );
}

// ─── Thanks ───────────────────────────────────────────────────────────────────
function ThankYouScreen({ onBack }) {
  return (
    <div style={{ ...styles.card, alignItems: "center", justifyContent: "center", minHeight: 420 }}>
      <div style={styles.successCircle}>✓</div>
      <h2 style={{ ...styles.sectionTitle, textAlign: "center", marginTop: 24 }}>Merci pour votre avis !</h2>
      <p style={{ color: "#64748b", textAlign: "center", marginBottom: 32, lineHeight: 1.6 }}>
        Votre évaluation nous aide à améliorer notre service.
      </p>
      <button style={styles.primaryBtn} onClick={onBack}>Retour à l'accueil</button>
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function ScoreBar({ value }) {
  const pct = value !== null ? (value / 4) * 100 : 0;
  const color = pct >= 75 ? "#22c55e" : pct >= 50 ? "#facc15" : "#ef4444";
  return (
    <div style={{ width: "100%", background: "#e2e8f0", borderRadius: 99, height: 5, marginTop: 4 }}>
      <div style={{ width: `${pct}%`, background: color, height: 5, borderRadius: 99, transition: "width 0.6s" }} />
    </div>
  );
}

function MiniPie({ data }) {
  let cum = 0;
  const r = 42, cx = 50, cy = 50, total = data.reduce((s,d)=>s+d.pct,0)||1;
  const slices = data.map((s) => {
    const st = cum; cum += (s.pct/total)*100;
    const a1=(st/100)*2*Math.PI-Math.PI/2, a2=(cum/100)*2*Math.PI-Math.PI/2;
    const x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1),x2=cx+r*Math.cos(a2),y2=cy+r*Math.sin(a2);
    return { ...s, d: `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${(s.pct/total)>0.5?1:0},1 ${x2},${y2} Z` };
  });
  return <svg width={100} height={100} viewBox="0 0 100 100">{slices.map((s)=><path key={s.label} d={s.d} fill={s.color}/>)}</svg>;
}

function MiniLine({ points }) {
  if (!points || points.length < 2) return <p style={{ fontSize:11, color:"#94a3b8" }}>Pas assez de données</p>;
  const w=110, h=50;
  const tx=(i)=>(i/(points.length-1))*w, ty=(v)=>h-(v/4)*h;
  const tp=(k)=>points.map((p,i)=>`${i===0?"M":"L"}${tx(i)},${ty(p[k])}`).join(" ");
  return (
    <svg width={w} height={h+10} viewBox={`-5 -5 ${w+10} ${h+10}`}>
      <path d={tp("travail")} stroke="#3b82f6" strokeWidth={2} fill="none" strokeLinejoin="round"/>
      <path d={tp("service")} stroke="#f97316" strokeWidth={2} fill="none" strokeLinejoin="round"/>
    </svg>
  );
}

function DashboardScreen({ feedbacks, onLogout }) {
  const avg = (key) => {
    const vals = feedbacks.map((f)=>Number(f[key])).filter((v)=>!isNaN(v)&&v>0);
    return vals.length ? vals.reduce((a,b)=>a+b,0)/vals.length : null;
  };
  const aTravail = avg("qualite_travail");
  const aService = avg("qualite_service");
  const tVals = feedbacks.map((f)=>TEMPSCORE[f.respect_temps]).filter(Boolean);
  const aTemps = tVals.length ? tVals.reduce((a,b)=>a+b,0)/tVals.length : null;
  const allS = [aTravail,aTemps,aService].filter((v)=>v!==null);
  const global = allS.length ? allS.reduce((a,b)=>a+b,0)/allS.length : null;
  const satPct = feedbacks.length ? Math.round(feedbacks.filter((f)=>Number(f.qualite_service)>=3).length/feedbacks.length*100) : null;

  const tCounts = {};
  feedbacks.forEach((f)=>{ if(f.respect_temps) tCounts[f.respect_temps]=(tCounts[f.respect_temps]||0)+1; });
  const topTemps = Object.entries(tCounts).sort((a,b)=>b[1]-a[1])[0];

  const sCount = {1:0,2:0,3:0,4:0};
  feedbacks.forEach((f)=>{ const v=Number(f.qualite_service); if(sCount[v]!==undefined) sCount[v]++; });
  const pieData = [
    { label:"Mauvais 😡", pct:sCount[1], color:"#ef4444" },
    { label:"Moyen 😕",   pct:sCount[2], color:"#f97316" },
    { label:"Bon 🙂",     pct:sCount[3], color:"#facc15" },
    { label:"Excellent 😄", pct:sCount[4], color:"#22c55e" },
  ].filter((d)=>d.pct>0);

  const linePoints = feedbacks.slice(-10).map((f)=>({ travail:Number(f.qualite_travail)||0, service:Number(f.qualite_service)||0 }));

  const stats = [
    { label:"Score global",    disp: global!==null ? `${global.toFixed(1)}/4` : "–",    raw: global },
    { label:"Satisfaction",    disp: satPct!==null ? `${satPct}%` : "–",                 raw: satPct!==null ? satPct/100*4 : null },
    { label:"Total avis",      disp: feedbacks.length,                                    raw: null },
    { label:"Qualité travail", disp: aTravail!==null ? `${aTravail.toFixed(1)}/4` : "–", raw: aTravail },
    { label:"Respect temps",   disp: aTemps!==null ? `${aTemps.toFixed(1)}/4` : "–",     raw: aTemps },
    { label:"Service client",  disp: aService!==null ? `${aService.toFixed(1)}/4` : "–", raw: aService },
  ];

  return (
    <div style={{ ...styles.card, width: 500 }}>
      <div style={styles.logo}>
        <span style={styles.logoIcon}>✦</span> Votre Service
        <span style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:12, color:"#94a3b8" }}>Dashboard · {feedbacks.length} avis</span>
          {/* 🔴 Bouton Déconnexion */}
          <button onClick={onLogout} style={{
            fontSize:11, color:"#ef4444", background:"#fef2f2",
            border:"1px solid #fecaca", borderRadius:8, padding:"3px 10px",
            cursor:"pointer", fontWeight:600,
          }}>
            🔒 Déconnexion
          </button>
        </span>
      </div>
      <div style={styles.dashBody}>

        {/* KPI */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
          {stats.map((s) => (
            <div key={s.label} style={styles.statCard}>
              <p style={styles.statLabel}>{s.label}</p>
              <p style={styles.statValue}>{s.disp}</p>
              {s.raw !== null && <ScoreBar value={s.raw} />}
            </div>
          ))}
        </div>

        {/* Ponctualité */}
        {topTemps && (
          <div style={{ background:"#f0fdf4", border:"1px solid #bbf7d0", borderRadius:10, padding:"8px 12px", display:"flex", alignItems:"center", gap:10 }}>
            <span style={{ fontSize:20 }}>{TIME_EMOJI_MAP[topTemps[0]]??""}</span>
            <div>
              <p style={{ margin:0, fontSize:11, color:"#16a34a", fontWeight:700 }}>Ponctualité dominante</p>
              <p style={{ margin:0, fontSize:13, color:"#1e293b", fontWeight:600 }}>{topTemps[0]} — {topTemps[1]} avis</p>
            </div>
          </div>
        )}

        {/* Charts */}
        <div style={styles.chartsRow}>
          <div style={styles.chartBox}>
            <p style={styles.chartTitle}>Satisfaction service</p>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <MiniPie data={pieData} />
              <div>
                {pieData.map((p) => (
                  <div key={p.label} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4 }}>
                    <span style={{ width:9, height:9, borderRadius:2, background:p.color, display:"inline-block" }}/>
                    <span style={{ fontSize:10, color:"#64748b" }}>{p.label} · {p.pct}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={styles.chartBox}>
            <p style={styles.chartTitle}>Évolution (10 derniers)</p>
            <MiniLine points={linePoints} />
            <div style={{ display:"flex", gap:8, marginTop:4 }}>
              <span style={{ fontSize:10, color:"#3b82f6" }}>● Travail</span>
              <span style={{ fontSize:10, color:"#f97316" }}>● Service</span>
            </div>
          </div>
        </div>

        {/* Table */}
        <p style={{ ...styles.chartTitle, marginBottom:6 }}>Liste des feedbacks</p>
        <div style={{ overflowX:"auto", maxHeight:200, overflowY:"auto" }}>
          <table style={styles.table}>
            <thead>
              <tr>{["Date","Travail","Temps","Service","Commentaire"].map((h)=><th key={h} style={styles.th}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {feedbacks.map((f,i) => (
                <tr key={f.id??i} style={{ background: i%2===0?"#f8fafc":"#fff" }}>
                  <td style={styles.td}>{f.created_at ? new Date(f.created_at).toLocaleDateString("fr-FR") : "–"}</td>
                  <td style={styles.td}>{EMOJI_MAP[f.qualite_travail]??f.qualite_travail}</td>
                  <td style={styles.td}>{TIME_EMOJI_MAP[f.respect_temps]??f.respect_temps}</td>
                  <td style={styles.td}>{EMOJI_MAP[f.qualite_service]??f.qualite_service}</td>
                  <td style={styles.td}>{f.commentaire||"–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen]           = useState("welcome");
  const [dashUnlocked, setDashUnlocked] = useState(false);
  const [feedbacks, setFeedbacks]     = useState([...TEST_DATA]);

  // 👇 Quand l'API est prête, décommente le useEffect :
  // useEffect(() => {
  //   fetch(API_URL).then(r=>r.json()).then(d=>setFeedbacks(Array.isArray(d)?d:d.data??[])).catch(console.error);
  // }, []);

  const handleFormSubmit = (entry) => {
    setFeedbacks((prev) => [...prev, entry]);
    setScreen("thanks");
  };

  // Navigation vers dashboard : demande PIN si pas encore déverrouillé
  const handleNavDashboard = () => {
    if (dashUnlocked) {
      setScreen("dashboard");
    } else {
      setScreen("pin");
    }
  };

  const handlePinSuccess = () => {
    setDashUnlocked(true);
    setScreen("dashboard");
  };

  const handleLogout = () => {
    setDashUnlocked(false);
    setScreen("welcome");
  };

  // ── Boutons de navigation (routeur) ─────────────────────────────────────────
  const NAV = [
    { key: "welcome",   label: "🏠 Accueil",     action: () => setScreen("welcome") },
    { key: "form",      label: "📝 Évaluation",   action: () => setScreen("form") },
    { key: "thanks",    label: "✅ Merci",         action: () => setScreen("thanks") },
    { key: "dashboard", label: "📊 Dashboard",    action: handleNavDashboard },
  ];

  const activeKey = screen === "pin" ? "dashboard" : screen;

  return (
    <div style={styles.root}>
      <div style={styles.phoneRow}>
        <div style={{ display:"flex", gap:20, flexWrap:"wrap", justifyContent:"center" }}>
          {screen === "welcome"   && <WelcomeScreen onStart={() => setScreen("form")} />}
          {screen === "form"      && <FormScreen onSubmit={handleFormSubmit} />}
          {screen === "thanks"    && <ThankYouScreen onBack={() => setScreen("welcome")} />}
          {screen === "pin"       && <PinScreen onSuccess={handlePinSuccess} />}
          {screen === "dashboard" && <DashboardScreen feedbacks={feedbacks} onLogout={handleLogout} />}
        </div>
      </div>

      {/* ── Boutons Routeur ── */}
      <div style={styles.navBar}>
        {NAV.map((n) => (
          <button
            key={n.key}
            style={{
              ...styles.navBtn,
              background: activeKey === n.key ? "#3b82f6" : "#e2e8f0",
              color:      activeKey === n.key ? "#fff"    : "#475569",
            }}
            onClick={n.action}
          >
            {n.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  root:         { fontFamily:"'Segoe UI',sans-serif", background:"#f0f4f8", minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:20 },
  phoneRow:     { display:"flex", justifyContent:"center" },
  card:         { background:"#fff", borderRadius:20, boxShadow:"0 8px 40px rgba(0,0,0,0.10)", width:320, overflow:"hidden", display:"flex", flexDirection:"column" },
  logo:         { display:"flex", alignItems:"center", gap:8, padding:"14px 18px", borderBottom:"1px solid #f1f5f9", fontWeight:700, fontSize:15, color:"#1e293b" },
  logoIcon:     { color:"#3b82f6", fontSize:16 },
  welcomeBody:  { padding:"40px 24px", display:"flex", flexDirection:"column", alignItems:"center", gap:24 },
  welcomeText:  { color:"#475569", textAlign:"center", lineHeight:1.7, margin:0, fontSize:15 },
  primaryBtn:   { background:"linear-gradient(135deg,#3b82f6,#2563eb)", color:"#fff", border:"none", borderRadius:12, padding:"13px 28px", fontWeight:700, fontSize:14, cursor:"pointer", width:"100%", letterSpacing:0.3 },
  pinBtn:       { background:"#f8fafc", border:"1px solid #e2e8f0", borderRadius:12, padding:"14px", fontSize:18, fontWeight:700, color:"#1e293b", cursor:"pointer", transition:"all 0.12s" },
  formBody:     { padding:"18px 18px 24px", display:"flex", flexDirection:"column", gap:6, overflowY:"auto", maxHeight:560 },
  sectionTitle: { fontSize:14, fontWeight:700, color:"#1e293b", margin:"10px 0 2px" },
  subLabel:     { fontSize:12, color:"#94a3b8", margin:"0 0 6px" },
  emojiSection: { marginBottom:4 },
  emojiRow:     { display:"flex", gap:8, justifyContent:"space-between" },
  emojiBtn:     { display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"8px 6px", borderRadius:10, cursor:"pointer", flex:1, transition:"all 0.18s" },
  emojiLabel:   { fontSize:10, fontWeight:600 },
  textarea:     { border:"1.5px solid #e2e8f0", borderRadius:10, padding:"10px 12px", fontSize:13, color:"#334155", resize:"none", minHeight:70, outline:"none", fontFamily:"inherit" },
  successCircle:{ width:72, height:72, borderRadius:"50%", background:"linear-gradient(135deg,#22c55e,#16a34a)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, boxShadow:"0 4px 20px #22c55e44" },
  dashBody:     { padding:"14px 14px 20px", display:"flex", flexDirection:"column", gap:12 },
  statCard:     { background:"#f8fafc", borderRadius:10, padding:"10px 8px", textAlign:"center", border:"1px solid #e2e8f0" },
  statLabel:    { fontSize:10, color:"#94a3b8", margin:"0 0 4px", lineHeight:1.3 },
  statValue:    { fontSize:16, fontWeight:800, color:"#1e293b", margin:0 },
  chartsRow:    { display:"flex", gap:8 },
  chartBox:     { flex:1, background:"#f8fafc", borderRadius:10, padding:"10px 10px 8px", border:"1px solid #e2e8f0" },
  chartTitle:   { fontSize:11, fontWeight:700, color:"#475569", margin:"0 0 6px" },
  table:        { width:"100%", borderCollapse:"collapse", fontSize:11 },
  th:           { background:"#f1f5f9", padding:"6px 8px", textAlign:"left", color:"#64748b", fontWeight:700 },
  td:           { padding:"6px 8px", color:"#334155", borderBottom:"1px solid #f1f5f9" },
  navBar:       { display:"flex", gap:8, marginTop:20, flexWrap:"wrap", justifyContent:"center" },
  navBtn:       { border:"none", borderRadius:20, padding:"8px 16px", fontSize:12, fontWeight:700, cursor:"pointer", transition:"all 0.18s" },
};