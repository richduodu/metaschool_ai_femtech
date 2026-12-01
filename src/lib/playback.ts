export const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5] as const;
export function clampPlaybackTime(time: number, duration: number): number {
  if (!Number.isFinite(time) || !Number.isFinite(duration) || duration <= 0) return 0;
  return Math.max(0, Math.min(duration, time));
}
export function normalizePlaybackRate(rate: number): number {
  return (PLAYBACK_RATES as readonly number[]).includes(rate) ? rate : 1;
}
