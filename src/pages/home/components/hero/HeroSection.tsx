import PersonalInformation from "./PersonalInformation";
import Contact from "./Contact";

export default function HeroSection() {
  return (
    <section className="lg:pt-28 pt-10 pb-20 bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-center ">
          {/* Columna Izquierda - Información Personal */}
          <PersonalInformation />
          {/* Columna Derecha - Foto y Contacto */}
          <Contact />
        </div>
      </div>
    </section>
  );
}
