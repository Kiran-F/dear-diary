import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "../contexts/ThemeContext";
import "./ColorPicker.css";

export default function ColorPicker() {
  const { accent, setAccent, ACCENT_COLORS } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const current = ACCENT_COLORS.find((c) => c.name === accent);

  return (
    <div className="cp-wrapper" ref={ref}>
      {/* Dropdown swatches — slide out to the left */}
      <div className={`cp-drawer ${open ? "cp-drawer-open" : ""}`}>
        {ACCENT_COLORS.map((c) => (
          <button
            key={c.name}
            className={`cp-swatch ${accent === c.name ? "cp-swatch-active" : ""}`}
            style={{ background: c.color }}
            onClick={() => { setAccent(c.name); setOpen(false); }}
            aria-label={c.name}
            title={c.name.charAt(0).toUpperCase() + c.name.slice(1)}
          />
        ))}
      </div>

      {/* Toggle button */}
      <button
        className="cp-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label="Choose accent color"
        title="Accent color"
        style={{ background: current?.color }}
      >
        <span className={`cp-toggle-icon ${open ? "cp-toggle-icon-open" : ""}`}>🎨</span>
      </button>
    </div>
  );
}
