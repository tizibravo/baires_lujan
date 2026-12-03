import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { BasilicaToothMark, TactileWhatsAppCTA } from './ReactBitsPrimitives';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: 'Adultos y Niños', href: '/#areas' },
    { label: 'Equipo', href: '/#equipo' },
    { label: 'Primera Consulta', href: '/#preparacion' },
    { label: 'Ubicación', href: '/#ubicacion' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#13294B]/10 bg-[#FAF9F6]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2.5 text-[#13294B]">
          <BasilicaToothMark className="h-8 w-9 transition-transform duration-200 group-hover:scale-[1.03]" />
          <div className="leading-none">
            <span className="block font-display text-lg font-bold tracking-tight text-[#13294B]">
              {CLINIC_INFO.name}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#13294B]/60">
              {CLINIC_INFO.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#13294B]/75 transition-colors hover:text-[#13294B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#13294B]/75 transition-colors hover:text-[#13294B]"
          >
            <Phone className="h-3.5 w-3.5 text-[#15803D]" />
            <span>{CLINIC_INFO.phoneDisplay}</span>
          </a>
          <TactileWhatsAppCTA
            href={buildWhatsAppUrl()}
            label="Turnos WhatsApp"
            className="px-4 py-2 text-xs"
          />
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#13294B]/12 text-[#13294B] active:scale-[0.96] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#13294B]/10 bg-[#FAF9F6] px-4 pt-3 pb-5 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#13294B] hover:bg-[#E6EEF6]/60"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#13294B]/10 pt-4">
            <TactileWhatsAppCTA
              href={buildWhatsAppUrl()}
              label="Escribir por WhatsApp a Yasmín"
              className="w-full"
            />
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#13294B]/15 py-2.5 font-mono text-xs text-[#13294B]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Llamar al {CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}