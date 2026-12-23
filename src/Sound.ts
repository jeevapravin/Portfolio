let audio: AudioContext | undefined
let timer: number | undefined
function note(f: number, delay: number, duration: number, gain: number) {
  if (!audio) return
  const t = audio.currentTime + delay
  const osc = audio.createOscillator(),
    level = audio.createGain()
  osc.frequency.value = f
  level.gain.setValueAtTime(0, t)
  level.gain.linearRampToValueAtTime(gain, t + Math.min(0.17, duration / 6))
  level.gain.exponentialRampToValueAtTime(0.00001, t + duration)
  osc.connect(level).connect(audio.destination)
  osc.start(t)
  osc.stop(t + duration)
}
function phrase() {
  if (document.hidden) return
  ;[293.66, 440, 587.33, 554.37, 440, 369.99, 329.63, 220].forEach((f, i) =>
    note(f, i * 1.6, 3.4, 0.019),
  )
}
function click(e: MouseEvent) {
  const target = (e.target as HTMLElement).closest('button,a')
  if (!target || (target.closest('.utils') && !target.closest('.map-btn'))) return
  if (target.closest('.tap-bot')) {
    note(390, 0, 0.14, 0.045)
    note(680, 0.08, 0.14, 0.03)
    note(880, 0.16, 0.2, 0.022)
    return
  }
  note(800, 0, 0.046, 0.034)
  note(510, 0.03, 0.07, 0.026)
  if (!audio || !target.closest('.envelope, .map-btn, .actions')) return
  const buffer = audio.createBuffer(1, Math.floor(audio.sampleRate * 0.26), audio.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++)
    data[i] = (Math.random() - 0.5) * 0.045 * Math.sin((Math.PI * i) / data.length) ** 2
  const paper = audio.createBufferSource(),
    filter = audio.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = 2200
  paper.buffer = buffer
  paper.connect(filter).connect(audio.destination)
  paper.start()
}
export function mute() {
  window.clearInterval(timer)
  document.removeEventListener('click', click)
  void audio?.close()
  audio = undefined
}
export function play() {
  if (!window.AudioContext) return false
  if (audio) {
    if (audio.state === 'suspended') void audio.resume()
    return true
  }
  audio = new AudioContext()
  void audio.resume()
  phrase()
  timer = window.setInterval(phrase, 16500)
  document.addEventListener('click', click)
  return true
}
