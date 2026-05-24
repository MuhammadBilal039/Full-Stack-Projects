import "./Header.css";

export default function Header({ noteCount, onNewNote }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">📝</span>
          <span className="logo-text">Noted.</span>
        </div>
        <div className="note-badge">
          <span className="badge-dot" />
          {noteCount} {noteCount === 1 ? "note" : "notes"}
        </div>
      </div>

      <button className="btn-new" onClick={onNewNote}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        New Note
      </button>
    </header>
  );
}