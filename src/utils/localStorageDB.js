// ============================================================
// LOCAL STORAGE DATABASE — replaces Firestore for no-auth mode
// All diary entries and todos stored in the user's browser.
// Key format: dd-entry-{YYYY-MM-DD}
// ============================================================

const PREFIX = 'dd-entry-';

function getEntry(dateKey) {
  try {
    const data = localStorage.getItem(PREFIX + dateKey);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

function saveEntry(dateKey, updates) {
  const existing = getEntry(dateKey) || {};
  const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
  localStorage.setItem(PREFIX + dateKey, JSON.stringify(updated));
}

// ---- Diary ----

export function getDiaryEntry(dateKey) {
  return Promise.resolve(getEntry(dateKey));
}

export function saveDiaryEntry(dateKey, content) {
  saveEntry(dateKey, { diary: content });
  return Promise.resolve();
}

export function getAllEntryDates() {
  const dates = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(PREFIX)) {
      const dateKey = key.replace(PREFIX, '');
      try {
        const data = JSON.parse(localStorage.getItem(key));
        dates[dateKey] = {
          hasDiary: !!(data.diary && data.diary.trim()),
          hasTodos: !!(data.todos && data.todos.length > 0),
        };
      } catch {
        // skip corrupted entries
      }
    }
  }
  return Promise.resolve(dates);
}

// ---- Todos ----

export function getTodos(dateKey) {
  const entry = getEntry(dateKey);
  return Promise.resolve(entry?.todos || []);
}

export function saveTodos(dateKey, todos) {
  saveEntry(dateKey, { todos });
  return Promise.resolve();
}
