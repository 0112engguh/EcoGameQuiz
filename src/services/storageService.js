import {
  DEFAULT_PLAYER_NAME,
  MAX_NAME_LENGTH,
  sortAndTrimLeaderboard
} from "../utils/gameLogic.js";

export const STORAGE_KEYS = {
  LEADERBOARD: "ecoranger_leaderboard",
  SOUND_ENABLED: "ecoranger_sound_enabled",
  PLAYER_NAME: "ecoranger_player_name"
};

function getStorage() {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function loadLeaderboard() {
  const storage = getStorage();
  if (!storage) {
    return { entries: [], corrupted: false, storageAvailable: false };
  }

  try {
    const raw = storage.getItem(STORAGE_KEYS.LEADERBOARD);
    if (!raw) {
      return { entries: [], corrupted: false, storageAvailable: true };
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      storage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify([]));
      return { entries: [], corrupted: true, storageAvailable: true };
    }
    const entries = sortAndTrimLeaderboard(parsed, 5);
    return { entries, corrupted: false, storageAvailable: true };
  } catch {
    try {
      storage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify([]));
    } catch {
      // Ignore write failures when recovering corrupted data.
    }
    return { entries: [], corrupted: true, storageAvailable: true };
  }
}

export function saveLeaderboardEntry(entry) {
  const storage = getStorage();
  if (!storage) {
    return { entries: [entry], saved: false };
  }

  try {
    const { entries: existing } = loadLeaderboard();
    const updated = sortAndTrimLeaderboard([...existing, entry], 5);
    storage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify(updated));
    return { entries: updated, saved: true };
  } catch {
    return { entries: sortAndTrimLeaderboard([entry], 5), saved: false };
  }
}

export function clearLeaderboard() {
  const storage = getStorage();
  if (!storage) {
    return false;
  }
  try {
    storage.removeItem(STORAGE_KEYS.LEADERBOARD);
    return true;
  } catch {
    return false;
  }
}

export function loadSoundEnabled() {
  const storage = getStorage();
  if (!storage) {
    return true;
  }
  try {
    const raw = storage.getItem(STORAGE_KEYS.SOUND_ENABLED);
    if (raw === null) {
      return true;
    }
    return raw === "true";
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled) {
  const storage = getStorage();
  if (!storage) {
    return false;
  }
  try {
    storage.setItem(STORAGE_KEYS.SOUND_ENABLED, String(Boolean(enabled)));
    return true;
  } catch {
    return false;
  }
}

export function loadSavedPlayerName() {
  const storage = getStorage();
  if (!storage) {
    return DEFAULT_PLAYER_NAME;
  }
  try {
    const raw = storage.getItem(STORAGE_KEYS.PLAYER_NAME);
    if (typeof raw !== "string" || raw.trim().length === 0) {
      return DEFAULT_PLAYER_NAME;
    }
    return raw.trim().slice(0, MAX_NAME_LENGTH);
  } catch {
    return DEFAULT_PLAYER_NAME;
  }
}

export function savePlayerName(name) {
  const storage = getStorage();
  if (!storage) {
    return false;
  }
  try {
    storage.setItem(STORAGE_KEYS.PLAYER_NAME, String(name).slice(0, MAX_NAME_LENGTH));
    return true;
  } catch {
    return false;
  }
}
