import { useState } from 'react'
import { 
  CubeIcon, 
  CubeTransparentIcon, 
  SunIcon,
  MoonIcon
} from '@heroicons/react/24/outline'
import { useHoverSound, useClickSound } from '../hooks/useAudio'
import { useTheme } from '../hooks/useTheme'
import { navigationItems } from '../config/navigation'

export default function FloatingMenu() {
  const hoverSound = useHoverSound()
  const clickSound = useClickSound()
  const { theme, toggleTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('presentacion')

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(sectionId)
      setIsOpen(false)
    }
  }

  const handleThemeToggle = () => {
    clickSound.play()
    toggleTheme()
  }

  const toggleMenu = () => {
    clickSound.play()
    setIsOpen(!isOpen)
  }

  return (
    <>
      {/* Botón flotante */}
      <button
        onClick={toggleMenu}
        onMouseEnter={() => hoverSound.play()}
        className="cursor-pointer fixed bottom-6 right-6 z-50 p-4 bg-accent-primary hover:bg-accent-secondary text-primary rounded-full shadow-2xl hover:shadow-accent-primary/50 transition-all duration-300 transform hover:scale-110 group"
        aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
      >
        {isOpen ? (
          <CubeTransparentIcon className="w-6 h-6" />
        ) : (
          <CubeIcon className="w-6 h-6" />
        )}
      </button>

      {/* Menú lateral */}
      <div className={`fixed inset-0 z-40 transition-all duration-300 ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}>
        {/* Overlay de fondo */}
        <div 
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Panel del menú */}
        <div className={`absolute right-10 lg:right-18 bottom-22 lg:bottom-20 lg:w-80 w-90 bg-card border border-primary rounded-2xl shadow-2xl transform transition-all duration-300 ${
          isOpen ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-4 opacity-0 scale-95'
        }`}>
          
          {/* Header del menú */}
          <div className="p-6 border-b border-primary/20 hover:bg-primary hover:bg-opacity-5 transition-all duration-300 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-primary">Navegación</h2>
              
              {/* Botón de cambio de tema */}
              <button
                onClick={handleThemeToggle}
                onMouseEnter={() => hoverSound.play()}
                className=" p-2 rounded-lg bg-primary bg-opacity-10 hover:bg-opacity-20 hover:scale-110 hover:shadow-md transition-all duration-300 group"
                aria-label={`Cambiar a tema ${theme === 'light' ? 'oscuro' : 'claro'}`}
              >
                {theme === 'light' ? (
                  <MoonIcon className="w-5 h-5 text-accent-primary group-hover:text-accent-secondary transition-colors" />
                ) : (
                  <SunIcon className="w-5 h-5 text-warning group-hover:text-important transition-colors" />
                )}
              </button>
            </div>
          </div>

          {/* Lista de navegación */}
          <div className="p-4">
            <nav className="space-y-3">
              {navigationItems.map((item) => {
                const IconComponent = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      clickSound.play()
                      scrollToSection(item.id)
                    }}
                    onMouseEnter={() => hoverSound.play()}
                    className={`cursor-pointer w-full p-4 rounded-xl text-left transition-all duration-300 flex items-center space-x-4 group ${
                      activeSection === item.id
                        ? 'bg-accent-primary text-primary shadow-lg'
                        : 'text-secondary hover:text-primary hover:bg-primary hover:bg-opacity-10 hover:shadow-md hover:scale-[1.02] border border-transparent hover:border-gray-400/50'
                    }`}
                  >
                    <div className={`p-2 rounded-lg transition-all duration-300 ${
                      activeSection === item.id
                        ? 'bg-primary bg-opacity-20'
                        : 'bg-primary bg-opacity-10 group-hover:bg-opacity-20 group-hover:scale-110'
                    }`}>
                      <IconComponent className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium transition-colors duration-300 group-hover:text-accent-primary">{item.label}</div>
                      <div className="text-sm opacity-75 group-hover:opacity-100 transition-opacity duration-300">{item.description}</div>
                    </div>
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Footer del menú */}
          <div className="p-4 border-t border-primary/20 hover:bg-primary hover:bg-opacity-5 transition-all duration-300 rounded-b-2xl">
            <div className="text-center text-sm text-secondary">
              <p>Portafolio Personal</p>
              <p className="text-xs opacity-75">Desarrollado con React + Vite</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
