const styles = {
  root: {
    fontFamily: "'Segoe UI', sans-serif",
    background: "#f0f4f8",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    background: "#fff",
    borderRadius: 20,
    boxShadow: "0 8px 40px rgba(0,0,0,0.10)",
    width: 320,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "14px 18px",
    borderBottom: "1px solid #f1f5f9",
    fontWeight: 700,
    fontSize: 15,
    color: "#1e293b",
  },
  formBody: {
    padding: "18px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: "#1e293b",
  },
  subLabel: {
    fontSize: 12,
    color: "#94a3b8",
  },
  emojiRow: {
    display: "flex",
    gap: 8,
  },
  emojiBtn: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    cursor: "pointer",
    border: "1px solid #e2e8f0",
  },
  emojiLabel: {
    fontSize: 10,
  },
  textarea: {
    border: "1px solid #e2e8f0",
    borderRadius: 10,
    padding: 10,
  },
  primaryBtn: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: 12,
    borderRadius: 10,
    cursor: "pointer",
  },
};

export default styles;