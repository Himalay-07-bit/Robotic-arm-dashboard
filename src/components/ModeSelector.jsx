import React from "react";

export default function ModeSelector({ mode, onChange }) {
  const buttons = [
    { key: "manual", label: "🛠 Manual" },
    { key: "dashboard", label: "📊 Dashboard" },
    { key: "glove", label: "🧤 Glove" },
  ];

  return (
    <div id="modeSelector">
      {buttons.map((b) => (
        <button
          key={b.key}
          className={`mode-btn ${mode === b.key ? "active" : ""}`}
          onClick={() => onChange(b.key)}
          data-mode={b.key}
        >
          {b.label}
        </button>
      ))}
    </div>
  );
}