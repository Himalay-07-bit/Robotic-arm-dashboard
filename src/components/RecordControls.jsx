import React from "react";

export default function RecordControls({
  isRecording,
  onStart,
  onStop,
  onPlay,
  onStopPlay,
  isPlaying,
  framesCount,
}) {
  return (
    <div id="recordControls">
      <button id="startRec" onClick={onStart} disabled={isRecording}>
        ⏺ Start Recording
      </button>
      <button id="stopRec" onClick={onStop} disabled={!isRecording}>
        ⏹ Stop Recording
      </button>
      <button id="playRec" onClick={onPlay} disabled={isRecording || isPlaying || framesCount === 0}>
        🔁 Play / Repeat
      </button>
      <button id="stopPlay" onClick={onStopPlay} disabled={!isPlaying}>
        ⏹ Stop Playback
      </button>
      <span className="frames-counter">Frames: {framesCount}</span>
    </div>
  );
}