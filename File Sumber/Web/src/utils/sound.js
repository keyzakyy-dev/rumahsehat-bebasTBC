import chatPopUrl from '../assets/sfx/chat_pop.wav'

let audioCtx = null
let chatPopBuffer = null
let chatPopLoading = null

function loadChatPopBuffer(ctx) {
  if (chatPopBuffer) return Promise.resolve(chatPopBuffer)
  if (!chatPopLoading && typeof fetch !== 'undefined') {
    chatPopLoading = fetch(chatPopUrl)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((arr) => (arr ? ctx.decodeAudioData(arr) : null))
      .then((decoded) => {
        if (decoded) chatPopBuffer = decoded
        return decoded
      })
      .catch(() => null)
  }
  return chatPopLoading || Promise.resolve(null)
}

function getCtx() {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (Ctx) audioCtx = new Ctx()
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  if (audioCtx && !chatPopBuffer && !chatPopLoading) {
    loadChatPopBuffer(audioCtx)
  }
  return audioCtx
}

if (typeof window !== 'undefined') {
  const unlockAudio = () => {
    getCtx()
  }
  window.addEventListener('pointerdown', unlockAudio, { passive: true })
  window.addEventListener('keydown', unlockAudio, { passive: true })
}

export function playClickSfx(muted) {
  if (muted) return
  const ctx = getCtx()
  if (!ctx) return
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(520, ctx.currentTime)
  osc.frequency.exponentialRampToValueAtTime(760, ctx.currentTime + 0.06)
  gain.gain.setValueAtTime(0.08, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start()
  osc.stop(ctx.currentTime + 0.08)
}

/**
 * Plays the custom chat pop SFX via Web Audio API so async bubble reveals aren't blocked.
 */
export function playMessagePopSfx(muted) {
  if (muted) return
  const ctx = getCtx()
  if (!ctx) return

  const playBuffer = async (buffer) => {
    if (!buffer) return
    try {
      if (ctx.state === 'suspended') {
        await ctx.resume()
      }
      const source = ctx.createBufferSource()
      const gain = ctx.createGain()
      source.buffer = buffer
      gain.gain.setValueAtTime(0.38, ctx.currentTime)
      source.connect(gain)
      gain.connect(ctx.destination)
      source.start(0)
    } catch {
      // ignore playback errors
    }
  }

  if (chatPopBuffer) {
    playBuffer(chatPopBuffer)
  } else {
    loadChatPopBuffer(ctx).then(playBuffer)
  }
}

export function playFixSfx(muted) {
  if (muted) return
  const ctx = getCtx()
  if (!ctx) return
  const notes = [523.25, 659.25, 783.99]
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    const t = ctx.currentTime + i * 0.07
    osc.frequency.setValueAtTime(freq, t)
    gain.gain.setValueAtTime(0.09, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.23)
  })
}

export function playSuccessFanfare(muted) {
  if (muted) return
  const ctx = getCtx()
  if (!ctx) return
  const notes = [523.25, 659.25, 783.99, 1046.5]
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    const t = ctx.currentTime + i * 0.09
    osc.frequency.setValueAtTime(freq, t)
    gain.gain.setValueAtTime(0.11, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.36)
  })
}

let activeAudio = null
let activeRafId = null

function clearAudioProgress() {
  if (activeRafId !== null && typeof cancelAnimationFrame !== 'undefined') {
    cancelAnimationFrame(activeRafId)
    activeRafId = null
  }
}

export function stopSpeaking() {
  clearAudioProgress()
  if (activeAudio) {
    try {
      activeAudio.pause()
      activeAudio.currentTime = 0
    } catch {
      // ignore pause errors
    }
    activeAudio = null
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}

export function resolveVoiceoverUrl(voiceover, lang = 'id') {
  if (!voiceover) return null
  const file = typeof voiceover === 'object' && 'file' in voiceover ? voiceover.file : voiceover
  if (!file) return null
  if (typeof file === 'string') return file
  if (typeof file === 'object') return file[lang] || file.id || null
  return null
}

export function speakText(text, muted, onEnd, lang = 'id') {
  stopSpeaking()
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd()
    return
  }
  if (muted || !text) {
    if (onEnd) onEnd()
    return
  }
  const utter = new SpeechSynthesisUtterance(text)
  const voices = window.speechSynthesis.getVoices?.() || []
  if (lang === 'su') {
    const suVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('su'))
    if (suVoice) {
      utter.voice = suVoice
      utter.lang = suVoice.lang
    } else {
      utter.lang = 'id-ID'
    }
  } else {
    utter.lang = 'id-ID'
  }
  utter.rate = 0.96
  utter.onend = () => {
    if (onEnd) onEnd()
  }
  utter.onerror = () => {
    if (onEnd) onEnd()
  }
  window.speechSynthesis.speak(utter)
}

