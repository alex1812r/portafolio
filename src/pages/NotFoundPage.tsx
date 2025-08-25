export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary text-primary transition-normal">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-muted mb-4 transition-normal">404</h1>
        <p className="text-xl text-secondary mb-6 transition-normal">Página no encontrada</p>
        <a 
          href="/home" 
          className="text-accent-primary hover:text-accent-secondary underline transition-normal hover:glow-accent px-2"
        >
          Volver al inicio
        </a>
      </div>
    </div>
  )
}
