let audioCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") {
    return null;
  }
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    return null;
  }
  if (!audioCtx) {
    try {
      audioCtx = new AudioContextClass();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playToneSequence(notes, enabled) {
  if (!enabled) {
    return;
  }
  const ctx = getAudioContext();
  if (!ctx) {
    return;
  }

  try {
    const now = ctx.currentTime;
    notes.forEach(({ freq, duration, delay = 0, type = "sine", gain = 0.08 }) => {
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + delay);

      amp.gain.setValueAtTime(0.0001, now + delay);
      amp.gain.exponentialRampToValueAtTime(gain, now + delay + 0.015);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);

      osc.connect(amp);
      amp.connect(ctx.destination);

      osc.start(now + delay);
      osc.stop(now + delay + duration + 0.02);
    });
  } catch {
    // Audio playback should never interrupt gameplay.
  }
}

export const audioService = {
  playClick(enabled) {
    playToneSequence([{ freq: 520, duration: 0.055, type: "triangle", gain: 0.05 }], enabled);
  },
  playHint(enabled) {
    playToneSequence(
      [
        { freq: 440, duration: 0.08, delay: 0, type: "sine", gain: 0.06 },
        { freq: 660, duration: 0.1, delay: 0.07, type: "sine", gain: 0.06 }
      ],
      enabled
    );
  },
  playCorrect(enabled) {
    playToneSequence(
      [
        { freq: 523.25, duration: 0.1, delay: 0, type: "triangle", gain: 0.08 },
        { freq: 659.25, duration: 0.1, delay: 0.09, type: "triangle", gain: 0.08 },
        { freq: 783.99, duration: 0.18, delay: 0.18, type: "triangle", gain: 0.09 }
      ],
      enabled
    );
  },
  playWrong(enabled) {
    playToneSequence(
      [
        { freq: 310, duration: 0.14, delay: 0, type: "sawtooth", gain: 0.045 },
        { freq: 235, duration: 0.2, delay: 0.13, type: "sawtooth", gain: 0.045 }
      ],
      enabled
    );
  },
  playTimeout(enabled) {
    playToneSequence(
      [
        { freq: 392, duration: 0.12, delay: 0, type: "square", gain: 0.04 },
        { freq: 349.23, duration: 0.12, delay: 0.14, type: "square", gain: 0.04 },
        { freq: 293.66, duration: 0.22, delay: 0.28, type: "square", gain: 0.04 }
      ],
      enabled
    );
  },
  playComplete(enabled) {
    playToneSequence(
      [
        { freq: 523.25, duration: 0.1, delay: 0, type: "triangle", gain: 0.07 },
        { freq: 659.25, duration: 0.1, delay: 0.1, type: "triangle", gain: 0.07 },
        { freq: 783.99, duration: 0.1, delay: 0.2, type: "triangle", gain: 0.07 },
        { freq: 1046.5, duration: 0.26, delay: 0.3, type: "triangle", gain: 0.09 }
      ],
      enabled
    );
  }
};
