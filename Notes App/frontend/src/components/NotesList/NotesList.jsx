// ─── NoteList.jsx ──────────────────────────────────────────────────────────
// Renders the grid of notes or an empty state message.
// Props:
//   notes    – array of note objects
//   onEdit   – called with note object
//   onDelete – called with note _id

import NoteCard from "../NoteCard/NoteCard";

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: 18,
  },
  empty: {
    textAlign: "center",
    padding: "80px 0",
    color: "#a0aec0",
  },
  emptyIcon: {
    fontSize: 48,
    display: "block",
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
  },
};

export default function NoteList({ notes, onEdit, onDelete }) {
  if (notes.length === 0) {
    return (
      <div style={styles.empty}>
        <span style={styles.emptyIcon}>📭</span>
        <p style={styles.emptyText}>No notes found. Create one!</p>
      </div>
    );
  }

  return (
    <div style={styles.grid}>
      {notes.map((note) => (
        <NoteCard
          key={note._id}
          note={note}
          onEdit={() => onEdit(note)}
          onDelete={() => onDelete(note._id)}
        />
      ))}
    </div>
  );
}