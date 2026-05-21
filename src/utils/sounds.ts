let audioCtx: AudioContext | null = null;
let isMuted = localStorage.getItem('sys_sound_mute') === 'true';

const getAudioContext = (): AudioContext => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

export const setMuted = (muted: boolean) => {
  isMuted = muted;
  localStorage.setItem('sys_sound_mute', String(muted));
};

export const getMuted = () => isMuted;

export const playSound = (type: 'tick' | 'click' | 'open' | 'close' | 'type') => {
  if (isMuted) return;

  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'tick') {
      // Extremely quick high frequency click
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1500, now);
      gainNode.gain.setValueAtTime(0.015, now);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'click') {
      // High-pitch double tick
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1000, now);
      osc.frequency.exponentialRampToValueAtTime(2000, now + 0.08);
      gainNode.gain.setValueAtTime(0.04, now);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'open') {
      // High-tech ascending swoop
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.15);
      gainNode.gain.setValueAtTime(0.05, now);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (type === 'close') {
      // Descending release sweep
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.12);
      gainNode.gain.setValueAtTime(0.04, now);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (type === 'type') {
      // Very soft keyboard tick noise
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1100 + Math.random() * 300, now);
      gainNode.gain.setValueAtTime(0.008, now);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);
      osc.start(now);
      osc.stop(now + 0.03);
    }
  } catch (e) {
    console.warn('AudioContext failed to initialize or play sound:', e);
  }
};
