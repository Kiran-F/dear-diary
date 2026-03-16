import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import ColorPicker from "../components/ColorPicker";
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
          <ColorPicker />
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            id="theme-toggle-btn"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <Link to="/dashboard" className="nav-link-signup" id="nav-open-btn">
            Open Diary
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="landing-hero">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />

        <div className="hero-content">
          <span className="hero-badge">✨ No sign-up required</span>
          <h1 className="hero-title">
            Write. Reflect.<br />
            <span className="hero-title-accent">Grow.</span>
          </h1>
          <p className="hero-subtitle">
            Dear Diary is your private, beautiful space to journal your days,
            record your thoughts with your voice, and stay on top of your goals —
            all in one place. No account needed.
          </p>
          <div className="hero-cta">
            <Link to="/dashboard" className="cta-primary" id="hero-open-btn">
              Start Writing Free
            </Link>
          </div>
        </div>

        {/* Feature cards */}
        <div className="feature-grid">
          <div className="feature-card">
            <span className="feature-icon">📅</span>
            <h3>Daily Calendar</h3>
            <p>Navigate months and click any date to open that day's diary entry.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🎙️</span>
            <h3>Voice Diary</h3>
            <p>Speak your thoughts — they're automatically transcribed into text.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">✅</span>
            <h3>Daily To-Dos</h3>
            <p>Add tasks for each day and track your progress with a progress bar.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🔒</span>
            <h3>Stays on Your Device</h3>
            <p>Everything is saved privately in your browser — no servers, no accounts.</p>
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
