export function validateMission(mission) {
  const errors = [];

  if (!mission || typeof mission !== "object") {
    return ["Mission must be an object"];
  }
  if (typeof mission.id !== "number" || !Number.isInteger(mission.id) || mission.id <= 0) {
    errors.push("Mission must have a positive integer id");
  }
  if (typeof mission.region !== "string" || mission.region.trim().length === 0) {
    errors.push(`Mission ${mission.id}: region is required`);
  }
  if (typeof mission.topic !== "string" || mission.topic.trim().length === 0) {
    errors.push(`Mission ${mission.id}: topic is required`);
  }
  if (typeof mission.question !== "string" || mission.question.trim().length === 0) {
    errors.push(`Mission ${mission.id}: question is required`);
  }
  if (!Array.isArray(mission.options) || mission.options.length !== 4) {
    errors.push(`Mission ${mission.id}: must have exactly 4 options`);
  } else if (mission.options.some((opt) => typeof opt !== "string" || opt.trim().length === 0)) {
    errors.push(`Mission ${mission.id}: all 4 options must be non-empty strings`);
  }
  if (
    typeof mission.correctIndex !== "number" ||
    !Number.isInteger(mission.correctIndex) ||
    mission.correctIndex < 0 ||
    mission.correctIndex > 3
  ) {
    errors.push(`Mission ${mission.id}: correctIndex must be 0, 1, 2, or 3`);
  }
  if (typeof mission.explanation !== "string" || mission.explanation.trim().length === 0) {
    errors.push(`Mission ${mission.id}: explanation is required`);
  }

  return errors;
}

export function validateMissionsBank(missions) {
  if (!Array.isArray(missions)) {
    return { valid: false, errors: ["Missions bank must be an array"] };
  }

  const errors = [];
  const seenIds = new Set();

  if (missions.length !== 12) {
    errors.push(`Expected 12 missions, received ${missions.length}`);
  }

  for (const mission of missions) {
    errors.push(...validateMission(mission));
    if (seenIds.has(mission.id)) {
      errors.push(`Duplicate mission id: ${mission.id}`);
    }
    seenIds.add(mission.id);
  }

  return { valid: errors.length === 0, errors };
}
