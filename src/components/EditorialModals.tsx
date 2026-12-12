import { useState } from 'react';
import { type BlogArticle } from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { X, CheckCircle2, MessageCircle } from 'lucide-react';

interface ArticleModalProps {
  article: BlogArticle | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292329]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
    >
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FFF8F4] rounded-2xl shadow-2xl border border-[#B88A43]/30">
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-[#B88A43]/20">
          <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#750C24]">
            <span>{article.category}</span>
            <span aria-hidden="true" className="text-[#B88A43]">·</span>
            <span className="text-[#292329]/65">{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar artículo"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#292329] hover:bg-[#F3D9DF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <h2 className="font-editorial text-[30px] sm:text-[34px] font-semibold text-[#292329] leading-tight">
            {article.title}
          </h2>

          <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#F3D9DF]/40 border border-[#B88A43]/20">
            <ResilientImage
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-[15.5px] font-medium text-[#292329]/85 leading-relaxed">
            {article.summary}
          </p>

          <div className="space-y-5 pt-2">
            {article.sections.map((sec) => (
              <div key={sec.heading} className="space-y-1.5">
                <h3 className="font-editorial text-[22px] font-semibold text-[#750C24]">
                  {sec.heading}
                </h3>
                <p className="text-[14.5px] text-[#292329]/80 leading-[1.7]">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#F3D9DF]/50 p-5 border border-[#B88A43]/25">
            <p className="text-[13px] font-semibold text-[#750C24] mb-1">
              Consejo de nuestro Atelier
            </p>
            <p className="text-[14px] text-[#292329] leading-relaxed">
              {article.tip}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ModistaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ModistaModal({ isOpen, onClose }: ModistaModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [channel, setChannel] = useState<'presencial' | 'video' | 'chat'>('chat');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const handleClose = () => {
    setSent(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292329]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Asesoría directa con una modista"
    >
      <div
        className="fixed inset-0"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg bg-[#FFF8F4] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#B88A43]/30">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#B88A43]/20">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#750C24]">
              <MessageCircle className="w-4 h-4 text-[#750C24]" />
              <span>Atelier Guayaquil · Colinas de la Alborada</span>
            </p>
            <h2 className="font-editorial text-[28px] font-semibold text-[#292329] mt-1">
              Hablar con una Modista
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar ventana"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#292329] hover:bg-[#F3D9DF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {sent ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2
              className="w-11 h-11 text-[#750C24] mx-auto"
              strokeWidth={1.75}
            />
            <h3 className="font-editorial text-[26px] font-semibold text-[#292329]">
              ¡Asesoría registrada!
            </h3>
            <p className="text-[14px] text-[#292329]/80 leading-relaxed">
              Gracias, <strong>{name}</strong>. Nuestra modista maestra te
              contactará hoy al <strong>{phone}</strong> para asesorarte con tus
              medidas y telas.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-3 rounded-lg bg-[#750C24] text-white text-[13.5px] font-semibold cursor-pointer hover:bg-[#5C081B]"
            >
              Volver a la tienda
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-5">
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'chat' as const, label: 'Mensaje directo' },
                { id: 'video' as const, label: 'Videollamada' },
                { id: 'presencial' as const, label: 'Cita en taller' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setChannel(opt.id)}
                  className={`py-2 px-2 rounded-lg text-[12.5px] font-semibold border cursor-pointer ${
                    channel === opt.id
                      ? 'bg-[#750C24] text-white border-[#750C24]'
                      : 'bg-white text-[#292329] border-[#B88A43]/30'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#292329] mb-1">
                Tu nombre
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Andrea Zambrano"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B88A43]/30 text-[14px] text-[#292329] focus-visible:outline-2 focus-visible:outline-[#750C24]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#292329] mb-1">
                WhatsApp o Teléfono
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ej. 099 456 7890"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B88A43]/30 text-[14px] text-[#292329] focus-visible:outline-2 focus-visible:outline-[#750C24]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#292329] mb-1">
                ¿En qué prenda podemos ayudarte?
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Cuéntanos qué talla buscas, si necesitas confección a medida o dudas sobre telas..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B88A43]/30 text-[14px] text-[#292329] focus-visible:outline-2 focus-visible:outline-[#750C24]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-lg bg-[#750C24] text-white text-[14px] font-semibold hover:bg-[#5C081B] transition-colors cursor-pointer"
            >
              Enviar consulta a la Modista
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface PolicyModalProps {
  topic: 'reajustes' | 'envios' | null;
  onClose: () => void;
}

export function PolicyModal({ topic, onClose }: PolicyModalProps) {
  if (!topic) return null;

  const isAdjust = topic === 'reajustes';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292329]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg bg-[#FFF8F4] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#B88A43]/30 space-y-4">
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#B88A43]/20">
          <h2 className="font-editorial text-[28px] font-semibold text-[#292329]">
            {isAdjust
              ? 'Política de Reajustes Garantizados'
              : 'Envíos a Todo Ecuador'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#292329] hover:bg-[#F3D9DF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isAdjust ? (
          <div className="space-y-3 text-[14.5px] text-[#292329]/85 leading-relaxed">
            <p>
              Todas nuestras prendas de colección (M–XXL) y confecciones a medida
              incluyen <strong>garantía de reajuste sin costo</strong> dentro de
              los 15 días posteriores a la entrega.
            </p>
            <p>
              Si necesitas entallar ligeramente la cintura, acortar bastas o
              modificar el largo de tirantes, puedes visitarnos en Colinas de la
              Alborada (Guayaquil) o coordinar recolección a domicilio.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-[14.5px] text-[#292329]/85 leading-relaxed">
            <p>
              <strong>Guayaquil y Samborondón:</strong> Entrega en 24–48 horas
              para prendas de catálogo (tarifa $3.50 o gratis desde $95).
            </p>
            <p>
              <strong>Quito, Cuenca, Manta y todo Ecuador:</strong> Envíos
              asegurados vía courier en 2 a 3 días hábiles ($5.50 o gratis desde
              $120).
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-lg bg-[#750C24] text-white text-[13.5px] font-semibold hover:bg-[#5C081B] cursor-pointer"
        >
          Entendido
        </button>
      </div>
    </div>
  );
}
