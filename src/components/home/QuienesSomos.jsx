import { MapPin, Clock, Heart, ShoppingBag } from 'lucide-react';

export default function QuienesSomos() {
  return (
    <section id="nosotros" className="bg-white border-y border-marca-crema/60 py-14 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Columna izquierda: Historia y propuesta */}
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-marca-crema/40 text-marca-naranja font-display text-sm px-3.5 py-1 rounded-full">
            <Heart className="w-4 h-4" /> Sobre Vitulino's
          </span>

          <h2 className="font-script text-4xl md:text-5xl text-marca-naranja">
            Vestimos sus mejores aventuras
          </h2>

          <p className="text-marca-texto/85 leading-relaxed">
            En <strong>Vitulino's</strong> elegimos cada prenda pensando en la comodidad, 
            la calidad de las telas y la libertad que necesitan los chicos para jugar todos los días.
          </p>

          <p className="text-marca-texto/80 leading-relaxed text-sm">
            Atendemos de manera personalizada tanto en nuestro local como por redes sociales, 
            ayudándote a encontrar el talle justo para bebés, niñas y niños.
          </p>
        </div>

        {/* Columna derecha: Datos útiles del local */}
        <div className="bg-marca-fondo rounded-3xl p-6 md:p-8 border border-marca-crema space-y-5 shadow-2xs">
          <h3 className="font-display text-2xl text-marca-texto">
            ¿Dónde encontrarnos?
          </h3>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <div className="bg-marca-crema/50 p-2.5 rounded-xl text-marca-naranja shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-marca-texto">Dirección del local</p>
                <p className="text-marca-texto/75">El Sauce 6290 - Local 7, Alvear (Complejo Real Dreams)</p>
                <a
                  href="https://google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-1 text-xs font-bold text-marca-naranja hover:underline"
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-marca-crema/50 p-2.5 rounded-xl text-marca-naranja shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-marca-texto">Horarios de atención</p>
                <p className="text-marca-texto/75">Lunes a Sábado: 9:00 a 13:00 y 16:30 a 20:00 hs</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-marca-crema/50 p-2.5 rounded-xl text-marca-naranja shrink-0">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-marca-texto">Modalidad de compra</p>
                <p className="text-marca-texto/75">Retiro en el local o envíos coordinados por WhatsApp</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
