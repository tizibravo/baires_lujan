import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, HeartHandshake, Sparkles, CheckCircle2 } from 'lucide-react';
import {
  CLINIC_INFO,
  ADULTS_TREATMENTS,
  PEDIATRIC_TREATMENTS,
  TEAM_MEMBERS,
  CONSULTATION_GUIDES,
  buildWhatsAppUrl,
} from '../data/clinicData';
import {
  EASE_OUT_EXPO,
  MaskRevealText,
  HorizontalTeamDeck,
  TactileWhatsAppCTA,
} from '../components/ReactBitsPrimitives';
import { InstagramIcon } from '../components/Icons';

export function HomePage() {
  return (
    <main>
      {/* 1. HERO DE BIENVENIDA HUMANA + TARJETA DE CONTACTO FLOTANTE */}
      <section className="pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Narrativa abierta con aire blanco */}
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#13294B]/12 bg-[#E6EEF6]/70 px-3.5 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#15803D]" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#13294B]">
                  {CLINIC_INFO.address} • Luján, Buenos Aires
                </span>
              </div>

              <h1 className="font-display text-[2.5rem] leading-[1.06] font-bold tracking-[-0.03em] text-[#13294B] sm:text-5xl lg:text-[3.75rem]">
                <MaskRevealText>Cuidado odontológico</MaskRevealText>
                <MaskRevealText delay={0.07}>
                  tranquilo y cercano para <span className="text-[#15803D]">toda la familia.</span>
                </MaskRevealText>
              </h1>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#13294B]/75 sm:text-lg">
                En Baires Luján acompañamos desde las primeras consultas de los más pequeños hasta
                rehabilitaciones complejas de adultos, en un ambiente cálido y con atención
                personalizada en cada paso.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <TactileWhatsAppCTA
                  href={buildWhatsAppUrl()}
                  label="Pedir turno con Yasmín"
                  className="px-6 py-3.5"
                />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#13294B]/15 bg-[#FAF9F6] px-5 py-3.5 font-mono text-xs font-medium text-[#13294B] transition-colors hover:border-[#13294B] active:scale-[0.97]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#15803D]" />
                  <span>Llamar: {CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Tarjeta de Contacto Flotante con foto real del consultorio + Yasmín */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.12 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl border border-[#13294B]/12 bg-[#E6EEF6]/55 p-4 sm:p-5">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#13294B]/10 bg-[#FAF9F6]">
                  <img
                    src="/images/consultorio-instrumental.jpg"
                    alt="Consultorio e instrumental de bioseguridad en Baires Luján"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Tarjeta flotante superpuesta de Recepción */}
                <div className="mt-4 rounded-2xl border border-[#13294B]/12 bg-[#FAF9F6] p-4 sm:-mt-10 sm:mx-3 sm:relative sm:z-10">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/equipo-yasmin.jpg"
                      alt="Yasmín - Recepción Baires Luján"
                      className="h-14 w-14 shrink-0 rounded-full border border-[#13294B]/15 object-cover object-center"
                    />
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-[#15803D]">
                        Recepción • Atención Directa
                      </span>
                      <p className="font-display text-base font-semibold text-[#13294B]">
                        Te recibe Yasmín
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#13294B]/70">
                        Coordinación de turnos e información previa por WhatsApp o teléfono.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. BIFURCACIÓN CLARA: ATENCIÓN ADULTOS / ODONTOPEDIATRÍA */}
      <section id="areas" className="border-y border-[#13294B]/10 bg-[#FAF9F6] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#15803D]">
              01 • Atención por Etapa de Vida
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#13294B] sm:text-4xl">
              Dos áreas pensadas para cada paciente.
            </h2>
          </div>

          {/* Dos bloques asimétricos contrastados (7 cols Adultos / 5 cols Odontopediatría) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Bloque A: Atención Adultos (Azul Noche Luján #13294B) */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#13294B] bg-[#13294B] p-6 text-[#FAF9F6] sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF9F6]/15 pb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F6]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#E6EEF6]">
                    <Sparkles className="h-3.5 w-3.5 text-[#E6EEF6]" />
                    Odontología Integral Adultos
                  </span>
                  <span className="font-mono text-xs text-[#FAF9F6]/65">6 especialidades</span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Rehabilitación, ortodoncia y estética dental
                </h3>
                <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[#FAF9F6]/75">
                  Diagnóstico preciso y tratamientos interdisciplinarios para devolver salud,
                  función y armonía a tu sonrisa.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {ADULTS_TREATMENTS.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-2xl border border-[#FAF9F6]/12 bg-[#FAF9F6]/[0.05] p-3.5"
                    >
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" />
                        <div>
                          <p className="text-sm font-semibold text-[#FAF9F6]">{item.name}</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#FAF9F6]/70">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <TactileWhatsAppCTA
                  href={buildWhatsAppUrl({ audience: 'Adultos' })}
                  label="Consultar turno para Adultos"
                  className="w-full sm:w-auto"
                />
              </div>
            </div>

            {/* Bloque B: Odontopediatría (Azul Celeste Empolvado #E6EEF6) */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#13294B]/15 bg-[#E6EEF6] p-6 text-[#13294B] sm:p-8 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#13294B]/12 pb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F6] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#13294B]">
                    <HeartHandshake className="h-3.5 w-3.5 text-[#15803D]" />
                    Odontopediatría
                  </span>
                  <span className="font-mono text-xs text-[#13294B]/70">MP 51680</span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Atención cálida para los más pequeños
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#13294B]/80">
                  Sumamos a nuestro equipo a la <strong>Od. María Sol Cino</strong> para que los
                  chicos vivan una experiencia tranquila, positiva y cuidada desde su primera visita.
                </p>

                <ul className="mt-6 space-y-3">
                  {PEDIATRIC_TREATMENTS.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-2xl border border-[#13294B]/10 bg-[#FAF9F6] p-4"
                    >
                      <p className="text-sm font-semibold text-[#13294B]">{item.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#13294B]/75">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <TactileWhatsAppCTA
                  href={buildWhatsAppUrl({
                    audience: 'Niños',
                    professional: 'Od. María Sol Cino',
                  })}
                  label="Turno Odontopediatría"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CARRUSEL TÁCTIL DEL EQUIPO (5 INTEGRANTES CON MATRÍCULAS REALES) */}
      <section id="equipo" className="bg-[#E6EEF6]/35 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#15803D]">
              02 • Nuestro Equipo
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#13294B] sm:text-4xl">
              Conocé a quienes te acompañan en cada consulta.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#13294B]/75 sm:text-base">
              Profesionales matriculados y atención personalizada desde que nos escribís hasta el
              seguimiento de tu tratamiento.
            </p>
          </div>

          <HorizontalTeamDeck members={TEAM_MEMBERS} buildHref={buildWhatsAppUrl} />
        </div>
      </section>

      {/* 4. PREPARACIÓN PARA LA PRIMERA CONSULTA + MAPA INTERACTIVO DE LUJÁN */}
      <section id="preparacion" className="border-t border-[#13294B]/10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#15803D]">
              03 • Guía Rápida de Consulta
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#13294B] sm:text-4xl">
              ¿Cómo coordinamos tu primera visita?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {CONSULTATION_GUIDES.map((guide) => (
              <div
                key={guide.step}
                className="flex flex-col justify-between rounded-3xl border border-[#13294B]/12 bg-[#FAF9F6] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-[#15803D]">
                      {guide.step}.
                    </span>
                    <span className="rounded-full bg-[#E6EEF6] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#13294B]">
                      {guide.audience}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#13294B]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#13294B]/75">
                    {guide.description}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <TactileWhatsAppCTA
                    href={buildWhatsAppUrl({ treatment: guide.treatmentQuery })}
                    label={guide.ctaLabel}
                    variant="outline"
                    className="w-full py-2.5 text-xs"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bloque Mapa Interactivo y Contacto en Dean Funes 908 */}
          <div
            id="ubicacion"
            className="mt-12 grid grid-cols-1 gap-6 rounded-3xl border border-[#13294B]/12 bg-[#E6EEF6]/50 p-4 sm:p-6 lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-2 sm:p-4 lg:col-span-5">
              <div>
                <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#15803D]">
                  Ubicación en Luján
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#13294B] sm:text-3xl">
                  {CLINIC_INFO.address}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#13294B]/70">
                  {CLINIC_INFO.city} • CP {CLINIC_INFO.postalCode}
                </p>

                <div className="mt-6 space-y-3 border-t border-[#13294B]/10 pt-5 text-sm">
                  <p className="text-[#13294B]/80">
                    <strong className="font-semibold text-[#13294B]">Teléfono / Turnos:</strong>{' '}
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="font-mono font-medium text-[#13294B] underline decoration-[#13294B]/30 underline-offset-4 hover:text-[#15803D]"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </p>
                  <p className="text-[#13294B]/80">
                    <strong className="font-semibold text-[#13294B]">Instagram:</strong>{' '}
                    <a
                      href={CLINIC_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#13294B] hover:text-[#15803D]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      <span>{CLINIC_INFO.instagramHandle}</span>
                    </a>
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-2.5">
                <TactileWhatsAppCTA
                  href={buildWhatsAppUrl()}
                  label="Escribir por WhatsApp"
                  className="w-full"
                />
                <a
                  href={CLINIC_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#13294B]/20 bg-[#FAF9F6] px-4 py-2.5 text-xs font-medium text-[#13294B] transition-colors hover:border-[#13294B]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#15803D]" />
                  <span>Cómo llegar en Google Maps</span>
                </a>
              </div>
            </div>

            <div className="min-h-[300px] overflow-hidden rounded-2xl border border-[#13294B]/12 bg-[#FAF9F6] lg:col-span-7">
              <iframe
                title="Ubicación Baires Luján - Dean Funes 908"
                src={CLINIC_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[300px] w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}