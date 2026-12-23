import { Sparkles, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-marca-crema/40 border-b border-marca-crema py-12 px-4">
      <div className="max-w-5xl mx-auto text-center space-y-5">
        <span className="inline-flex items-center gap-1.5 bg-white text-marca-naranja font-display text-sm px-4 py-1.5 rounded-full shadow-xs">
          <Sparkles className="w-4 h-4" /> Nueva Colección
        </span>
        
        <h1 className="font-script text-5xl md:text-6xl text-marca-naranja drop-shadow-xs">
          Tienda de ropa de bebés y niños uniformes
        </h1>
        
        <p className="max-w-xl mx-auto text-base md:text-lg text-marca-texto/80">
          Prendas cómodas, suaves y llenas de color para bebés, niñas y niños. 
          Elegí tus favoritas y consultanos disponibilidad al instante.
        </p>

        <div className="pt-2">
          <a
            href="#catalogo"
            className="inline-flex items-center gap-2 bg-marca-naranja hover:bg-marca-naranja-hover text-white font-display text-lg px-7 py-3.5 rounded-2xl shadow-md transition"
          >
            Ver catálogo <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
