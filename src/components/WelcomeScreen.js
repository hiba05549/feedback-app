export default function WelcomeScreen({ onStart }) {
  return (
    <div style={styles.card}>
      <div style={styles.logo}>
        <span style={styles.logoIcon}>✦</span> Votre Service
      </div>
      <div style={styles.welcomeBody}>
        <p style={styles.welcomeText}>
          Merci de prendre quelques secondes pour évaluer notre service.
        </p>
        <button style={styles.primaryBtn} onClick={onStart}>
          Commencer l'évaluation
        </button>
      </div>
    </div>
  );
}