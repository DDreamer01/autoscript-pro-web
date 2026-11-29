// Pure Web Audio API tactile switch sound engine (Warp/Ghostty-inspired)

let audioCtx: AudioContext | null = null;

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  const saved = localStorage.getItem('imagitech_sound');
  return saved !== 'off';
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('imagitech_sound', enabled ? 'on' : 'off');
}

export function playClick(pitchMultiplier = 1): void {
  if (typeof window === 'undefined' || !isSoundEnabled()) return;
  try {
    const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;

    // Crisp mechanical switch transient
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1150 * pitchMultiplier, now);
    osc.frequency.exponentialRampToValueAtTime(190 * pitchMultiplier, now + 0.022);

    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.024);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.026);
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}
