import { useClickSound, useHoverSound } from "../../../../hooks/useAudio";
import Photo from "./Photo";

export default function PersonalInformation() {
  const hoverSound = useHoverSound();
  const clickSound = useClickSound();
  return (
    <>
      <Photo className="lg:hidden mb-6 lg:mb-0" />
      <div className="space-y-8">
        {/* Nombre y apellido */}
        <div className="space-y-4">
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-primary leading-tight">
            <span className="text-accent-primary">Alexander Romero</span>
          </h1>

          {/* Título profesional con gradiente */}
          <div className="relative">
            <h2 className="text-xl lg:text-2xl font-semibold bg-gradient-to-r from-accent-primary via-accent-secondary to-warning bg-clip-text">
              Desarrollador Full Stack
            </h2>
            <div className="absolute -bottom-1 left-0 w-20 h-1 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full"></div>
          </div>
        </div>

        {/* Descripción */}
        <p className="text-base lg:text-lg text-secondary leading-relaxed max-w-lg">
          Apasionado por crear experiencias digitales únicas y funcionales.
          Especializado en React, Node.js y tecnologías modernas del web.
        </p>

        {/* Estadísticas rápidas */}
        <div className="grid grid-cols-3 gap-4 py-4 max-w-xl">
          <div className="text-center">
            <div className="text-2xl font-bold text-accent-primary">5+</div>
            <div className="text-xs text-secondary">Años de experiencia</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent-secondary">50+</div>
            <div className="text-xs text-secondary">Proyectos completados</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">15+</div>
            <div className="text-xs text-secondary">Tecnologías dominadas</div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-3 pt-3">
          <button
            className="cursor-pointer btn-primary px-6 py-3 rounded-xl font-semibold transform hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-accent-primary/25 transition-all duration-300 flex items-center justify-center group"
            onMouseEnter={() => hoverSound.play()}
            onClick={() => clickSound.play()}
          >
            <span>Ver CV Completo</span>
            <svg
              className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>
          <button
            className="cursor-pointer btn-secondary px-6 py-3 rounded-xl font-semibold transform hover:scale-105 border-2 border-accent-primary hover:border-accent-secondary transition-all duration-300 flex items-center justify-center group"
            onMouseEnter={() => hoverSound.play()}
            onClick={() => clickSound.play()}
          >
            <span>Contactar</span>
            <svg
              className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
