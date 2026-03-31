import React from "react";
import styles from "../styles"; // path حسب مكان EmojiRow.js

const EMOJIS = [
  { label: "Mauvais", emoji: "😡", value: 1, color: "#ef4444" },
  { label: "Moyen", emoji: "😕", value: 2, color: "#f97316" },
  { label: "Bon", emoji: "🙂", value: 3, color: "#facc15" },
  { label: "Excellent", emoji: "😄", value: 4, color: "#22c55e" },
];

export default function EmojiRow({ label, value, onChange }) {
  return (
    <div style={styles.emojiSection}>
      <p style={styles.questionLabel}>{label}</p>
      <div style={styles.emojiRow}>
        {EMOJIS.map((e) => (
          <button
            key={e.value}
            onClick={() => onChange(e.value)}
            style={{
              ...styles.emojiBtn,
              background: value === e.value ? e.color + "22" : "transparent",
              border: `2px solid ${value === e.value ? e.color : "#e2e8f0"}`,
              transform: value === e.value ? "scale(1.15)" : "scale(1)",
            }}
          >
            <span style={{ fontSize: 26 }}>{e.emoji}</span>
            <span style={{ ...styles.emojiLabel, color: value === e.value ? e.color : "#94a3b8" }}>
              {e.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}