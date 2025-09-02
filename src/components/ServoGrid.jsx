import React from "react";

export default function ServoGrid({ names, angles, onAngleChange }) {
  return (
    <div id="servoGrid">
      {names.map((name, index) => (
        <div key={name} className="servo-card">
          <div className="servo-title"style={{ textAlign: 'center' }}>{name}</div>
          <div className="servo-angle" style={{ textAlign: 'center' }}  >Angle: {angles[index]}°</div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <input
              type="range"
              min={0}
              max={180}
              value={angles[index]}
              onChange={(e) => onAngleChange(index, parseInt(e.target.value))}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
