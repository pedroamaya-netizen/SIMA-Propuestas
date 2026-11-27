import React, { useState } from 'react';
import SimaLockup from './SimaLockup.jsx';

const LOCKUP_VARIANTS = [
  {
    id: 'horizontal',
    title: 'Horizontal',
    spec: 'Principal · Uso preferente en cabeceras y documentos',
    size: 'md',
  },
  {
    id: 'vertical',
    title: 'Vertical',
    spec: 'Centrada · Portadas, señalética y soportes simétricos',
    size: 'md',
  },
  {
    id: 'sintesis',
    title: 'Síntesis',
    spec: 'Sin descriptor · Interfaces compactas y navegación',
    size: 'md',
  },
  {
    id: 'extendida',
    title: 'Extendida',
    spec: 'Con línea divisoria 1px · Formatos panorámicos y pie institucional',
    size: 'sm',
  },
];

export default function Section01Logo({ activeProposal, isSwapping }) {
  const [surface, setSurface] = useState('light');
  const isDark = surface === 'dark';

  return (
    <section
      id="logotipo"
      aria-labelledby="heading-logotipo"
      className="bg-gallery-mist py-16 sm:py-20 lg:py-[90px]"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-6 lg:space-y-8">
        {/* Section Heading + Pill Light/Dark Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[62ch]">
            <h2
              id="heading-logotipo"
              className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold tracking-editorial leading-[1.1] text-ink-primary"
            >
              01 — Arquitectura y Versiones del Logotipo
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] font-normal leading-[1.55] text-ink-secondary">
              Cuatro disposiciones oficiales y dos fondos autorizados. Sobre Azul Institucional (#1A1F53), la tipografía pasa a blanco puro (#FFFFFF) conservando intacto el isotipo original.
            </p>
          </div>

          {/* Pill Toggle Switch (9999px) for Light (#FFFFFF) vs Dark Institutional (#1A1F53) */}
          <div
            role="group"
            aria-label="Alternar fondo autorizado del logotipo"
            className="self-start md:self-auto inline-flex items-center p-1 rounded-pill bg-white border border-gallery-hairline shrink-0"
          >
            <button
              type="button"
              onClick={() => setSurface('light')}
              aria-pressed={!isDark}
              className={`min-h-[36px] px-4 py-1.5 rounded-pill text-[13px] tracking-ui ui-press ${
                !isDark
                  ? 'bg-seniat-blue text-white font-semibold'
                  : 'text-ink-secondary hover:text-ink-primary font-medium'
              }`}
            >
              Fondo Claro · #FFFFFF
            </button>
            <button
              type="button"
              onClick={() => setSurface('dark')}
              aria-pressed={isDark}
              className={`min-h-[36px] px-4 py-1.5 rounded-pill text-[13px] tracking-ui ui-press ${
                isDark
                  ? 'bg-seniat-blue text-white font-semibold'
                  : 'text-ink-secondary hover:text-ink-primary font-medium'
              }`}
            >
              Institucional · #1A1F53
            </button>
          </div>
        </div>

        {/* Main 28px Showcase Card */}
        <div
          data-surface={isDark ? 'dark' : 'light'}
          className={`rounded-gallery border p-8 sm:p-12 lg:p-16 surface-switch ${
            isDark
              ? 'bg-seniat-blue border-seniat-blue text-white'
              : 'bg-white border-gallery-hairline text-ink-primary'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-current/10">
            <span className="text-[13px] font-medium tracking-ui tabular-nums-georama">
              {isDark
                ? 'Aplicación sobre fondo oscuro institucional (#1A1F53)'
                : 'Aplicación principal sobre fondo blanco puro (#FFFFFF)'}
            </span>
            <span
              className={`px-3 py-1 rounded-pill text-[12px] font-medium tabular-nums-georama ${
                isDark
                  ? 'bg-white/10 text-white'
                  : 'bg-gallery-mist text-seniat-blue'
              }`}
            >
              {activeProposal.name} · {activeProposal.fileName}
            </span>
          </div>

          <div className="py-12 sm:py-16 flex items-center justify-center overflow-x-auto">
            <div className="asset-swap" data-swapping={isSwapping}>
              <SimaLockup
                proposal={activeProposal}
                variant="horizontal"
                surface={surface}
                size="lg"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-current/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px]">
            <span className={isDark ? 'text-white/75' : 'text-ink-secondary'}>
              Tipografía: <strong className={isDark ? 'text-white font-semibold' : 'text-ink-primary font-semibold'}>sima</strong> (Georama SemiBold 600, tracking -2%) + descriptor (Georama Light 300).
            </span>
            <span className={`tabular-nums-georama ${isDark ? 'text-white/75' : 'text-ink-secondary'}`}>
              Texto: {isDark ? '#FFFFFF' : '#1A1F53'} · Isotipo: Original intacto
            </span>
          </div>
        </div>

        {/* 4 Official Dispositions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {LOCKUP_VARIANTS.map((item) => (
            <article
              key={item.id}
              data-surface={isDark ? 'dark' : 'light'}
              className={`rounded-gallery border p-7 sm:p-8 flex flex-col justify-between surface-switch ${
                isDark
                  ? 'bg-seniat-blue border-seniat-blue text-white'
                  : 'bg-white border-gallery-hairline text-ink-primary'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[18px] font-semibold tracking-ui">
                  {item.title}
                </h3>
                <span
                  className={`px-3 py-1 rounded-pill text-[11.5px] font-medium ${
                    isDark ? 'bg-white/10 text-white/85' : 'bg-gallery-mist text-ink-secondary'
                  }`}
                >
                  Oficial
                </span>
              </div>

              <div className="my-8 min-h-[152px] flex items-center justify-center px-2 overflow-x-auto">
                <div className="asset-swap" data-swapping={isSwapping}>
                  <SimaLockup
                    proposal={activeProposal}
                    variant={item.id}
                    surface={surface}
                    size={item.size}
                  />
                </div>
              </div>

              <p
                className={`pt-4 border-t border-current/10 text-[13px] font-normal leading-[1.5] ${
                  isDark ? 'text-white/75' : 'text-ink-secondary'
                }`}
              >
                {item.spec}
              </p>
            </article>
          ))}
        </div>

        {/* Minimum Protection Area Diagram "1x" */}
        <div className="rounded-gallery bg-white border border-gallery-hairline p-7 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="max-w-[58ch]">
              <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
                Área de Protección Mínima “1x”
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.55] text-ink-secondary">
                La unidad modular <strong className="font-semibold text-ink-primary">1x</strong> equivale a la altura de la letra “s” de <span className="lowercase font-semibold text-seniat-blue">sima</span>. Ningún texto, borde ni elemento gráfico puede invadir este perímetro.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-[12px] tabular-nums-georama">
              <span className="px-3.5 py-1.5 rounded-pill bg-gallery-mist text-ink-primary font-medium">
                Mín. digital: 110px horizontal · 24px isotipo
              </span>
              <span className="px-3.5 py-1.5 rounded-pill bg-gallery-mist text-ink-primary font-medium">
                Mín. impreso: 32mm horizontal · 10mm isotipo
              </span>
            </div>
          </div>

          {/* Blueprint Clearspace Canvas */}
          <div className="rounded-[20px] border border-seniat-grid blueprint-grid py-12 px-4 sm:px-10 flex items-center justify-center overflow-x-auto">
            <div className="relative inline-flex items-center justify-center p-10 sm:p-14 border border-dashed border-seniat-red bg-seniat-red/[0.03]">
              {/* Top 1x callout */}
              <div
                aria-hidden="true"
                className="absolute top-2 left-1/2 -translate-x-1/2 flex flex-col items-center"
              >
                <span className="px-2 py-0.5 rounded-pill bg-seniat-red text-white text-[11px] font-semibold leading-none tabular-nums-georama">
                  1x
                </span>
              </div>

              {/* Bottom 1x callout */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center"
              >
                <span className="px-2 py-0.5 rounded-pill bg-seniat-red text-white text-[11px] font-semibold leading-none tabular-nums-georama">
                  1x
                </span>
              </div>

              {/* Left 1x callout */}
              <div
                aria-hidden="true"
                className="absolute left-2 top-1/2 -translate-y-1/2"
              >
                <span className="px-2 py-0.5 rounded-pill bg-seniat-red text-white text-[11px] font-semibold leading-none tabular-nums-georama">
                  1x
                </span>
              </div>

              {/* Right 1x callout */}
              <div
                aria-hidden="true"
                className="absolute right-2 top-1/2 -translate-y-1/2"
              >
                <span className="px-2 py-0.5 rounded-pill bg-seniat-red text-white text-[11px] font-semibold leading-none tabular-nums-georama">
                  1x
                </span>
              </div>

              {/* Inner bounding box around lockup */}
              <div className="relative border border-seniat-blue/40 bg-white px-5 py-4 sm:px-7 sm:py-5">
                {/* Corner crosshairs */}
                <span aria-hidden="true" className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-seniat-blue" />
                <span aria-hidden="true" className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-seniat-blue" />
                <span aria-hidden="true" className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-seniat-blue" />
                <span aria-hidden="true" className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-seniat-blue" />

                <div className="asset-swap" data-swapping={isSwapping}>
                  <SimaLockup
                    proposal={activeProposal}
                    variant="horizontal"
                    surface="light"
                    size="md"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
