"use strict";

const Sound = (() => {
  let context = null;
  let enabled = true;

  function ensureContext() {
    try {
      if (!context) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        context = new AudioContextClass();
      }

      if (context.state === "suspended") {
        context.resume().catch(() => {});
      }

      return context;
    } catch (error) {
      return null;
    }
  }

  function setEnabled(value) {
    enabled = Boolean(value);
  }

  function isEnabled() {
    return enabled;
  }

  function unlock() {
    if (enabled) ensureContext();
  }

  function noiseBurst(ctx, options) {
    const duration = options.duration;
    const sampleRate = ctx.sampleRate;
    const frameCount = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = ctx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);

    for (let index = 0; index < frameCount; index += 1) {
      data[index] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = options.type || "bandpass";
    filter.frequency.value = options.frequency;

    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(options.gain, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
    source.stop(now + duration);
  }

  function tone(ctx, options) {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    oscillator.type = options.type || "sine";
    oscillator.frequency.setValueAtTime(options.frequency, now);

    if (options.slideTo) {
      oscillator.frequency.exponentialRampToValueAtTime(options.slideTo, now + options.duration);
    }

    gain.gain.setValueAtTime(options.gain, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);

    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(now);
    oscillator.stop(now + options.duration);
  }

  function play(name) {
    if (!enabled) return;

    const ctx = ensureContext();
    if (!ctx) return;

    try {
      if (name === "open") {
        noiseBurst(ctx, { duration: 0.18, gain: 0.035, frequency: 1800 });
      } else if (name === "correct") {
        tone(ctx, { frequency: 880, duration: 0.12, gain: 0.05, type: "triangle" });
        tone(ctx, { frequency: 1320, duration: 0.16, gain: 0.04, type: "triangle" });
        noiseBurst(ctx, { duration: 0.12, gain: 0.025, frequency: 3000 });
      } else if (name === "wrong") {
        tone(ctx, { frequency: 140, duration: 0.28, gain: 0.07, slideTo: 80 });
        noiseBurst(ctx, { duration: 0.2, gain: 0.04, frequency: 400, type: "lowpass" });
      } else if (name === "boom") {
        tone(ctx, { frequency: 70, duration: 0.5, gain: 0.11, slideTo: 40 });
        noiseBurst(ctx, { duration: 0.4, gain: 0.07, frequency: 300, type: "lowpass" });
      }
    } catch (error) {
      // Sound is best-effort; the game must keep working without audio.
    }
  }

  return {
    play,
    setEnabled,
    isEnabled,
    unlock
  };
})();
