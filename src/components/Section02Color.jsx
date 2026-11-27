import React, { useEffect, useRef, useState } from 'react';
import { COLOR_PROPORTIONS, OFFICIAL_COLORS } from '../data/brandData.js';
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
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-[62ch] mb-10 lg:mb-12">
          <h2
            id="heading-colores"
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold tracking-editorial leading-[1.1] text-ink-primary"
          >
            02 — Paleta de Colores Institucional
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] font-normal leading-[1.55] text-ink-secondary">
            Sistema cromático oficial del manual SENIAT. Haga clic en cualquier muestra para copiar su código HEX al portapapeles.
          </p>
        </div>

        {/* 7 Large Flat Swatch Cards (28px, shadowless) */}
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
                {/* Solid Color Swatch Well */}
                <div
                  className={`relative h-36 sm:h-40 w-full p-5 flex flex-col justify-between ${
                    color.needsBorder ? 'border-b border-gallery-hairline' : ''
                  }`}
                  style={{ backgroundColor: color.hex, color: color.onSwatch }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11.5px] font-medium tracking-ui opacity-85">
                      {color.pantone}
                    </span>
                    <span
                      className="inline-flex items-center justify-center w-8 h-8 rounded-pill border border-current/20 shrink-0"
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

                {/* Metadata Footer */}
                <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <h3 className="text-[16px] font-semibold tracking-ui text-ink-primary">
                      {color.name}
                    </h3>
                    <p className="mt-1 text-[12.5px] font-medium text-seniat-blue">
                      {color.role}
                    </p>
                    <p className="mt-2 text-[13px] font-normal leading-[1.5] text-ink-secondary">
                      {color.usage}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gallery-hairline/70 flex items-center justify-between gap-2 text-[11.5px] text-ink-secondary tabular-nums-georama">
                    <span>RGB {color.rgb}</span>
                    <span>CMYK {color.cmyk}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* 60-30-10 Proportion Strip */}
        <div className="mt-8 rounded-gallery bg-gallery-mist border border-gallery-hairline/70 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h3 className="text-[17px] font-semibold tracking-ui text-ink-primary">
              Proporción de Uso Recomendada (60 · 30 · 10)
            </h3>
            <span className="text-[13px] text-ink-secondary">
              Predominio de superficies claras con acento institucional preciso
            </span>
          </div>

          <div
            className="h-4 w-full rounded-pill overflow-hidden flex border border-gallery-hairline bg-white"
            aria-label="Proporción cromática: 60% blanco, 30% azul institucional, 10% acentos tricolor"
          >
            <div style={{ width: '60%', backgroundColor: '#FFFFFF' }} />
            <div style={{ width: '30%', backgroundColor: '#1A1F53' }} />
            <div style={{ width: '5%', backgroundColor: '#FFC60A' }} />
            <div style={{ width: '5%', backgroundColor: '#C12037' }} />
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
            {COLOR_PROPORTIONS.map((item) => (
              <div key={item.label} className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 rounded-pill shrink-0 ${
                    item.border ? 'border border-gallery-hairline' : ''
                  }`}
                  style={{ backgroundColor: item.hex }}
                />
                <span className="font-semibold text-ink-primary tabular-nums-georama">
                  {item.pct}%
                </span>
                <span className="text-ink-secondary">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
