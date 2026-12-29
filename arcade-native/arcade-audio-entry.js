// Preserve the trusted launch gesture across Astro navigation and asynchronous game loading.
let pending;
let timeout;
export function primeArcadeAudio() {
  if (!window.AudioContext || pending) return;
  try {
    pending = new AudioContext();
    timeout = setTimeout(() => takeArcadeAudio()?.close().catch(() => {}), 20000);
    pending.resume().catch(() => {});
  } catch { /* Normal player startup can retry on the next interaction. */ }
}
export function takeArcadeAudio() {
  clearTimeout(timeout);
  const context = pending;
  pending = undefined;
  return context;
}
