import React, { useState, useEffect, useRef, useCallback } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getDiaryEntry, saveDiaryEntry } from "../firebase/firestore";
import VoiceRecorder from "./VoiceRecorder";
import TodoList from "./TodoList";
import "./DiaryPanel.css";

export default function DiaryPanel({ selectedDate, onEntryChange }) {
    const { currentUser } = useAuth();
    const [activeTab, setActiveTab] = useState("diary");
    const [diaryText, setDiaryText] = useState("");
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const saveTimer = useRef(null);
    const lastSavedText = useRef("");

    // Format date nicely for display
    function formatDate(dateKey) {
        if (!dateKey) return "";
        const [year, month, day] = dateKey.split("-").map(Number);
        const d = new Date(year, month - 1, day);
        return d.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    }

    // Load entry when date changes
    useEffect(() => {
        if (!selectedDate || !currentUser) return;
        setDiaryText("");
        setSaved(false);
        lastSavedText.current = "";

        getDiaryEntry(currentUser.uid, selectedDate).then((entry) => {
            if (entry && entry.diary) {
                setDiaryText(entry.diary);
                lastSavedText.current = entry.diary;
            }
        });
    }, [selectedDate, currentUser]);

    // Auto-save with debounce
    const triggerSave = useCallback(
        (text) => {
            if (!selectedDate || !currentUser) return;
            if (saveTimer.current) clearTimeout(saveTimer.current);
            saveTimer.current = setTimeout(async () => {
                if (text === lastSavedText.current) return;
                setSaving(true);
                await saveDiaryEntry(currentUser.uid, selectedDate, text);
                lastSavedText.current = text;
                setSaving(false);
                setSaved(true);
                onEntryChange();
                setTimeout(() => setSaved(false), 2000);
            }, 1200);
        },
        [selectedDate, currentUser, onEntryChange]
    );

    function handleDiaryChange(e) {
        const text = e.target.value;
        setDiaryText(text);
        triggerSave(text);
    }

    // Append transcribed voice text
    function handleVoiceTranscript(transcript) {
        setDiaryText((prev) => {
            const newText = prev ? prev + " " + transcript : transcript;
            triggerSave(newText);
            return newText;
        });
    }

    if (!selectedDate) {
        return (
            <div className="diary-panel diary-panel-empty">
                <div className="diary-empty-state">
                    <span className="diary-empty-icon">📅</span>
                    <h3>Select a date</h3>
                    <p>Click any date on the calendar to open your diary for that day.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="diary-panel">
            <div className="diary-panel-header">
                <div className="diary-date-label">{formatDate(selectedDate)}</div>
                <div className="diary-save-status">
                    {saving && <span className="status-saving">Saving…</span>}
                    {saved && <span className="status-saved">✓ Saved</span>}
                </div>
            </div>

            <div className="diary-tabs">
                <button
                    className={`diary-tab ${activeTab === "diary" ? "active" : ""}`}
                    onClick={() => setActiveTab("diary")}
                    id="tab-diary"
                >
                    📝 Diary
                </button>
                <button
                    className={`diary-tab ${activeTab === "todo" ? "active" : ""}`}
                    onClick={() => setActiveTab("todo")}
                    id="tab-todo"
                >
                    ✅ To-Do
                </button>
            </div>

            {activeTab === "diary" && (
                <div className="diary-write-area">
                    <div className="diary-toolbar">
                        <VoiceRecorder onTranscript={handleVoiceTranscript} />
                    </div>
                    <textarea
                        className="diary-textarea"
                        value={diaryText}
                        onChange={handleDiaryChange}
                        placeholder={`Dear Diary,\n\nWrite about your day…`}
                        spellCheck
                        aria-label="Diary entry"
                    />
                </div>
            )}

            {activeTab === "todo" && (
                <TodoList
                    selectedDate={selectedDate}
                    onEntryChange={onEntryChange}
                />
            )}
        </div>
    );
}
