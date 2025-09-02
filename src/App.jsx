import React, { useCallback, useEffect, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import ModeSelector from "./components/ModeSelector.jsx";
import ServoGrid from "./components/ServoGrid.jsx";
import RecordControls from "./components/RecordControls.jsx";

const SERVO_NAMES = ["Base", "Shoulder", "Elbow", "Wrist", "Gripper", "Rotation"];
const DEFAULT_ANGLES = new Array(SERVO_NAMES.length).fill(90);

export default function App() {
  // Serial refs (not in state to avoid re-renders)
  const portRef = useRef(null);
  const writerRef = useRef(null);
  const readerRef = useRef(null);

  // Playback control refs
  const isPlayingRef = useRef(false);
  const playIndexRef = useRef(0);
  const stopPlayResolverRef = useRef(null);

  // UI state
  const [mode, setMode] = useState("");
  const [servoAngles, setServoAngles] = useState([...DEFAULT_ANGLES]);
  const [isRecording, setIsRecording] = useState(false);
  const [frames, setFrames] = useState([]); // array of angle arrays
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackDelayMs, setPlaybackDelayMs] = useState(200); // speed between frames

  // --- Serial connect ---
  const connect = useCallback(async () => {
    try {
      if (!("serial" in navigator)) {
        alert("Web Serial API not supported in this browser.");
        return;
      }
      const port = await navigator.serial.requestPort();
      await port.open({ baudRate: 9600 });
      portRef.current = port;
      writerRef.current = port.writable.getWriter();
      readerRef.current = port.readable.getReader();
      alert("✅ Connected to Arduino!");
    } catch (err) {
      console.error("Connection failed", err);
      alert("❌ Connection failed: " + err.message);
    }
  }, []);

  // --- Send single servo command ---
  const sendServoCommand = useCallback(async (index, angle) => {
    const writer = writerRef.current;
    if (!writer) return;
    const cmd = `${index}:${angle}\n`;
    try {
      await writer.write(new TextEncoder().encode(cmd));
    } catch (e) {
      console.error("Write error:", e);
    }
  }, []);

  // --- Send a full frame (all servos) ---
  const sendFrame = useCallback(async (angles) => {
    // Send each servo command with a tiny gap so Arduino can parse lines reliably
    for (let i = 0; i < angles.length; i++) {
      await sendServoCommand(i, angles[i]);
      // small delay between servos
      await new Promise((r) => setTimeout(r, 5));
    }
  }, [sendServoCommand]);

  // --- Slider change handler ---
  const onAngleChange = useCallback(
    async (index, value) => {
      setServoAngles((prev) => {
        const next = [...prev];
        next[index] = value;
        return next;
      });

      // Send immediately
      await sendServoCommand(index, value);

      // If recording, capture a full frame after the change
      setFrames((prev) => {
        if (!isRecording) return prev;
        const snapshot = (arr, i, v) => {
          const copy = [...arr];
          copy[i] = v;
          return copy;
        };
        const latest = snapshot(servoAngles, index, value);
        return [...prev, latest];
      });
    },
    [isRecording, sendServoCommand, servoAngles]
  );


  // --- Recording control ---
  const startRecording = useCallback(() => {
    setFrames([]);
    setIsRecording(true);
    alert("⏺ Recording started...");
  }, []);

  const stopRecording = useCallback(() => {
    setIsRecording(false);
    alert("⏹ Recording stopped. Frames: " + frames.length);
  }, [frames.length]);

  // --- Playback loop ---
  const play = useCallback(async () => {
    if (!frames.length) {
      alert("⚠ No recording found!");
      return;
    }
    if (isPlayingRef.current) return; // already playing

    setIsPlaying(true);
    isPlayingRef.current = true;
    playIndexRef.current = 0;

    const loop = async () => {
      while (isPlayingRef.current) {
        const i = playIndexRef.current % frames.length;
        const frame = frames[i];
        await sendFrame(frame);
        playIndexRef.current = i + 1;

        // wait between frames, or break early if stopped
        const shouldContinue = await new Promise((resolve) => {
          const timer = setTimeout(() => resolve(true), playbackDelayMs);
          stopPlayResolverRef.current = () => {
            clearTimeout(timer);
            resolve(false);
          };
        });
        if (!shouldContinue) break;
      }
      setIsPlaying(false);
    };

    loop();
  }, [frames, playbackDelayMs, sendFrame]);

  const stop = useCallback(() => {
    if (!isPlayingRef.current) return;
    isPlayingRef.current = false;
    if (stopPlayResolverRef.current) stopPlayResolverRef.current();
    setIsPlaying(false);
    alert("⏹ Playback stopped");
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      try {
        if (readerRef.current) readerRef.current.releaseLock();
        if (writerRef.current) writerRef.current.releaseLock();
        if (portRef.current) portRef.current.close();
      } catch {}
    };
  }, []);

  return (
    <div className="app-root">
      <Header onConnect={connect} />
      <ModeSelector mode={mode} onChange={setMode} />
      <ServoGrid
        names={SERVO_NAMES}
        angles={servoAngles}
        onAngleChange={onAngleChange}
      />

      <div className="recording-label">Recording Controls</div>
      <RecordControls
        isRecording={isRecording}
        onStart={startRecording}
        onStop={stopRecording}
        onPlay={play}
        onStopPlay={stop}
        isPlaying={isPlaying}
        playbackDelayMs={playbackDelayMs}
        setPlaybackDelayMs={setPlaybackDelayMs}
        framesCount={frames.length}
      />
    </div>
  );
}
