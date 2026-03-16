import React, { useState, useEffect, useCallback } from "react";
import { getAllEntryDates } from "../utils/localStorageDB";
import { useTheme } from "../contexts/ThemeContext";
import Calendar from "../components/Calendar";
import DiaryPanel from "../components/DiaryPanel";
import ColorPicker from "../components/ColorPicker";
import "./Dashboard.css";

export default function Dashboard() {
  const { theme, toggleTheme } = useTheme();
  const [selectedDate, setSelectedDate] = useState(null);
  const [entryDates, setEntryDates] = useState({});

  const loadEntryDates = useCallback(async () => {
    const dates = await getAllEntryDates();
    setEntryDates(dates);
  }, []);

  useEffect(() => {
    loadEntryDates();
  }, [loadEntryDates]);

  // Select today by default
  useEffect(() => {
    const today = new Date();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    setSelectedDate(`${today.getFullYear()}-${mm}-${dd}`);
  }, []);

  return (
    <div className="dashboard">
      {/* Top Navigation */}
      <header className="dash-header">
        <div className="dash-brand">
          <span className="dash-brand-icon">📖</span>
          <span className="dash-brand-name">Dear Diary</span>
        </div>

        <div className="dash-header-right">
          <ColorPicker />
          <button
            className="dash-theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            id="dash-theme-toggle-btn"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dash-main">
        {/* Left: Calendar */}
        <aside className="dash-sidebar">
          <Calendar
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            entryDates={entryDates}
          />
          <div className="dash-legend">
            <div className="legend-item">
              <span className="legend-dot diary-legend" />
              <span>Has diary</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot todo-legend" />
              <span>Has to-dos</span>
            </div>
          </div>
        </aside>

        {/* Right: Diary + Todo Panel */}
        <section className="dash-panel">
          <DiaryPanel
            selectedDate={selectedDate}
            onEntryChange={loadEntryDates}
          />
        </section>
      </main>
    </div>
  );
}
