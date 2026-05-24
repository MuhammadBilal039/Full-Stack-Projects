import "./EmptyState.css";

export default function EmptyState({ onNewNote }) {
  return (
    <div className="empty">
      <div className="empty-visual">
        <div className="empty-ring empty-ring--1" />
        <div className="empty-ring empty-ring--2" />
        <div className="empty-ring empty-ring--3" />
        <span className="empty-emoji">📭</span>
      </div>
      <h3 className="empty-title">No notes yet</h3>
      <p className="empty-sub">Start capturing your ideas, tasks, and thoughts.</p>
      <button className="empty-btn" onClick={onNewNote}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        Create your first note
      </button>
    </div>
  );
}