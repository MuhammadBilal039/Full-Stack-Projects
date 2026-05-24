import { useState, useEffect } from "react";
import "./index.css";
import Navbar from "./components/Navbar/Navbar";
import NoteForm from "./components/NoteForm/NoteForm";
import NoteList from "./components/NotesList/NotesList";
import Loader from "./components/Loader/Loader";
import Toast from "./components/Toast/Toast";

const API = "http://localhost:3000/api/v1/notes";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editNote, setEditNote] = useState(null); // note being edited
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState(null); // { msg, type }

  // ─── helpers ────────────────────────────────────────────────
  const notify = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ─── GET all notes ──────────────────────────────────────────

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setLoading(true);
        const res = await fetch(API);
        const data = await res.json();
        setNotes(data.allNotes || []);
      } catch {
        notify("Could not load notes", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  // ─── POST create note ────────────────────────────────────────
  const handleCreate = async ({ title, description }) => {
    try {
      const res = await fetch(`${API}/create-notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      const data = await res.json();
      if (data.status) {
        setNotes((prev) => [data.note, ...prev]);
        setShowForm(false);
        notify("Note created!");
      }
    } catch {
      notify("Failed to create note", "error");
    }
  };

  // ─── PUT update note ─────────────────────────────────────────
  const handleUpdate = async ({ title, description }) => {
    try {
      const res = await fetch(`${API}/updatedNote/${editNote._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      const data = await res.json();
      if (data.status) {
        setNotes((prev) =>
          prev.map((n) =>
            n._id === editNote._id ? { ...n, title, description } : n,
          ),
        );
        setEditNote(null);
        setShowForm(false);
        notify("Note updated!");
      }
    } catch {
      notify("Failed to update note", "error");
    }
  };

  // ─── DELETE note ─────────────────────────────────────────────
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API}/deletedNote/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.status) {
        setNotes((prev) => prev.filter((n) => n._id !== id));
        notify("Note deleted", "info");
      }
    } catch {
      notify("Failed to delete note", "error");
    }
  };

  // ─── open edit form ──────────────────────────────────────────
  const openEdit = (note) => {
    setEditNote(note);
    setShowForm(true);
  };

  // ─── open create form ────────────────────────────────────────
  const openCreate = () => {
    setEditNote(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditNote(null);
  };

  // ─── render ──────────────────────────────────────────────────
  return (
    <div>
      <Navbar count={notes.length} onAdd={openCreate} />

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 16px" }}>
        {/* Create / Edit Form */}
        {showForm && (
          <NoteForm
            editNote={editNote}
            onSubmit={editNote ? handleUpdate : handleCreate}
            onCancel={closeForm}
          />
        )}

        {/* Notes */}
        {loading ? (
          <Loader />
        ) : (
          <NoteList notes={notes} onEdit={openEdit} onDelete={handleDelete} />
        )}
      </div>

      {/* Toast notification */}
      {toast && <Toast message={toast.msg} type={toast.type} />}
    </div>
  );
}
