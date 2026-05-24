// ─── Toast.jsx ─────────────────────────────────────────────────────────────
// Small notification shown at bottom of screen.
// Props:
//   message – string to display
//   type    – "success" | "error" | "info"

const colors = {
  success: { bg: "#f0fff4", border: "#9ae6b4", text: "#276749" },
  error:   { bg: "#fff5f5", border: "#feb2b2", text: "#c53030" },
  info:    { bg: "#ebf8ff", border: "#90cdf4", text: "#2b6cb0" },
};

export default function Toast({ message, type = "success" }) {
  const c = colors[type] || colors.success;

  return (
    <>
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        background: c.bg,
        border: `1px solid ${c.border}`,
        color: c.text,
        padding: "10px 22px",
        borderRadius: 100,
        fontSize: 14,
        fontWeight: 600,
        boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
        animation: "slideUp 0.3s ease",
        whiteSpace: "nowrap",
        zIndex: 9999,
      }}>
        {message}
      </div>
    </>
  );
}