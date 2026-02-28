import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
    collection,
    getDocs,
} from "firebase/firestore";
import { db } from "./config";

// ---- Diary Entries ----

export async function getDiaryEntry(userId, dateKey) {
    const ref = doc(db, "users", userId, "entries", dateKey);
    const snap = await getDoc(ref);
    return snap.exists() ? snap.data() : null;
}

export async function saveDiaryEntry(userId, dateKey, content) {
    const ref = doc(db, "users", userId, "entries", dateKey);
    await setDoc(ref, { diary: content, updatedAt: new Date().toISOString() }, { merge: true });
}

export async function getAllEntryDates(userId) {
    const col = collection(db, "users", userId, "entries");
    const snap = await getDocs(col);
    const dates = {};
    snap.forEach((d) => {
        const data = d.data();
        dates[d.id] = {
            hasDiary: !!(data.diary && data.diary.trim()),
            hasTodos: !!(data.todos && data.todos.length > 0),
        };
    });
    return dates;
}

// ---- To-Do List ----

export async function getTodos(userId, dateKey) {
    const ref = doc(db, "users", userId, "entries", dateKey);
    const snap = await getDoc(ref);
    if (snap.exists() && snap.data().todos) {
        return snap.data().todos;
    }
    return [];
}

export async function saveTodos(userId, dateKey, todos) {
    const ref = doc(db, "users", userId, "entries", dateKey);
    await setDoc(ref, { todos, updatedAt: new Date().toISOString() }, { merge: true });
}
