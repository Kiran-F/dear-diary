# Dear Diary — Public Feedback Version

> **Branch:** `no-auth-feedback` — No login required. All data stays in your browser.

## ✨ What This Is

A personal journaling web app built with **React + Vite**. This branch is a simplified, open-access version for public feedback — no account or Firebase setup needed.

## 🚀 Quick Start (Local)

```bash
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

---

## 🧠 How Data is Stored

**No Firebase. No servers. No accounts.**

All diary entries and to-dos are saved directly in your browser's **localStorage** under the key prefix `dd-entry-{YYYY-MM-DD}`. Data is private to each visitor's browser and stays there until they clear their browser storage.

---

## 🎯 Features

- 📅 **Calendar** — Browse months, click any date to open that day's diary. Dates with entries show colored dots.
- ✍️ **Daily Diary** — Write freely with auto-save (saves 1.2s after you stop typing).
- 🎙️ **Voice Diary** — Click the mic button and speak — your words are transcribed into text via the Web Speech API.
- ✅ **Daily To-Dos** — Add, complete, and delete tasks per day. Progress bar included.
- 🌙 **Dark / Light Mode** — Toggle in the navbar. Preference saved to localStorage.
- 🎨 **Accent Color Picker** — Click the 🎨 button in the navbar to choose from 6 accent colors (Teal, Purple, Orange, Blue, Pink, Green). Each color also tints the light mode background. Preference saved to localStorage.

---

## 📁 Project Structure

```
src/
  utils/localStorageDB.js    ← All read/write to localStorage (replaces Firestore)
  contexts/ThemeContext.jsx  ← Dark/light + accent color state
  components/
    Calendar.jsx             ← Monthly calendar view
    DiaryPanel.jsx           ← Diary textarea + tab switcher
    VoiceRecorder.jsx        ← Web Speech API integration
    TodoList.jsx             ← Per-day to-do list
    ColorPicker.jsx          ← Dropdown accent color selector
  pages/
    Landing.jsx              ← Home page (no login/signup)
    Dashboard.jsx            ← Main app (calendar + diary)
  App.jsx                    ← Routes: / and /dashboard
```

---

## ☁️ Deploy to Vercel

```bash
git push origin no-auth-feedback
```
Vercel auto-detects the branch and deploys it. No environment variables required.
