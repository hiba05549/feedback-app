import { useState,useEffect } from "react";

const EMOJIS = [
  { label: "Mauvais", emoji: "😡", value: 1, color: "#ef4444" },
  { label: "Moyen", emoji: "😕", value: 2, color: "#f97316" },
  { label: "Bon", emoji: "🙂", value: 3, color: "#facc15" },
  { label: "Excellent", emoji: "😄", value: 4, color: "#22c55e" },
];

// ✅ Emojis dyal temps
const TIME_EMOJIS = [
  { label: "Très en avance", emoji: "🚀", value: 1, color: "#22c55e" },
  { label: "En avance", emoji: "⏱️", value: 2, color: "#84cc16" },
  { label: "À l'heure", emoji: "🕒", value: 3, color: "#facc15" },
  { label: "En retard", emoji: "🐢", value: 4, color: "#ef4444" },
];

// ─── Welcome ───
function WelcomeScreen({ onStart }) {
  return (
    <div style={styles.card}>
      <div style={styles.logo}>✦ Votre Service</div>
      <div style={styles.welcomeBody}>
        <p>Merci de prendre quelques secondes pour évaluer notre service.</p>
        <button style={styles.primaryBtn} onClick={onStart}>
          Commencer
        </button>
      </div>
    </div>
  );
}

// ─── EmojiRow ───
function EmojiRow({ emojis, value, onChange }) {
  return (
    <div style={styles.emojiRow}>
      {emojis.map((e) => (
        <button
          key={e.value}
          onClick={() => onChange(e.value)}
          style={{
            ...styles.emojiBtn,
            background: value === e.value ? e.color + "22" : "transparent",
            border: `2px solid ${value === e.value ? e.color : "#ccc"}`,
          }}
        >
          <span style={{ fontSize: 24 }}>{e.emoji}</span>
          <span>{e.label}</span>
        </button>
      ))}
    </div>
  );
}

// ─── Form ───
function FormScreen({ onSubmit }) {
  const [ratings, setRatings] = useState({
    travail: null,
    temps: null,
    service: null,
  });
  const [comment, setComment] = useState("");

  const allFilled =
    ratings.travail && ratings.temps && ratings.service;

  return (
    <div style={styles.card}>
      <div style={styles.logo}>✦ Votre Service</div>

      <h3>Qualité du travail</h3>
      <EmojiRow
        emojis={EMOJIS}
        value={ratings.travail}
        onChange={(v) =>
          setRatings((r) => ({ ...r, travail: v }))
        }
      />

      <h3>Respect du temps</h3>
      {/* ✅ emojis بدل buttons */}
      <EmojiRow
        emojis={TIME_EMOJIS}
        value={ratings.temps}
        onChange={(v) =>
          setRatings((r) => ({ ...r, temps: v }))
        }
      />

      <h3>Qualité du service</h3>
      <EmojiRow
        emojis={EMOJIS}
        value={ratings.service}
        onChange={(v) =>
          setRatings((r) => ({ ...r, service: v }))
        }
      />

      <textarea
        placeholder="Commentaire..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        style={styles.textarea}
      />

      <button
        disabled={!allFilled}
        onClick={() => onSubmit({ ...ratings, comment })}
        style={styles.primaryBtn}
      >
        Envoyer
      </button>
    </div>
  );
}

// ─── Thank You ───
function ThankYouScreen({ onBack }) {
  return (
    <div style={styles.card}>
      <h2>Merci !</h2>
      <button onClick={onBack}>Retour</button>
    </div>
  );
}

// ─── Dashboard ───
function DashboardScreen() {
  const [evaluations, setEvaluations] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // جلب التقييمات
    fetch("http://127.0.0.1:8000/api/evaluations")
      .then(res => res.json())
      .then(data => {
        setEvaluations(data.data.data);
      });

    // جلب الإحصائيات
    fetch("http://127.0.0.1:8000/api/evaluations/stats")
      .then(res => res.json())
      .then(data => {
        setStats(data.data);
      });
  }, []);

  const getLabel = (val) => {
    switch (val) {
      case 1: return "Mauvais";
      case 2: return "Moyen";
      case 3: return "Bon";
      case 4: return "Excellent";
      default: return "N/A";
    }
  };

  return (
    <div style={styles.card}>
      <h2>Dashboard</h2>

      {/* Statistiques */}
      {stats && (
        <div>
          <p>⭐ Travail: {stats.averages.travail}</p>
          <p>⭐ Service: {stats.averages.service}</p>
          <p>📊 Total: {stats.total}</p>
        </div>
      )}

      {/* Liste */}
      <h3>Evaluations</h3>

      <ul>
        {evaluations.map((item) => (
          <li key={item.id}>
            {getLabel(item.travail)} | {getLabel(item.service)} | {item.temps}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── App ───
export default function App() {
  const [screen, setScreen] = useState("welcome");

  return (
    <div style={styles.root}>
      {screen === "welcome" && (
        <WelcomeScreen onStart={() => setScreen("form")} />
      )}
      {screen === "form" && (
        <FormScreen onSubmit={() => setScreen("thanks")} />
      )}
      {screen === "thanks" && (
        <ThankYouScreen onBack={() => setScreen("welcome")} />
      )}
      {screen === "dashboard" && <DashboardScreen />}

      <div style={styles.nav}>
        <button onClick={() => setScreen("welcome")}>Accueil</button>
        <button onClick={() => setScreen("form")}>Form</button>
        <button onClick={() => setScreen("dashboard")}>Dashboard</button>
      </div>
    </div>
  );
}

// ─── Styles ───
const styles = {
  root: { textAlign: "center", padding: 20 },
  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 10,
    margin: "auto",
    width: 300,
  },
  logo: { fontWeight: "bold", marginBottom: 10 },
  welcomeBody: { marginTop: 20 },
  primaryBtn: {
    marginTop: 10,
    padding: 10,
    background: "blue",
    color: "#fff",
    border: "none",
    borderRadius: 5,
  },
  emojiRow: { display: "flex", gap: 5, justifyContent: "center" },
  emojiBtn: {
    padding: 10,
    borderRadius: 8,
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
  },
  textarea: { width: "100%", marginTop: 10 },
  nav: { marginTop: 20 },
};