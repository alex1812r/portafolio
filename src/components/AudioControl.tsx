import { useAudioContext } from '../hooks/useAudioContext'
import { useClickSound } from '../hooks/useAudio'

export default function AudioControl() {
  const { isAudioEnabled, toggleAudio, volume, setVolume } = useAudioContext()
  const clickSound = useClickSound()

  return (
    <div className="fixed top-6 left-6 z-50 bg-card border border-primary rounded-lg p-3 shadow-md">
      <div className="flex items-center gap-3">
        {/* Botón de toggle de audio */}
        <button
          onClick={() => {
            clickSound.play()
            toggleAudio()
          }}
          className={`p-2 rounded-lg transition-all duration-300 ${
            isAudioEnabled 
              ? 'bg-accent-primary text-primary hover:bg-accent-secondary' 
              : 'bg-secondary text-muted hover:bg-secondary-light'
          }`}
          aria-label={isAudioEnabled ? 'Desactivar audio' : 'Activar audio'}
        >
          {isAudioEnabled ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"/>
            </svg>
          )}
        </button>

        {/* Control de volumen */}
        {isAudioEnabled && (
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>
            </svg>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 h-2 bg-secondary rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, var(--accent-primary) 0%, var(--accent-primary) ${volume * 100}%, var(--secondary) ${volume * 100}%, var(--secondary) 100%)`
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
