// ─── NoteCard.jsx ──────────────────────────────────────────────────────────
// Displays a single note with Edit and Delete buttons.
// Props:
//   note     – note object { _id, title, description, createdAt }
//   onEdit   – called when Edit button clicked
//   onDelete – called when Delete button clicked

import { useState } from "react";

function formatDate(str) {
  if (!str) return "";
  return new Date(str).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric",
  });
}

const styles = {
  card: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 12,
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    transition: "box-shadow 0.2s",
  },
  title: {
    fontSize: 16,
    fontWeight: 700,
    color: "#1a202c",
    overflow: "hidden",
    display: "-webkit-box",
    WebkitLineClamp: 1,
    WebkitBoxOrient: "vertical",
  },
  desc: {
    fontSize: 14,
    color: "#4a5568",
    lineHeight: 1.6,
    overflow: "hidden",
    display: "-webkit-box",
    WebkitLineClamp: 3,
    WebkitBoxOrient: "vertical",
    flexGrow: 1,
  },
  date: {
    fontSize: 12,
    color: "#a0aec0",
  },
  divider: {
    borderTop: "1px solid #f0f4f8",
    margin: "4px 0",
  },
  actions: {
    display: "flex",
    gap: 8,
  },
  btnEdit: {
    flex: 1,
    padding: "7px 0",
    border: "1px solid #c3dafe",
    borderRadius: 8,
    background: "#ebf4ff",
    color: "#3b82f6",
    fontSize: 13,
    fontWeight: 600,
  },
  btnDelete: {
    flex: 1,
    padding: "7px 0",
    border: "1px solid #fed7d7",
    borderRadius: 8,
    background: "#fff5f5",
    color: "#e53e3e",
    fontSize: 13,
    fontWeight: 600,
  },
  btnDeleteConfirm: {
    flex: 1,
    padding: "7px 0",
    border: "1px solid #e53e3e",
    borderRadius: 8,
    background: "#e53e3e",
    color: "#fff",
    fontSize: 13,
    fontWeight: 600,
  },
};

export default function NoteCard({ note, onEdit, onDelete }) {
  const [confirm, setConfirm] = useState(false);

  const handleDeleteClick = () => {
    if (confirm) {
      onDelete();
    } else {
      setConfirm(true);
      setTimeout(() => setConfirm(false), 3000);
    }
  };

  return (
    <div
      style={styles.card}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      <p style={styles.title}>{note.title}</p>
      <p style={styles.desc}>{note.description}</p>
      <p style={styles.date}>🕐 {formatDate(note.createdAt)}</p>
      <div style={styles.divider} />
      <div style={styles.actions}>
        <button style={styles.btnEdit} onClick={onEdit}>
          ✏️ Edit
        </button>
        <button
          style={confirm ? styles.btnDeleteConfirm : styles.btnDelete}
          onClick={handleDeleteClick}
          title={confirm ? "Click again to confirm delete" : "Delete note"}
        >
          {confirm ? "Sure? ✓" : "🗑 Delete"}
        </button>
      </div>
    </div>
  );
}