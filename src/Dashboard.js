const MOCK_FEEDBACKS = [
  { date: "13/05/2021", travail: "😄", temps: "🙂", service: "😄", comment: "Très bon service" },
  { date: "12/05/2021", travail: "🙂", temps: "😄", service: "🙂", comment: "Rapide" },
  { date: "11/05/2021", travail: "😄", temps: "😄", service: "😄", comment: "Super journal" },
];

const PIE = [
  { label: "Travail", pct: 50, color: "#3b82f6" },
  { label: "Temps", pct: 30, color: "#22c55e" },
  { label: "Service", pct: 20, color: "#f97316" },
];

function MiniPie() {
  let cum = 0;
  const r = 45, cx = 60, cy = 60;
  const slices = PIE.map((s) => {
    const start = cum;
    cum += s.pct;
    const a1 = (start / 100) * 2 * Math.PI - Math.PI / 2;
    const a2 = (cum / 100) * 2 * Math.PI - Math.PI / 2;
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    return { ...s, d: `M${cx},${cy} L${x1},${y1} A${r},${r} 0 0,1 ${x2},${y2} Z` };
  });
  return (
    <svg width={120} height={120}>
      {slices.map((s) => <path key={s.label} d={s.d} fill={s.color} />)}
    </svg>
  );
}

function MiniLine() {
  const pts = [[0,40],[20,30],[40,35],[60,20],[80,25],[100,10]];
  const toPath = (arr) => arr.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const colors = ["#3b82f6", "#22c55e", "#f97316"];
  const offsets = [0, 5, -5];
  return (
    <svg width={110} height={60} viewBox="-5 -5 115 65">
      {colors.map((c, i) => (
        <path key={c} d={toPath(pts.map(([x, y]) => [x, y + offsets[i]]))}
          stroke={c} strokeWidth={2} fill="none" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

function DashboardScreen() {
  const stats = [
    { label: "Qualité du Travail", value: "4.2/5" },
    { label: "Respect du Temps", value: "4.0/5" },
    { label: "Service Client", value: "4.5/5" },
  ];
  return (
    <div style={{ ...styles.card, minWidth: 480 }}>
      <div style={styles.logo}>
        <span style={styles.logoIcon}>✦</span> Votre Service
        <span style={{ marginLeft: "auto", fontSize: 12, color: "#94a3b8" }}>Dashboard</span>
      </div>
      <div style={styles.dashBody}>
        {/* Stats */}
        <div style={styles.statsRow}>
          {stats.map((s) => (
            <div key={s.label} style={styles.statCard}>
              <p style={styles.statLabel}>{s.label}</p>
              <p style={styles.statValue}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div style={styles.chartsRow}>
          <div style={styles.chartBox}>
            <p style={styles.chartTitle}>Satisfaction des Clients</p>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <MiniPie />
              <div>
                {PIE.map((p) => (
                  <div key={p.label} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 2, background: p.color, display: "inline-block" }} />
                    <span style={{ fontSize: 11, color: "#64748b" }}>{p.label} {p.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={styles.chartBox}>
            <p style={styles.chartTitle}>Évolution des Avis</p>
            <MiniLine />
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              {["Travail", "Temps", "Service"].map((l, i) => (
                <span key={l} style={{ fontSize: 10, color: ["#3b82f6","#22c55e","#f97316"][i] }}>● {l}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <p style={{ ...styles.chartTitle, marginBottom: 8 }}>Liste des Feedbacks</p>
        <table style={styles.table}>
          <thead>
            <tr>
              {["Date","Travail","Temps","Service","Commentaire",""].map((h) => (
                <th key={h} style={styles.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MOCK_FEEDBACKS.map((f, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? "#f8fafc" : "#fff" }}>
                <td style={styles.td}>{f.date}</td>
                <td style={styles.td}>{f.travail}</td>
                <td style={styles.td}>{f.temps}</td>
                <td style={styles.td}>{f.service}</td>
                <td style={styles.td}>{f.comment}</td>
                <td style={styles.td}>
                  <button style={styles.viewBtn}>Voir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}