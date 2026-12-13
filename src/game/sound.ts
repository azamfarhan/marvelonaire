type SoundName = 'correct' | 'wrong' | 'tierUp'
export function playSound(name: SoundName): void { try { const audio = new Audio(`/sounds/${name}.mp3`); void audio.play().catch(() => undefined) } catch { /* optional sound */ } }
