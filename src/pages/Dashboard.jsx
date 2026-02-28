import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { getAllEntryDates } from "../firebase/firestore";
import Calendar from "../components/Calendar";
import DiaryPanel from "../components/DiaryPanel";
import "./Dashboard.css";

export default function Dashboard() {
    const { currentUser, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [selectedDate, setSelectedDate] = useState(null);
    const [entryDates, setEntryDates] = useState({});
    const [menuOpen, setMenuOpen] = useState(false);

    const loadEntryDates = useCallback(async () => {
        if (!currentUser) return;
        const dates = await getAllEntryDates(currentUser.uid);
        setEntryDates(dates);
    }, [currentUser]);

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

    async function handleLogout() {
        await logout();
        navigate("/");
    }

    const displayName = currentUser?.displayName || currentUser?.email?.split("@")[0] || "Diarist";
    const initial = displayName[0]?.toUpperCase();

    return (
        <div className="dashboard">
            {/* Top Navigation */}
            <header className="dash-header">
                <div className="dash-brand">
                    <span className="dash-brand-icon">📖</span>
                    <span className="dash-brand-name">Dear Diary</span>
                </div>

                <div className="dash-header-right">
                    {/* Theme Toggle */}
                    <button
                        className="dash-theme-toggle"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        id="dash-theme-toggle-btn"
                        title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                    >
                        {theme === "dark" ? "☀️" : "🌙"}
                    </button>

                    {/* User Menu */}
                    <div className="dash-user" onClick={() => setMenuOpen(!menuOpen)} id="user-menu-toggle">
                        <div className="dash-avatar">{initial}</div>
                        <span className="dash-username">{displayName}</span>
                        <span className="dash-chevron">{menuOpen ? "▲" : "▼"}</span>

                        {menuOpen && (
                            <div className="dash-menu">
                                <div className="dash-menu-email">{currentUser?.email}</div>
                                <button className="dash-logout" onClick={handleLogout} id="logout-btn">
                                    🚪 Sign Out
                                </button>
                            </div>
                        )}
                    </div>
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
