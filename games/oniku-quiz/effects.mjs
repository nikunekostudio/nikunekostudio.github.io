let audio, enabled = true;
export function setSoundEnabled(value) {
  enabled = value;
  if (!enabled && audio) {
    audio.close().catch(() => {});
    audio = undefined;
  }
}
export function clearPetals() { document.querySelector('.petal-layer')?.remove(); }
export async function celebrateCorrect() {
  clearPetals();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const layer = document.createElement('div');
    layer.className = 'petal-layer';
    layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 28; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.style.cssText = `--x:${Math.random()*100}vw;--drift:${Math.random()*160-80}px;--turn:${Math.random()*540+180}deg;--delay:${Math.random()*.45}s;--duration:${2+Math.random()*.6}s;--color:${['#e99aa8','#f3bfca','#efd48e','#d48295'][i%4]};--size:${9+Math.random()*5}px`;
      layer.append(petal);
    }
    document.body.append(layer);
    setTimeout(() => layer.remove(), 3200);
  }
  if (!enabled) return;
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audio ||= new Audio();
    const context = audio;
    if (context.state === 'suspended') await context.resume();
    if (!enabled || context.state !== 'running') return;
    const now = context.currentTime;
    // A gentle two-note quiz chime, synthesized locally after the answer tap.
    for (const [frequency, offset, length] of [[1046.5,0,.2],[1396.9,.2,.46]]) {
      const tone = context.createOscillator(), gain = context.createGain();
      tone.type = 'sine';
      tone.frequency.value = frequency;
      gain.gain.setValueAtTime(0, now + offset);
      gain.gain.linearRampToValueAtTime(.09, now + offset + .008);
      gain.gain.exponentialRampToValueAtTime(.001, now + offset + length);
      tone.connect(gain).connect(context.destination);
      tone.onended = () => { tone.disconnect(); gain.disconnect(); };
      tone.start(now + offset);
      tone.stop(now + offset + length + .02);
    }
  } catch {
    // Audio can be unavailable under browser/device restrictions; keep the quiz playable.
  }
}
