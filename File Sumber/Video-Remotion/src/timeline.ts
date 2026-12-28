export const FPS = 30
export const DURATION_SECONDS = 58
export const TOTAL_FRAMES = DURATION_SECONDS * FPS // 1740
/** Voiceover dimulai pada detik ke-1. */
export const VO_OFFSET_SEC = 1.0

/** Bab untuk pemutar di web (detik). */
export const CHAPTERS = [
  { id: 1, label: 'Ventilasi & Cahaya', startSec: 10, endSec: 21.4 },
  { id: 2, label: 'Etika Batuk', startSec: 21.4, endSec: 35.5 },
  { id: 3, label: 'TOSS TBC · Puskesmas', startSec: 35.5, endSec: 58.0 },
] as const

/* Dipakai oleh adegan versi lama di src/scenes */
/** Convert voiceover timestamp (seconds) to global video frame */
export const voFrame = (voSec: number) => Math.round((voSec + VO_OFFSET_SEC) * FPS)

export const SCENES = {
  s1Hook: { from: 0, duration: 178 },          // 0.00s - 5.93s
  s2Bridge: { from: 172, duration: 128 },      // 5.73s - 10.00s
  s3Ventilasi: { from: 294, duration: 354 },   // 9.80s - 21.60s
  s4Etika: { from: 642, duration: 429 },       // 21.40s - 35.70s
  s5Stigma: { from: 1065, duration: 264 },     // 35.50s - 44.30s
  s6Puskesmas: { from: 1323, duration: 285 },  // 44.10s - 53.60s
  s7Closing: { from: 1602, duration: 138 },    // 53.40s - 58.00s (ends exactly at 1740)
} as const
