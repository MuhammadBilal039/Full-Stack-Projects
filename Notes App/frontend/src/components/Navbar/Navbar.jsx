// ─── Navbar.jsx ────────────────────────────────────────────────────────────
// Shows app title, total note count, and "Add Note" button

const styles = {
  nav: {
    background: "#fff",
    borderBottom: "1px solid #e2e8f0",
    padding: "0 24px",
    height: 60,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 700,
    color: "#1a202c",
  },
  badge: {
    background: "#eef2ff",
    color: "#4f46e5",
    fontSize: 12,
    fontWeight: 600,
    padding: "2px 10px",
    borderRadius: 100,
  },
  btn: {
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "8px 18px",
    fontSize: 14,
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    gap: 6,
    transition: "background 0.2s",
  },
};

export default function Navbar({ count, onAdd }) {
  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <span style={styles.title}>📝 Notes App</span>
        <span style={styles.badge}>{count} {count === 1 ? "note" : "notes"}</span>
      </div>
      <button
        style={styles.btn}
        onMouseEnter={(e) => (e.target.style.background = "#3730a3")}
        onMouseLeave={(e) => (e.target.style.background = "#4f46e5")}
        onClick={onAdd}
      >
        + Add Note
      </button>
    </nav>
  );
}