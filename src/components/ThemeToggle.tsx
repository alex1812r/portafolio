import { useTheme } from '../hooks/useTheme'
import { useClickSound } from '../hooks/useAudio'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const clickSound = useClickSound()

  return (
    <button
      onClick={() => {
        clickSound.play()
        toggleTheme()
      }}
      className="fixed top-6 right-6 z-50 p-3 rounded-full bg-card border border-primary shadow-md hover:shadow-lg transition-normal group"
      aria-label={`Cambiar a tema ${theme === 'light' ? 'oscuro' : 'claro'}`}
    >
      {theme === 'light' ? (
        // Icono de luna para tema oscuro
        <svg 
          className="w-6 h-6 text-accent-primary group-hover:text-accent-secondary transition-normal" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" 
          />
        </svg>
      ) : (
        // Icono de sol para tema claro
        <svg 
          className="w-6 h-6 text-warning group-hover:text-important transition-normal" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" 
          />
        </svg>
      )}
    </button>
  )
}
