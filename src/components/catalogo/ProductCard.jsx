import { useState } from 'react';
import { MessageCircle } from 'lucide-react';

const TELEFONO_TIENDA = "5493415849031";

export default function ProductCard({ producto }) {
  const [talleElegido, setTalleElegido] = useState(producto.talles[0]);

  const mensaje = `Hola! Vi en la web *${producto.nombre}* en talle *${talleElegido}*. ¿Lo tenés disponible?`;
  const urlWhatsapp = "https://wa.me/" + TELEFONO_TIENDA + "?text=" + encodeURIComponent(mensaje);


  const badgeColors = {
    rosa: "bg-badge-rosa",
    celeste: "bg-badge-celeste",
    violeta: "bg-badge-violeta",
  };

  return (
    <article className="bg-white rounded-3xl overflow-hidden border border-marca-crema/60 shadow-xs hover:shadow-md transition flex flex-col">
      {/* Contenedor con altura fija h-72 para que todas las tarjetas queden alineadas */}
      <div className="relative h-72 w-full bg-marca-crema/20 overflow-hidden shrink-0">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="w-full h-full object-cover object-center"
        />
        {producto.etiqueta && (
          <span className={`absolute top-3 left-3 ${badgeColors[producto.colorEtiqueta]} text-white text-xs font-bold px-3 py-1 rounded-full shadow-xs`}>
            {producto.etiqueta}
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-marca-naranja">
            {producto.categoria}
          </span>
          <h3 className="font-display text-xl text-marca-texto mt-0.5">
            {producto.nombre}
          </h3>
          <p className="text-lg font-extrabold text-marca-texto mt-1">
            ${producto.precio.toLocaleString('es-AR')}
          </p>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-xs text-marca-texto/70 mb-1.5 font-semibold">Seleccioná talle:</p>
            <div className="flex flex-wrap gap-1.5">
              {producto.talles.map((talle) => (
                <button
                  key={talle}
                  onClick={() => setTalleElegido(talle)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                    talleElegido === talle
                      ? "bg-marca-crema border-marca-naranja text-marca-texto"
                      : "bg-marca-fondo border-marca-crema/60 text-marca-texto/70 hover:border-marca-crema"
                  }`}
                >
                  {talle}
                </button>
              ))}
            </div>
          </div>

          <a
            href={urlWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-marca-naranja hover:bg-marca-naranja-hover text-white font-display text-sm py-3 px-4 rounded-xl transition"
          >
            <MessageCircle className="w-4 h-4" />
            Consultar talle {talleElegido}
          </a>
        </div>
      </div>
    </article>
  );
}
