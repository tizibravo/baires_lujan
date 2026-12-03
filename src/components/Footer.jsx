import React from 'react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { BasilicaToothMark, TactileWhatsAppCTA } from './ReactBitsPrimitives';
import { InstagramIcon } from './Icons';

export function Footer() {
  return (
    <>
      <footer className="border-t border-[#13294B]/10 bg-[#E6EEF6]/60 pb-24 md:pb-10">
        <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <BasilicaToothMark className="h-8 w-9 text-[#13294B]" />
              <div>
                <p className="font-display text-lg font-bold text-[#13294B]">{CLINIC_INFO.name}</p>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#13294B]/65">
                  {CLINIC_INFO.tagline} • {CLINIC_INFO.fullAddress}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#13294B]/15 bg-[#FAF9F6] px-3.5 py-2 text-xs font-medium text-[#13294B] transition-colors hover:border-[#13294B]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>{CLINIC_INFO.instagramHandle}</span>
              </a>
              <a
                href={CLINIC_INFO.phoneHref}
                className="font-mono text-xs font-medium text-[#13294B] hover:text-[#15803D]"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-[#13294B]/10 pt-5 text-xs text-[#13294B]/60">
            <p>
              © {new Date().getFullYear()} {CLINIC_INFO.name} — {CLINIC_INFO.tagline}. Luján,
              Provincia de Buenos Aires.
            </p>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#13294B]/12 bg-[#FAF9F6]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <TactileWhatsAppCTA
          href={buildWhatsAppUrl()}
          label={`Pedir turno • ${CLINIC_INFO.phoneDisplay}`}
          className="w-full py-2.5"
        />
      </div>
    </>
  );
}