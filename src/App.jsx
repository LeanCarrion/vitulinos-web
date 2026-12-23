import { MessageCircle, MapPin } from 'lucide-react';
import Hero from './components/home/Hero';
import QuienesSomos from './components/home/QuienesSomos';
import ProductCard from './components/catalogo/ProductCard';
import { PRODUCTOS_MOCK } from './data/mockProductos';

const INSTAGRAM_URL = "https://www.instagram.com/vitulinos_/"; 
const WHATSAPP_URL = "https://wa.me"; // Cambiar por el número real

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="bg-white/90 backdrop-blur-xs sticky top-0 z-10 border-b border-marca-crema/50 px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <a href="#" className="font-script text-3xl md:text-4xl text-marca-naranja">
            Vitulino's
          </a>
          <nav className="flex gap-5 text-sm font-bold text-marca-texto/80">
            <a href="#catalogo" className="hover:text-marca-naranja transition">Catálogo</a>
            <a href="#nosotros" className="hover:text-marca-naranja transition">Quiénes somos</a>
            <a href="#ubicacion" className="hover:text-marca-naranja transition">Contacto</a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Hero />

        <section id="catalogo" className="max-w-5xl mx-auto py-12 px-4">
          <h2 className="font-display text-3xl text-marca-texto mb-6">
            Prendas destacadas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {PRODUCTOS_MOCK.map((prod) => (
              <ProductCard key={prod.id} producto={prod} />
            ))}
          </div>
        </section>

        <QuienesSomos />
      </main>

      {/* Footer con Redes Sociales */}
      <footer id="ubicacion" className="bg-marca-crema/35 border-t border-marca-crema py-10 px-4 text-marca-texto">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <span className="font-script text-3xl text-marca-naranja">Vitulino's</span>
            <p className="mt-1 text-sm text-marca-texto/80 flex items-center justify-center md:justify-start gap-1.5">
              <MapPin className="w-4 h-4 text-marca-naranja shrink-0" />
              El Sauce 6290 - Local 7, Alvear (Complejo Real Dreams) • Lunes a Sábado de 9 a 13 y 16:30 a 20 hs
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-marca-crema/40 border border-marca-crema text-marca-texto font-display text-sm px-4 py-2.5 rounded-xl shadow-2xs transition"
            >
              <svg
                className="w-4 h-4 text-badge-rosa"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              Instagram
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-marca-naranja hover:bg-marca-naranja-hover text-white font-display text-sm px-4 py-2.5 rounded-xl shadow-2xs transition"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="max-w-5xl mx-auto mt-8 pt-4 border-t border-marca-crema/50 text-center text-xs text-marca-texto/60">
          © {new Date().getFullYear()} Vitulino's Indumentaria Infantil. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
}