/* Musik latar Tur 3D: orisinal, disintesis lewat File Sumber/Audio/3 - Musik Latar/buat_backsound.py */
const BGM = {
  url: '/assets/audio/bgm_tur_rumah.mp3',
  // Titik ulang berada di dalam berkas (ada bantalan 0,25 dtk di kedua ujung) sehingga tanpa jeda
  loopStart: 0.25,
  loopLength: 51.8919,
  level: 0.34,
  duckedLevel: 0.11,
}
let bgmBuffer = null
let bgmLoading = null
let bgmNodes = null
let bgmWanted = false
let bgmDucked = false

function rampBgm(seconds) {
  if (!bgmNodes || !audioCtx) return
  const hidden = typeof document !== 'undefined' && document.visibilityState === 'hidden'
  const target = hidden ? 0 : bgmDucked ? BGM.duckedLevel : BGM.level
  const g = bgmNodes.gain.gain
  g.cancelScheduledValues(audioCtx.currentTime)
  g.setTargetAtTime(target, audioCtx.currentTime, seconds / 3)
}

export function startBgm() {
  bgmWanted = true
  const ctx = getCtx()
  if (!ctx || bgmNodes) return
  if (!bgmLoading) {
    bgmLoading = fetch(BGM.url)
      .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error('bgm'))))
      .then((arr) => ctx.decodeAudioData(arr))
      .then((buf) => {
        bgmBuffer = buf
      })
      .catch(() => {
        bgmLoading = null // boleh dicoba lagi saat tur dibuka berikutnya
      })
  }
  bgmLoading?.then(() => {
    // Pengguna bisa saja sudah keluar atau menekan senyap selama berkas dimuat
    if (!bgmWanted || bgmNodes || !bgmBuffer) return
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = bgmBuffer
    source.loop = true
    source.loopStart = BGM.loopStart
    source.loopEnd = BGM.loopStart + BGM.loopLength
    gain.gain.value = 0
    source.connect(gain)
    gain.connect(ctx.destination)
    source.start(0, BGM.loopStart)
    bgmNodes = { source, gain }
    rampBgm(2.4)
  })
}

export function stopBgm() {
  bgmWanted = false
  if (!bgmNodes || !audioCtx) return
  const { source, gain } = bgmNodes
  bgmNodes = null
  gain.gain.cancelScheduledValues(audioCtx.currentTime)
  gain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.18)
  source.onended = () => gain.disconnect()
  source.stop(audioCtx.currentTime + 1)
}

/** Kecilkan musik selama narasi berbicara. */
export function duckBgm(ducked) {
  bgmDucked = ducked
  rampBgm(ducked ? 0.35 : 1.4)
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => rampBgm(0.4))
}

const preloaded = new Map()

/** Siapkan rekaman berikutnya di latar supaya langsung berbunyi saat adegannya dibuka. */
export function preloadNarration(urls) {
  if (typeof Audio === 'undefined') return
  urls.filter(Boolean).forEach((url) => {
    if (preloaded.has(url)) return
    const audio = new Audio()
    audio.preload = 'auto'
    audio.src = url
    preloaded.set(url, audio)
  })
}

export function playNarration({ voiceover, text, lang = 'id', muted, onProgress, onEnd }) {
  stopSpeaking()
  if (muted) {
    if (onEnd) onEnd()
    return false
  }

  const audioUrl = resolveVoiceoverUrl(voiceover, lang)
  if (audioUrl && typeof Audio !== 'undefined') {
    const audio = new Audio(audioUrl)
    activeAudio = audio

    const tick = () => {
      if (activeAudio !== audio) return
      if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0 && onProgress) {
        onProgress(Math.min(1, audio.currentTime / audio.duration), audio.duration)
      }
      if (!audio.paused && !audio.ended) {
        activeRafId = requestAnimationFrame(tick)
      }
    }

    audio.addEventListener('playing', () => {
      clearAudioProgress()
      activeRafId = requestAnimationFrame(tick)
    })

    audio.addEventListener('ended', () => {
      clearAudioProgress()
      if (onProgress) onProgress(1, audio.duration || 0)
      if (activeAudio === audio) activeAudio = null
      if (onEnd) onEnd()
    })

    audio.addEventListener('error', () => {
      if (activeAudio !== audio) return
      clearAudioProgress()
      activeAudio = null
      speakText(text, muted, onEnd, lang)
    })

    const playPromise = audio.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Dihentikan karena pindah adegan: jangan menyentuh status narasi yang baru
        if (activeAudio !== audio) return
        clearAudioProgress()
        activeAudio = null
        if (onEnd) onEnd()
      })
    }
    return true
  }

  speakText(text, muted, onEnd, lang)
  return false
}
