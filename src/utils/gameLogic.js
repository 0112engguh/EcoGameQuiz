export const TOTAL_MISSIONS = 12;
export const MISSION_DURATION_SECONDS = 20;
export const POINTS_PER_CORRECT = 100;
export const INITIAL_HINTS = 2;
export const MAX_NAME_LENGTH = 20;
export const DEFAULT_PLAYER_NAME = "Ranger";

export function normalizePlayerName(rawName) {
  if (typeof rawName !== "string") {
    return DEFAULT_PLAYER_NAME;
  }
  const trimmed = rawName.trim().slice(0, MAX_NAME_LENGTH);
  return trimmed.length > 0 ? trimmed : DEFAULT_PLAYER_NAME;
}

export function calculateNextScore(currentScore, isCorrect) {
  return isCorrect ? currentScore + POINTS_PER_CORRECT : currentScore;
}

/**
 * Picks two wrong option indices at random without mutating the mission data.
 */
export function pickEliminatedOptions(optionsCount, correctIndex, rng = Math.random) {
  const wrongIndices = [];
  for (let i = 0; i < optionsCount; i += 1) {
    if (i !== correctIndex) {
      wrongIndices.push(i);
    }
  }
  for (let i = wrongIndices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
  }
  return wrongIndices.slice(0, 2);
}

/**
 * Gapless rank predicates per PRD 5.5 revised ranges (0-400, 401-800, 801-1200).
 */
export function getRankPredicate(score) {
  if (score <= 400) {
    return {
      id: "pemula",
      title: "Ranger Pemula",
      summary: "Langkah awal menjaga alam Indonesia. Terus pelajari protokol konservasi di setiap wilayah."
    };
  }
  if (score <= 800) {
    return {
      id: "penjaga",
      title: "Penjaga Hutan",
      summary: "Pemahaman konservasimu sudah kuat. Sedikit lagi menuju penguasaan penuh ekosistem Nusantara."
    };
  }
  return {
    id: "master",
    title: "Master Ekosistem",
    summary: "Keputusan lapangan yang tangguh dan bertanggung jawab untuk satwa serta habitat Indonesia."
  };
}

/**
 * Sort descending by score; earlier achievement date wins ties. Keep top 5.
 */
export function sortAndTrimLeaderboard(entries, maxEntries = 5) {
  if (!Array.isArray(entries)) {
    return [];
  }
  const sanitized = entries.filter(
    (item) =>
      item &&
      typeof item === "object" &&
      typeof item.name === "string" &&
      typeof item.score === "number" &&
      Number.isFinite(item.score) &&
      typeof item.date === "string"
  );

  return [...sanitized]
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      const timeA = Date.parse(a.date);
      const timeB = Date.parse(b.date);
      if (Number.isNaN(timeA) || Number.isNaN(timeB)) {
        return 0;
      }
      return timeA - timeB;
    })
    .slice(0, maxEntries);
}
