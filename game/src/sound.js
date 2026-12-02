let audioContext = null;

function tone(frequency, seconds, type = 'sine', gainValue = 0.05, when = 0) {
  try {
    audioContext ??= new window.AudioContext();
    const start = audioContext.currentTime + when;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(gainValue, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + seconds);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + seconds);
  } catch {
    // Sound is a garnish; the game stays silent if WebAudio is unavailable.
  }
}

export function playGardenSound(kind) {
  if (kind === 'plant') {
    tone(330, 0.09, 'triangle');
    tone(495, 0.11, 'triangle', 0.04, 0.07);
  } else if (kind === 'water') {
    tone(620, 0.16, 'sine', 0.035);
    tone(440, 0.18, 'sine', 0.03, 0.08);
  } else if (kind === 'harvest') {
    tone(523, 0.1, 'triangle');
    tone(659, 0.1, 'triangle', 0.045, 0.08);
    tone(784, 0.14, 'triangle', 0.045, 0.16);
  } else if (kind === 'compost') {
    tone(196, 0.14, 'square', 0.025);
  } else if (kind === 'coin') {
    tone(988, 0.08, 'square', 0.03);
    tone(1319, 0.12, 'square', 0.03, 0.07);
  } else if (kind === 'day') {
    tone(392, 0.16, 'sine', 0.04);
    tone(523, 0.2, 'sine', 0.04, 0.14);
  } else if (kind === 'error') {
    tone(160, 0.12, 'sawtooth', 0.02);
  }
}
