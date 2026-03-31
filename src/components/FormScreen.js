import { useState } from "react";
import EmojiRow from "./EmojiRow";
import  styles from "../styles";

export default function FormScreen({ onSubmit }) {
  const [ratings, setRatings] = useState({ travail: null, temps: null, service: null });
  const [comment, setComment] = useState("");

  const allFilled = ratings.travail && ratings.temps && ratings.service;

  return (
    <div style={styles.card}>
      <div style={styles.logo}>
        <span style={styles.logoIcon}>✦</span> Votre Service
      </div>
      <div style={styles.formBody}>
        <h2 style={styles.sectionTitle}>Qualité du travail</h2>
        <p style={styles.subLabel}>Êtes-vous satisfait de la qualité du travail réalisé ?</p>
        <EmojiRow value={ratings.travail} onChange={(v) => setRatings((r) => ({ ...r, travail: v }))} />

        <h2 style={styles.sectionTitle}>Respect du temps</h2>
        <p style={styles.subLabel}>Le service a-t-il été rendu dans les délais ?</p>
        <div style={styles.timeOptions}>
          {["Très en avance", "Légèrement en avance", "À l'heure", "En retard"].map((opt) => (
            <button
              key={opt}
              onClick={() => setRatings((r) => ({ ...r, temps: opt }))}
              style={{
                ...styles.chipBtn,
                background: ratings.temps === opt ? "#3b82f6" : "#f1f5f9",
                color: ratings.temps === opt ? "#fff" : "#475569",
              }}
            >
              {opt}
            </button>
          ))}
        </div>

        <h2 style={styles.sectionTitle}>Qualité du service</h2>
        <p style={styles.subLabel}>Comment évaluez-vous notre service ?</p>
        <EmojiRow value={ratings.service} onChange={(v) => setRatings((r) => ({ ...r, service: v }))} />

        <textarea
          style={styles.textarea}
          placeholder="Laissez un commentaire..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button
          style={{ ...styles.primaryBtn, opacity: allFilled ? 1 : 0.5 }}
          disabled={!allFilled}
          onClick={() => onSubmit({ ...ratings, comment })}
        >
          Envoyer l'évaluation
        </button>
      </div>
    </div>
  );
}