import assert from "node:assert/strict";
import test from "node:test";
import { MISSIONS } from "../src/data/missions.js";
import {
  calculateNextScore,
  getRankPredicate,
  normalizePlayerName,
  pickEliminatedOptions,
  sortAndTrimLeaderboard
} from "../src/utils/gameLogic.js";
import { validateMissionsBank } from "../src/utils/validators.js";

test("missions bank has 12 valid missions without em dashes", () => {
  const result = validateMissionsBank(MISSIONS);
  assert.equal(result.valid, true, result.errors.join("; "));
  for (const mission of MISSIONS) {
    assert.equal(mission.question.includes("—"), false);
    assert.equal(mission.explanation.includes("—"), false);
    for (const option of mission.options) {
      assert.equal(option.includes("—"), false);
    }
  }
});

test("normalizePlayerName trims, defaults to Ranger, and enforces 20 chars", () => {
  assert.equal(normalizePlayerName(""), "Ranger");
  assert.equal(normalizePlayerName("   "), "Ranger");
  assert.equal(normalizePlayerName("  Sari  "), "Sari");
  assert.equal(normalizePlayerName("1234567890123456789012345"), "12345678901234567890");
});

test("calculateNextScore awards 100 only for correct answers", () => {
  assert.equal(calculateNextScore(0, true), 100);
  assert.equal(calculateNextScore(300, false), 300);
});

test("pickEliminatedOptions picks exactly two distinct wrong indices", () => {
  for (let correct = 0; correct < 4; correct += 1) {
    const picked = pickEliminatedOptions(4, correct);
    assert.equal(picked.length, 2);
    assert.notEqual(picked[0], picked[1]);
    assert.equal(picked.includes(correct), false);
  }
});

test("getRankPredicate covers 0 to 1200 without gaps", () => {
  assert.equal(getRankPredicate(0).title, "Ranger Pemula");
  assert.equal(getRankPredicate(400).title, "Ranger Pemula");
  assert.equal(getRankPredicate(401).title, "Penjaga Hutan");
  assert.equal(getRankPredicate(800).title, "Penjaga Hutan");
  assert.equal(getRankPredicate(801).title, "Master Ekosistem");
  assert.equal(getRankPredicate(1200).title, "Master Ekosistem");
});

test("sortAndTrimLeaderboard sorts descending, breaks ties by earlier date, and caps at 5", () => {
  const entries = [
    { name: "A", score: 500, date: "2026-12-10T10:00:00.000Z" },
    { name: "B", score: 900, date: "2026-12-12T10:00:00.000Z" },
    { name: "C", score: 900, date: "2026-12-11T10:00:00.000Z" },
    { name: "D", score: 400, date: "2026-12-09T10:00:00.000Z" },
    { name: "E", score: 700, date: "2026-12-08T10:00:00.000Z" },
    { name: "F", score: 600, date: "2026-12-07T10:00:00.000Z" }
  ];
  const sorted = sortAndTrimLeaderboard(entries, 5);
  assert.equal(sorted.length, 5);
  assert.deepEqual(
    sorted.map((x) => x.name),
    ["C", "B", "E", "F", "A"]
  );
});
