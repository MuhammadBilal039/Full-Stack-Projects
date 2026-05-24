// ─── Loader.jsx ────────────────────────────────────────────────────────────
// Shown while notes are being fetched from the server.

const styles = {
  wrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "80px 0",
    gap: 14,
    color: "#a0aec0",
  },
  spinner: {
    width: 36,
    height: 36,
    border: "3px solid #e2e8f0",
    borderTop: "3px solid #4f46e5",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
};

export default function Loader() {
  return (
    <>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={styles.wrap}>
        <div style={styles.spinner} />
        <p style={{ fontSize: 14 }}>Loading notes...</p>
      </div>
    </>
  );
}