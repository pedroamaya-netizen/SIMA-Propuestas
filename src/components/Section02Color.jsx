import React, { useEffect, useRef, useState } from 'react';
import {
  COLOR_PROPORTIONS,
  OFFICIAL_COLORS,
  UI_SEMANTIC_COLORS,
} from '../data/brandData.js';
import { IconCheck, IconCopy } from './CustomsIcons.jsx';

export default function Section02Color({ onCopyColor }) {
  const [copiedId, setCopiedId] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSelectColor = async (color) => {
    await onCopyColor(color);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setCopiedId(color.id);
    timerRef.current = window.setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      id="colores"
      aria-labelledby="heading-colores"
      className="bg-gallery-white py-16 sm:py-20 lg:py-[90px]"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-12 lg:space-y-14">
        {/* Section Heading */}
        <div className="max-w-[64ch]">
          <h2
            id="heading-colores"
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold tracking-editorial leading-[1.1] text-ink-primary"
          >
            02 — Color (Orientado a Pantallas)
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] font-normal leading-[1.55] text-ink-secondary">
            Paleta institucional SENIAT calibrada para entornos RGB/sRGB con valores HEX, RGB, RGBA, HSL, referencia Pantone y ratio de contraste WCAG. Haga clic en cualquier muestra para copiar el HEX.
          </p>
        </div>

        {/* 1. Colores Corporativos SENIAT (7 Large Swatches) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {OFFICIAL_COLORS.map((color) => {
            const isCopied = copiedId === color.id;
            return (
              <button
                key={color.id}
                type="button"
                onClick={() => handleSelectColor(color)}
                data-copied={isCopied ? '' : undefined}
                aria-label={`Copiar ${color.name} ${color.hex}`}
                className="group text-left rounded-gallery border border-gallery-hairline bg-white overflow-hidden flex flex-col gallery-interactive-card"
              >
                {/* Solid Swatch Well */}
                <div
                  className={`relative h-36 w-full p-5 flex flex-col justify-between ${
                    color.needsBorder ? 'border-b border-gallery-hairline' : ''
                  }`}
                  style={{ backgroundColor: color.hex, color: color.onSwatch }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11.5px] font-medium tracking-ui opacity-85">
                      {color.pantone}
                    </span>
                    <span
                      className="inline-flex items-center justify-center w-8 h-8 rounded-pill border border-current/25 shrink-0"
                      aria-hidden="true"
                    >
                      {isCopied ? (
                        <IconCheck className="w-4 h-4" />
                      ) : (
                        <IconCopy className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[22px] font-semibold tracking-editorial tabular-nums-georama leading-none">
                      {color.hex}
                    </span>
                    <span className="text-[11.5px] font-medium opacity-85">
                      {isCopied ? 'Copiado' : 'Copiar'}
                    </span>
                  </div>
                </div>

                {/* Digital Specs & WCAG Contrast */}
                <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <h3 className="text-[16px] font-semibold tracking-ui text-ink-primary">
                      {color.name}
                    </h3>
                    <p className="mt-1 text-[12px] font-medium text-seniat-blue">
                      {color.role}
                    </p>
                    <p className="mt-2 text-[12.5px] font-normal leading-[1.48] text-ink-secondary">
                      {color.usage}
                    </p>
                  </div>

                  <dl className="mt-4 pt-3.5 border-t border-gallery-hairline/70 space-y-1 text-[11.5px] tabular-nums-georama">
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-secondary">RGB</dt>
                      <dd className="text-ink-primary font-medium">{color.rgb}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-secondary">RGBA</dt>
                      <dd className="text-ink-primary font-medium">{color.rgba}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-secondary">HSL</dt>
                      <dd className="text-ink-primary font-medium">{color.hsl}</dd>
                    </div>
                    <div className="flex justify-between gap-2 pt-1 border-t border-gallery-hairline/50">
                      <dt className="text-ink-secondary">WCAG</dt>
                      <dd className="text-seniat-blue font-semibold text-right">{color.wcagLight}</dd>
                    </div>
                  </dl>
                </div>
              </button>
            );
          })}
        </div>

        {/* 2. Proporción de Uso de Color (60-30-10) + Wireframe de Interfaz de Ejemplo */}
        <article className="rounded-gallery bg-gallery-mist border border-gallery-hairline/70 p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Proportional Blocks & Explanation */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
                  Proporción de Uso en Interfaz (60 · 30 · 10)
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-ink-secondary">
                  Equilibrio visual obligatorio para dashboards, portales aduaneros y aplicaciones móviles: amplitud neutra para lectura prolongada, estructura azul institucional y acentos semánticos estrictos.
                </p>
              </div>

              <div
                className="h-5 w-full rounded-pill overflow-hidden flex border border-gallery-hairline bg-white"
                aria-label="Proporción cromática: 60% neutro, 30% Azul Institucional, 10% acentos"
              >
                <div style={{ width: '60%', backgroundColor: '#FFFFFF' }} />
                <div style={{ width: '30%', backgroundColor: '#272F6E' }} />
                <div style={{ width: '5%', backgroundColor: '#FFC60A' }} />
                <div style={{ width: '5%', backgroundColor: '#C12037' }} />
              </div>

              <div className="space-y-3">
                {COLOR_PROPORTIONS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 rounded-2xl bg-white border border-gallery-hairline/70 px-4 py-3 text-[13.5px]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded-pill shrink-0 ${
                          item.border ? 'border border-gallery-hairline' : ''
                        }`}
                        style={{ backgroundColor: item.hex }}
                      />
                      <span className="text-ink-primary font-medium truncate">{item.label}</span>
                    </div>
                    <span className="font-semibold text-seniat-blue tabular-nums-georama shrink-0">
                      {item.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: UI Wireframe Applying 60-30-10 */}
            <div className="lg:col-span-6">
              <div className="rounded-[24px] border border-gallery-hairline bg-white overflow-hidden">
                {/* Browser Top Bar */}
                <div className="px-4 py-2.5 bg-gallery-nav border-b border-gallery-navBorder flex items-center justify-between text-[11px] text-ink-secondary">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-pill bg-gallery-hairline" />
                    <span className="w-2.5 h-2.5 rounded-pill bg-gallery-hairline" />
                    <span className="w-2.5 h-2.5 rounded-pill bg-gallery-hairline" />
                  </div>
                  <span className="tabular-nums-georama">Wireframe UI · Regla 60 / 30 / 10</span>
                  <span className="w-8" aria-hidden="true" />
                </div>

                {/* Simulated App Shell */}
                <div className="grid grid-cols-12 min-h-[250px]">
                  {/* 30% Institutional Blue Sidebar */}
                  <div className="col-span-4 bg-seniat-blue text-white p-4 flex flex-col justify-between">
                    <div>
                      <span className="text-[15px] font-semibold tracking-sima lowercase">sima</span>
                      <div className="mt-4 space-y-2">
                        <div className="px-2.5 py-1.5 rounded-pill bg-white text-seniat-blue text-[11px] font-semibold">
                          Declaraciones
                        </div>
                        <div className="px-2.5 py-1.5 rounded-pill bg-white/10 text-white/80 text-[11px]">
                          Manifiestos
                        </div>
                        <div className="px-2.5 py-1.5 rounded-pill text-white/65 text-[11px]">
                          Inspecciones
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-white/60 tabular-nums-georama">
                      30% · #272F6E
                    </span>
                  </div>

                  {/* 60% Neutral Surface + 10% Accents */}
                  <div className="col-span-8 bg-white p-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12.5px] font-semibold text-ink-primary">
                          Panel Aduanero
                        </span>
                        <span className="px-2.5 py-1 rounded-pill bg-seniat-blue text-white text-[10px] font-semibold">
                          Nueva DUA
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="rounded-2xl bg-gallery-mist border border-gallery-hairline/70 p-3">
                          <span className="block text-[10px] text-ink-secondary">En tránsito</span>
                          <span className="text-[18px] font-bold text-ink-primary tabular-nums-georama">
                            24
                          </span>
                          <span className="mt-1 inline-block px-2 py-0.5 rounded-pill bg-seniat-yellow text-seniat-blue text-[9.5px] font-semibold">
                            Canal amarillo
                          </span>
                        </div>
                        <div className="rounded-2xl bg-gallery-mist border border-gallery-hairline/70 p-3">
                          <span className="block text-[10px] text-ink-secondary">Alertas</span>
                          <span className="text-[18px] font-bold text-ink-primary tabular-nums-georama">
                            03
                          </span>
                          <span className="mt-1 inline-block px-2 py-0.5 rounded-pill bg-seniat-red text-white text-[9.5px] font-semibold">
                            Canal rojo
                          </span>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-gallery-hairline/70 p-3 space-y-1.5">
                        <div className="h-2 w-2/3 rounded-pill bg-gallery-mist" />
                        <div className="h-2 w-1/2 rounded-pill bg-gallery-mist" />
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between text-[10px] text-ink-secondary tabular-nums-georama">
                      <span>60% · Superficie neutra</span>
                      <span className="text-seniat-red font-semibold">10% · Acentos</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* 3. Colores Secundarios y Semánticos (UI States) */}
        <div className="space-y-5">
          <div>
            <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
              Colores Secundarios y Semánticos (Estados UI)
            </h3>
            <p className="mt-1.5 text-[14.5px] text-ink-secondary">
              Tokens funcionales para fondos secundarios, estados hover, validación, advertencias, errores y gráficos operativos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {UI_SEMANTIC_COLORS.map((token) => {
              const isCopied = copiedId === token.id;
              return (
                <button
                  key={token.id}
                  type="button"
                  onClick={() => handleSelectColor(token)}
                  data-copied={isCopied ? '' : undefined}
                  aria-label={`Copiar ${token.name} ${token.hex}`}
                  className="text-left rounded-gallery border border-gallery-hairline bg-white p-5 flex items-start gap-4 gallery-interactive-card"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl shrink-0 flex items-center justify-center ${
                      token.border ? 'border border-gallery-hairline' : ''
                    }`}
                    style={{ backgroundColor: token.hex, color: token.text }}
                    aria-hidden="true"
                  >
                    {isCopied ? (
                      <IconCheck className="w-5 h-5" />
                    ) : (
                      <IconCopy className="w-4 h-4 opacity-85" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-[15px] font-semibold text-ink-primary truncate">
                        {token.name}
                      </h4>
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-pill bg-gallery-mist text-ink-secondary shrink-0">
                        {token.category}
                      </span>
                    </div>

                    <p className="mt-1 text-[12.5px] text-ink-secondary leading-[1.45]">
                      {token.usage}
                    </p>

                    <div className="mt-3 pt-2.5 border-t border-gallery-hairline/70 flex flex-wrap gap-x-3 gap-y-1 text-[11.5px] tabular-nums-georama">
                      <span className="font-semibold text-seniat-blue">
                        {isCopied ? 'Copiado' : token.hex}
                      </span>
                      <span className="text-ink-secondary">RGB {token.rgb}</span>
                      <span className="text-ink-secondary">HSL {token.hsl}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
