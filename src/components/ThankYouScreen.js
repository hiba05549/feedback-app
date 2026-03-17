export default function ThankYouScreen({ onBack }) {
  return (
    <div style={{ ...styles.card, alignItems: "center", justifyContent: "center", minHeight: 420 }}>
      <div style={styles.successCircle}>✓</div>
      <h2 style={{ ...styles.sectionTitle, textAlign: "center", marginTop: 24 }}>Merci pour votre avis !</h2>
      <p style={{ color: "#64748b", textAlign: "center", marginBottom: 32, lineHeight: 1.6 }}>
        Votre évaluation nous aide à améliorer notre service.
      </p>
      <button style={styles.primaryBtn} onClick={onBack}>
        Retour à l'accueil
      </button>
    </div>
  );
}