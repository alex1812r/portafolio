export default function Photo({
  className,
  ...props
}: React.HtmlHTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`relative ${className}`} {...props}>
      {/* Círculo de fondo decorativo */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-full blur-3xl opacity-20 animate-pulse"></div>

      {/* Foto principal */}
      <div className="relative w-64 h-64 mx-auto">
        <div className="w-full h-full rounded-full overflow-hidden border-4 border-accent-primary shadow-2xl hover:shadow-accent-primary/50 transition-all duration-500 transform hover:scale-105">
          <img
            src="/src/assets/profile-photo.jpg"
            alt="Foto de perfil"
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback si no hay imagen
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
              target.parentElement!.innerHTML = `
                        <div class="w-full h-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center">
                          <svg class="w-32 h-32 text-primary" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                          </svg>
                        </div>
                      `;
            }}
          />
        </div>

        {/* Elementos decorativos flotantes */}
        <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent-secondary rounded-full animate-bounce"></div>
        <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-warning rounded-full animate-pulse"></div>
      </div>
    </div>
  );
}
