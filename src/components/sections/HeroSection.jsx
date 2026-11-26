import React from 'react';
import SimaLockup from '../SimaLockup.jsx';
import { IconLink } from '../CustomsIcons.jsx';

export default function HeroSection({ activeProposal, onCopyShareLink }) {
  return (
    <section
      id="portada"
      className="scroll-mt-16 relative overflow-hidden bg-seniat-blue swiss-grid-dark text-white border-b border-seniat-blueDark"
    >
      {/* Institutional tricolor hairline */}
      <div className="grid grid-cols-12 h-1 w-full">
        <div className="col-span-6 bg-seniat-yellow" />
        <div className="col-span-4 bg-seniat-red" />
        <div className="col-span-2 bg-seniat-ochre" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 sm:pt-16 pb-16 sm:pb-20">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-7 border-b border-white/15">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/75">
            <span className="inline-flex items-center gap-2 text-seniat-yellow font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-seniat-yellow" />
              BrandBook Oficial · SENIAT
            </span>
            <span className="text-white/25">/</span>
            <span>Edición Septiembre 2026</span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] px-2.5 py-1 border border-white/20 bg-white/[0.06] text-white/90">
              Activa: {activeProposal.name} ({activeProposal.fileName})
            </span>
            <button
              type="button"
              onClick={() => onCopyShareLink(activeProposal.id)}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 border border-white/20 hover:border-seniat-yellow hover:text-seniat-yellow transition-colors"
              title="Copiar enlace directo a esta propuesta"
            >
              <IconLink className="w-3.5 h-3.5" />
              <span>{activeProposal.queryParam}</span>
            </button>
          </div>
        </div>

        {/* Main Hero Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pt-10 sm:pt-14">
          <div className="lg:col-span-8">
            <div className="mb-9">
              <SimaLockup
                proposal={activeProposal}
                variant="horizontal"
                surface="dark"
                size="hero"
              />
            </div>

            <h1 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.025em] leading-[1.08] text-white">
              Manual de Identidad Visual
            </h1>

            <p className="mt-4 text-[18px] sm:text-[21px] font-light text-white/85 tracking-[-0.005em] max-w-2xl leading-snug">
              “Modernización, automatización y digitalización”
            </p>
          </div>

          {/* Right Quick Chapter Directory Card */}
          <div className="lg:col-span-4 border border-white/15 bg-white/[0.05] backdrop-blur-[2px] p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-yellow mb-3">
              5 Capítulos · Sistema Modular
            </p>
            <ol className="space-y-2 text-[12.5px] text-white/85">
              <li>
                <a href="#cap-01" className="hover:text-seniat-yellow transition-colors flex justify-between">
                  <span>01 · Logotipo y Convivencia</span>
                  <span className="font-mono text-white/45">12 módulos</span>
                </a>
              </li>
              <li>
                <a href="#cap-02" className="hover:text-seniat-yellow transition-colors flex justify-between">
                  <span>02 · Color y Regla 60-30-10</span>
                  <span className="font-mono text-white/45">03 módulos</span>
                </a>
              </li>
              <li>
                <a href="#cap-03" className="hover:text-seniat-yellow transition-colors flex justify-between">
                  <span>03 · Tipografía Georama</span>
                  <span className="font-mono text-white/45">03 módulos</span>
                </a>
              </li>
              <li>
                <a href="#cap-04" className="hover:text-seniat-yellow transition-colors flex justify-between">
                  <span>04 · Fotografía y Recursos</span>
                  <span className="font-mono text-white/45">03 módulos</span>
                </a>
              </li>
              <li>
                <a href="#cap-05" className="hover:text-seniat-yellow transition-colors flex justify-between">
                  <span>05 · Papelería y Aplicaciones</span>
                  <span className="font-mono text-white/45">02 módulos</span>
                </a>
              </li>
            </ol>
          </div>
        </div>
      </div>

      {/* Signature SENIAT Soft Bottom Curve */}
      <div className="relative h-8 sm:h-11 w-full overflow-hidden leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="block w-full h-full">
          <path d="M0,18 C360,72 1080,72 1440,18 L1440,72 L0,72 Z" fill="#FFFFFF" />
          <path
            d="M0,16 C360,70 1080,70 1440,16"
            fill="none"
            stroke="#FFC60A"
            strokeWidth="2.5"
            strokeOpacity="0.85"
          />
        </svg>
      </div>
    </section>
  );
}
