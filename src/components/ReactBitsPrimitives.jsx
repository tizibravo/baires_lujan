import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { WhatsAppIcon } from './Icons';

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
export const TACTILE_SPRING = { type: 'spring', stiffness: 450, damping: 32 };

/**
 * Isotipo vectorial de Baires Luján (Diente + Torres de la Basílica)
 */
export function BasilicaToothMark({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M38 48V24L41.5 11L45 24V51"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M52 54V22L55.5 9L59 22V57"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M45 42L48.5 37L52 42"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 74C41 84 37.5 92 33 92C28.5 92 27 83 25 78C23 73 20 82 17 89C13.5 96 8 92 6 79C3 61 6 43 17 41C28 39 44 52 63 61C79 68.5 96 71 112 70"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 0. IntroLoader (1.0s)
 * Monograma circular inspirado en el sello redondo de Baires Luján (0.92 -> 1)
 * con revelado tipográfico y salida hacia arriba. Nunca bloquea overflow del body.
 */
export function IntroLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="baires-lujan-seal-loader"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#FAF9F6]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="flex h-48 w-48 flex-col items-center justify-center rounded-full border border-[#13294B]/18 bg-[#FAF9F6] p-6 text-center shadow-[0_0_0_6px_#FAF9F6,0_0_0_7px_rgba(19,41,75,0.08)]"
          >
            <BasilicaToothMark className="h-12 w-14 text-[#13294B]" />
            <div className="mt-2 overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: 0.15 }}
                className="font-display text-lg font-semibold tracking-tight text-[#13294B]"
              >
                Baires Luján
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: 0.24 }}
                className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#13294B]/60"
              >
                Odontología Integral
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * 1. Primitiva: MaskRevealText
 * Aparición escalonada de titulares y subtítulos por máscara GPU (sin blur dinámico).
 */
export function MaskRevealText({ children, delay = 0, className = '' }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '88%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.62, ease: EASE_OUT_EXPO, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * 2. Primitiva: TactileWhatsAppCTA
 * Botón de conversión con acento Verde Esmeralda Clínico (#15803D),
 * micro-desplazamiento de flecha y feedback inmediato al presionar.
 */
export function TactileWhatsAppCTA({
  href,
  label = 'Pedir turno por WhatsApp',
  variant = 'emerald',
  className = '',
}) {
  const styles =
    variant === 'emerald'
      ? 'bg-[#15803D] text-[#FAF9F6] hover:bg-[#166534]'
      : 'border border-[#13294B]/18 bg-[#FAF9F6] text-[#13294B] hover:border-[#13294B]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-150 active:scale-[0.97] ${styles} ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

/**
 * 3. Primitiva: HorizontalTeamDeck
 * Galería horizontal táctil con snap suave y botones de control accesibles
 * para recorrer a los 5 integrantes del equipo sin trabar el scroll vertical móvil.
 */
export function HorizontalTeamDeck({ members, buildHref }) {
  const trackRef = useRef(null);

  const scrollByCard = (direction) => {
    const container = trackRef.current;
    if (!container) return;
    const distance = Math.min(360, container.clientWidth * 0.82);
    container.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Controles accesibles */}
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#13294B]/60">
          Deslizá o usá las flechas • 5 integrantes
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Integrante anterior"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#13294B]/15 bg-[#FAF9F6] text-[#13294B] transition-colors hover:border-[#13294B] active:scale-[0.95]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Siguiente integrante"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#13294B]/15 bg-[#FAF9F6] text-[#13294B] transition-colors hover:border-[#13294B] active:scale-[0.95]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Pista horizontal con snap nativo fluido a 60 FPS */}
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
      >
        {members.map((member) => (
          <article
            key={member.id}
            className="flex w-[285px] shrink-0 snap-start flex-col justify-between rounded-3xl border border-[#13294B]/12 bg-[#FAF9F6] p-5 sm:w-[320px]"
          >
            <div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#13294B]/10 bg-[#E6EEF6]/50">
                <img
                  src={member.image}
                  alt={`${member.name} - ${member.license}`}
                  loading="lazy"
                  className="h-full w-full scale-110 object-cover object-center"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#13294B]/90 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#FAF9F6]">
                  {member.license}
                </span>
              </div>

              <div className="mt-4">
                <span className="inline-block rounded-full bg-[#E6EEF6] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#13294B]">
                  {member.badge}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#13294B]">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-[#15803D]">{member.specialty}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#13294B]/75">{member.bio}</p>
              </div>
            </div>

            <div className="mt-5 border-t border-[#13294B]/10 pt-4">
              <a
                href={buildHref({
                  treatment: member.presetTreatment,
                  professional: member.id === 'yasmin' ? '' : member.name,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#13294B] transition-colors hover:text-[#15803D]"
              >
                <span>
                  {member.id === 'yasmin' ? 'Hablar con Yasmín' : `Turno con ${member.name}`}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}