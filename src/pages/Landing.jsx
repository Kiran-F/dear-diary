import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import "./Landing.css";

export default function Landing() {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="landing">
            {/* Navbar */}
            <nav className="landing-nav">
                <div className="landing-brand">
                    <span className="landing-brand-icon">📖</span>
                    <span className="landing-brand-name">Dear Diary</span>
                </div>
                <div className="landing-nav-actions">
                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        id="theme-toggle-btn"
                    >
                        {theme === "dark" ? "☀️" : "🌙"}
                    </button>
                    <Link to="/login" className="nav-link-login" id="nav-login-btn">
                        Sign In
                    </Link>
                    <Link to="/signup" className="nav-link-signup" id="nav-signup-btn">
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <section className="landing-hero">
                <div className="hero-glow hero-glow-1" />
                <div className="hero-glow hero-glow-2" />

                <div className="hero-content">
                    <span className="hero-badge">✨ Your personal sanctuary</span>
                    <h1 className="hero-title">
                        Write. Reflect.<br />
                        <span className="hero-title-accent">Grow.</span>
                    </h1>
                    <p className="hero-subtitle">
                        Dear Diary is your private, beautiful space to journal your days,
                        record your thoughts with your voice, and stay on top of your goals —
                        all in one place.
                    </p>
                    <div className="hero-cta">
                        <Link to="/signup" className="cta-primary" id="hero-signup-btn">
                            Start Writing Free
                        </Link>
                        <Link to="/login" className="cta-secondary" id="hero-login-btn">
                            Sign In
                        </Link>
                    </div>
                </div>

                {/* Feature cards */}
                <div className="feature-grid">
                    <div className="feature-card">
                        <span className="feature-icon">📅</span>
                        <h3>Daily Calendar</h3>
                        <p>Navigate months, click any date, and instantly see your entries highlighted.</p>
                    </div>
                    <div className="feature-card">
                        <span className="feature-icon">🎙️</span>
                        <h3>Voice Diary</h3>
                        <p>Speak your thoughts — they're automatically transcribed into your diary.</p>
                    </div>
                    <div className="feature-card">
                        <span className="feature-icon">✅</span>
                        <h3>Daily To-Dos</h3>
                        <p>Add tasks for each day and track your progress with a beautiful progress bar.</p>
                    </div>
                    <div className="feature-card">
                        <span className="feature-icon">🔐</span>
                        <h3>Private & Secure</h3>
                        <p>Your diary lives in your personal account — no one else can read it.</p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <p>© {new Date().getFullYear()} Dear Diary. Made with 💚</p>
            </footer>
        </div>
    );
}
