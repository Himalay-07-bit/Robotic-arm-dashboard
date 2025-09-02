import React from "react";

export default function Header({ onConnect }) {
  return (
    <header className="header">
      <button id="connectBtn" onClick={onConnect}>🔌 Connect</button>
      <h1>🤖 Robotic Arm Dashboard</h1>
    </header>
  );
}