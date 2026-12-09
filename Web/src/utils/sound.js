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
      clearAudioProgress()
      if (activeAudio === audio) activeAudio = null
      speakText(text, muted, onEnd, lang)
    })

    const playPromise = audio.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        clearAudioProgress()
        if (activeAudio === audio) activeAudio = null
        if (onEnd) onEnd()
      })
    }
    return true
  }

  speakText(text, muted, onEnd, lang)
  return false
}
