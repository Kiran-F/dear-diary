import React, { useState, useRef, useEffect } from "react";
import "./VoiceRecorder.css";

export default function VoiceRecorder({ onTranscript }) {
    const [isRecording, setIsRecording] = useState(false);
    const [isSupported, setIsSupported] = useState(true);
    const [status, setStatus] = useState("");
    const recognitionRef = useRef(null);

    useEffect(() => {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setIsSupported(false);
        }
    }, []);

    function startRecording() {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return;

        const recognition = new SpeechRecognition();
        recognition.lang = "en-US";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.continuous = false;

        recognition.onstart = () => {
            setIsRecording(true);
            setStatus("Listening…");
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            onTranscript(transcript);
            setStatus("Added to diary ✓");
            setTimeout(() => setStatus(""), 2500);
        };

        recognition.onerror = (event) => {
            setStatus("Error: " + event.error);
            setTimeout(() => setStatus(""), 2500);
        };

        recognition.onend = () => {
            setIsRecording(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
    }

    function stopRecording() {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }
        setIsRecording(false);
    }

    if (!isSupported) {
        return (
            <div className="voice-unsupported" title="Voice input not supported in this browser">
                🎙️ Voice unavailable (use Chrome/Edge)
            </div>
        );
    }

    return (
        <div className="voice-recorder">
            <button
                className={`voice-btn ${isRecording ? "voice-btn-active" : ""}`}
                onClick={isRecording ? stopRecording : startRecording}
                aria-label={isRecording ? "Stop recording" : "Start voice recording"}
                id="voice-record-btn"
                title={isRecording ? "Stop recording" : "Click to dictate your diary entry"}
            >
                {isRecording ? (
                    <>
                        <span className="voice-ripple" />
                        <span className="voice-icon">⏹</span>
                        <span className="voice-label">Stop</span>
                    </>
                ) : (
                    <>
                        <span className="voice-icon">🎙️</span>
                        <span className="voice-label">Voice</span>
                    </>
                )}
            </button>
            {status && <span className="voice-status">{status}</span>}
        </div>
    );
}
