// ─── NoteForm.jsx ──────────────────────────────────────────────────────────
// Used for both CREATE and EDIT.
// Props:
//   editNote  – note object if editing, null if creating
//   onSubmit  – called with { title, description }
//   onCancel  – called when user clicks Cancel

import { useState } from "react";

const styles = {
  card: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 12,
    padding: "24px",
    marginBottom: 28,
  },
  heading: {
    fontSize: 17,
    fontWeight: 700,
    color: "#1a202c",
    marginBottom: 18,
  },
  label: {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    color: "#4a5568",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  input: {
    width: "100%",
    padding: "10px 14px",
    border: "1px solid #cbd5e0",
    borderRadius: 8,
    fontSize: 15,
    outline: "none",
    marginBottom: 16,
    transition: "border-color 0.2s",
  },
  textarea: {
    width: "100%",
    padding: "10px 14px",
    border: "1px solid #cbd5e0",
    borderRadius: 8,
    fontSize: 15,
    outline: "none",
    resize: "vertical",
    minHeight: 100,
    marginBottom: 8,
    fontFamily: "inherit",
    transition: "border-color 0.2s",
  },
  error: {
    color: "#e53e3e",
    fontSize: 13,
    marginBottom: 16,
  },
  row: {
    display: "flex",
    gap: 10,
    justifyContent: "flex-end",
    marginTop: 8,
  },
  btnCancel: {
    padding: "9px 20px",
    border: "1px solid #cbd5e0",
    borderRadius: 8,
    background: "#fff",
    color: "#4a5568",
    fontSize: 14,
    fontWeight: 500,
  },
  btnSave: {
    padding: "9px 22px",
    border: "none",
    borderRadius: 8,
    background: "#4f46e5",
    color: "#fff",
    fontSize: 14,
    fontWeight: 600,
  },
};

export default function NoteForm({ editNote, onSubmit, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDesc] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Pre-fill when editing
  // useEffect(() => {
  //   if (editNote) {
  //     setTitle(editNote.title);
  //     setDesc(editNote.description);
  //   } else {
  //     setTitle("");
  //     setDesc("");
  //   }
  //   setError("");
  // }, [editNote]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Both title and description are required.");
      return;
    }
    setSaving(true);
    await onSubmit({ title: title.trim(), description: description.trim() });
    setSaving(false);
  };

  return (
    <div style={styles.card}>
      <p style={styles.heading}>
        {editNote ? "✏️ Edit Note" : "➕ Create New Note"}
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <label style={styles.label} htmlFor="note-title">
          Title
        </label>
        <input
          id="note-title"
          style={styles.input}
          type="text"
          placeholder="Enter note title..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
          onFocus={(e) => (e.target.style.borderColor = "#4f46e5")}
          onBlur={(e) => (e.target.style.borderColor = "#cbd5e0")}
          autoFocus
        />

        <label style={styles.label} htmlFor="note-desc">
          Description
        </label>
        <textarea
          id="note-desc"
          style={styles.textarea}
          placeholder="Write your note here..."
          value={description}
          onChange={(e) => {
            setDesc(e.target.value);
            setError("");
          }}
          onFocus={(e) => (e.target.style.borderColor = "#4f46e5")}
          onBlur={(e) => (e.target.style.borderColor = "#cbd5e0")}
        />

        {error && <p style={styles.error}>⚠ {error}</p>}

        <div style={styles.row}>
          <button type="button" style={styles.btnCancel} onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" style={styles.btnSave} disabled={saving}>
            {saving ? "Saving..." : editNote ? "Update Note" : "Create Note"}
          </button>
        </div>
      </form>
    </div>
  );
}
