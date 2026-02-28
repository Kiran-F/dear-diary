import React, { useState } from "react";
import "./Calendar.css";

const MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Calendar({ selectedDate, onSelectDate, entryDates }) {
    const today = new Date();
    const [viewYear, setViewYear] = useState(today.getFullYear());
    const [viewMonth, setViewMonth] = useState(today.getMonth());

    function prevMonth() {
        if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
        else setViewMonth(m => m - 1);
    }

    function nextMonth() {
        if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
        else setViewMonth(m => m + 1);
    }

    function getDaysInMonth(year, month) {
        return new Date(year, month + 1, 0).getDate();
    }

    function getFirstDayOfMonth(year, month) {
        return new Date(year, month, 1).getDay();
    }

    const daysInMonth = getDaysInMonth(viewYear, viewMonth);
    const firstDay = getFirstDayOfMonth(viewYear, viewMonth);

    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);

    function dateKey(day) {
        const mm = String(viewMonth + 1).padStart(2, "0");
        const dd = String(day).padStart(2, "0");
        return `${viewYear}-${mm}-${dd}`;
    }

    function isToday(day) {
        return (
            day === today.getDate() &&
            viewMonth === today.getMonth() &&
            viewYear === today.getFullYear()
        );
    }

    return (
        <div className="calendar">
            <div className="cal-header">
                <button className="cal-nav" onClick={prevMonth} aria-label="Previous month">‹</button>
                <span className="cal-month-label">
                    {MONTH_NAMES[viewMonth]} {viewYear}
                </span>
                <button className="cal-nav" onClick={nextMonth} aria-label="Next month">›</button>
            </div>

            <div className="cal-grid">
                {DAY_NAMES.map(d => (
                    <div key={d} className="cal-day-name">{d}</div>
                ))}
                {cells.map((day, idx) => {
                    if (!day) return <div key={`e-${idx}`} className="cal-cell cal-empty" />;
                    const key = dateKey(day);
                    const entry = entryDates[key] || {};
                    const isSelected = selectedDate === key;
                    const todayClass = isToday(day) ? "cal-today" : "";
                    const hasDiary = entry.hasDiary;
                    const hasTodos = entry.hasTodos;

                    return (
                        <button
                            key={key}
                            className={`cal-cell cal-day ${isSelected ? "cal-selected" : ""} ${todayClass} ${hasDiary ? "cal-has-diary" : ""}`}
                            onClick={() => onSelectDate(key)}
                            aria-label={`${MONTH_NAMES[viewMonth]} ${day}, ${viewYear}`}
                        >
                            <span className="cal-day-num">{day}</span>
                            <div className="cal-dots">
                                {hasDiary && <span className="cal-dot cal-dot-diary" title="Has diary entry" />}
                                {hasTodos && <span className="cal-dot cal-dot-todo" title="Has todos" />}
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
