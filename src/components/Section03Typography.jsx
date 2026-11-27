import React, { useState } from 'react';
import { GEORAMA_WEIGHTS, TYPE_SCALE } from '../data/brandData.js';

const TRACKING_PRESETS = [
  { label: '-2%', value: '-0.02em' },
  { label: '0%', value: '0em' },
  { label: '+2%', value: '0.02em' },
];

export default function Section03Typography() {
  const [sampleText, setSampleText] = useState(
    'sima — sistema integrado de manejo aduanero'
  );
  const [weight, setWeight] = useState(600);
  const [fontSize, setFontSize] = useState(34);
  const [tracking, setTracking] = useState('-0.02em');
  const [darkPreview, setDarkPreview] = useState(false);

  return (
    <section
      id="tipografia"
      aria-labelledby="heading-tipografia"
      className="bg-gallery-mist py-16 sm:py-20 lg:py-[90px]"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-6 lg:space-y-8">
        {/* Section Heading */}
        <div className="max-w-[62ch]">
          <h2
            id="heading-tipografia"
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold tracking-editorial leading-[1.1] text-ink-primary"
          >
            03 — Sistema Tipográfico Georama
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] font-normal leading-[1.55] text-ink-secondary">
            Georama es la única familia tipográfica autorizada en todos los soportes digitales e impresos de SIMA (pesos 300 a 700).
          </p>
        </div>

        {/* Official Pairing + 5 Weights Specimen Card */}
        <div className="rounded-gallery bg-white border border-gallery-hairline p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-8 border-b border-gallery-hairline">
            <div className="lg:col-span-5">
              <p className="text-[12.5px] font-medium text-ink-secondary mb-3">
                Combinación oficial de identidad
              </p>
              <div className="flex flex-col items-start">
                <span className="text-[52px] sm:text-[64px] font-semibold tracking-sima lowercase leading-[0.9] text-seniat-blue">
                  sima
                </span>
                <span className="mt-2.5 text-[15px] sm:text-[16px] font-light lowercase tracking-[0.005em] text-seniat-blue/80">
                  sistema integrado de manejo aduanero
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-[20px] bg-gallery-mist p-5">
                <p className="text-[13px] font-semibold text-seniat-blue">
                  Palabra de marca “sima”
                </p>
                <p className="mt-1 text-[13.5px] text-ink-secondary leading-[1.5]">
                  Georama SemiBold (600), minúsculas estrictas, tracking ajustado en <span className="tabular-nums-georama font-medium text-ink-primary">-2% (-0.02em)</span>.
                </p>
              </div>
              <div className="rounded-[20px] bg-gallery-mist p-5">
                <p className="text-[13px] font-semibold text-seniat-blue">
                  Descriptor institucional
                </p>
                <p className="mt-1 text-[13.5px] text-ink-secondary leading-[1.5]">
                  Georama Light (300), minúsculas, lectura abierta para equilibrar el peso del logotipo.
                </p>
              </div>
            </div>
          </div>

          {/* 5 Authorized Weights */}
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {GEORAMA_WEIGHTS.map((item) => (
              <div key={item.weight} className="flex flex-col justify-between">
                <div>
                  <span
                    className="block text-[38px] leading-none text-ink-primary tracking-editorial"
                    style={{ fontWeight: item.weight }}
                  >
                    Aa
                  </span>
                  <p className="mt-3 text-[14px] font-semibold text-ink-primary tabular-nums-georama">
                    {item.name} · {item.weight}
                  </p>
                  <p className="mt-1 text-[12.5px] text-ink-secondary leading-[1.45]">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hierarchical Type Scale (38px, 28px, 18px, 14px, 12px) */}
        <div className="rounded-gallery bg-white border border-gallery-hairline overflow-hidden">
          <div className="px-7 sm:px-10 py-6 border-b border-gallery-hairline flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[20px] font-semibold tracking-editorial text-ink-primary">
              Escala Jerárquica Oficial
            </h3>
            <span className="text-[13px] text-ink-secondary tabular-nums-georama">
              38px · 28px · 18px · 14px · 12px
            </span>
          </div>

          <div className="divide-y divide-gallery-hairline">
            {TYPE_SCALE.map((row) => (
              <div
                key={row.role}
                className="px-7 sm:px-10 py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-baseline"
              >
                <div className="lg:col-span-3 flex flex-wrap lg:flex-col gap-x-3 gap-y-0.5">
                  <span className="text-[14px] font-semibold text-seniat-blue">
                    {row.role}
                  </span>
                  <span className="text-[12.5px] text-ink-secondary tabular-nums-georama">
                    {row.sizeLabel} · {row.weightLabel}
                  </span>
                </div>

                <div className="lg:col-span-9 min-w-0">
                  <p
                    className="text-ink-primary break-words"
                    style={{
                      fontSize: `${row.sizePx}px`,
                      fontWeight: row.weight,
                      letterSpacing: row.tracking,
                      lineHeight: row.leading,
                    }}
                  >
                    {row.sample}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-Time Interactive Typography Tester */}
        <div className="rounded-gallery bg-white border border-gallery-hairline p-7 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gallery-hairline">
            <div>
              <h3 className="text-[20px] font-semibold tracking-editorial text-ink-primary">
                Probador Interactivo Georama
              </h3>
              <p className="mt-1 text-[13.5px] text-ink-secondary">
                Escriba y ajuste peso, tamaño y tracking en tiempo real.
              </p>
            </div>

            <div
              role="group"
              aria-label="Fondo del probador tipográfico"
              className="self-start sm:self-auto inline-flex p-1 rounded-pill bg-gallery-mist border border-gallery-hairline"
            >
              <button
                type="button"
                onClick={() => setDarkPreview(false)}
                aria-pressed={!darkPreview}
                className={`min-h-[34px] px-3.5 py-1 rounded-pill text-[12.5px] ui-press ${
                  !darkPreview
                    ? 'bg-seniat-blue text-white font-semibold'
                    : 'text-ink-secondary font-medium'
                }`}
              >
                Claro
              </button>
              <button
                type="button"
                onClick={() => setDarkPreview(true)}
                aria-pressed={darkPreview}
                className={`min-h-[34px] px-3.5 py-1 rounded-pill text-[12.5px] ui-press ${
                  darkPreview
                    ? 'bg-seniat-blue text-white font-semibold'
                    : 'text-ink-secondary font-medium'
                }`}
              >
                #1A1F53
              </button>
            </div>
          </div>

          {/* Controls Row */}
          <div className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <div className="lg:col-span-5">
              <label
                htmlFor="georama-tester-input"
                className="block text-[12.5px] font-medium text-ink-secondary mb-2"
              >
                Texto de prueba
              </label>
              <input
                id="georama-tester-input"
                type="text"
                value={sampleText}
                onChange={(e) => setSampleText(e.target.value)}
                placeholder="Escriba un titular o descriptor..."
                className="w-full min-h-[42px] px-4 py-2 rounded-pill bg-gallery-mist border border-gallery-hairline text-[14px] text-ink-primary placeholder:text-ink-secondary focus:border-seniat-blue focus:bg-white surface-switch"
              />
            </div>

            <div className="lg:col-span-3">
              <span className="block text-[12.5px] font-medium text-ink-secondary mb-2">
                Peso ({weight})
              </span>
              <div className="inline-flex flex-wrap gap-1 p-1 rounded-pill bg-gallery-mist border border-gallery-hairline">
                {[300, 400, 500, 600, 700].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWeight(w)}
                    aria-pressed={weight === w}
                    className={`min-h-[34px] px-2.5 py-1 rounded-pill text-[12px] tabular-nums-georama ui-press ${
                      weight === w
                        ? 'bg-seniat-blue text-white font-semibold'
                        : 'text-ink-primary/80 hover:text-ink-primary font-medium'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="georama-size-slider"
                className="flex items-center justify-between text-[12.5px] font-medium text-ink-secondary mb-2.5 tabular-nums-georama"
              >
                <span>Tamaño</span>
                <span className="text-ink-primary font-semibold">{fontSize}px</span>
              </label>
              <input
                id="georama-size-slider"
                type="range"
                min="14"
                max="64"
                step="1"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full sima-slider"
              />
            </div>

            <div className="lg:col-span-2">
              <span className="block text-[12.5px] font-medium text-ink-secondary mb-2">
                Tracking
              </span>
              <div className="inline-flex gap-1 p-1 rounded-pill bg-gallery-mist border border-gallery-hairline">
                {TRACKING_PRESETS.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setTracking(preset.value)}
                    aria-pressed={tracking === preset.value}
                    className={`min-h-[34px] px-2.5 py-1 rounded-pill text-[12px] tabular-nums-georama ui-press ${
                      tracking === preset.value
                        ? 'bg-seniat-blue text-white font-semibold'
                        : 'text-ink-primary/80 hover:text-ink-primary font-medium'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Preview Surface */}
          <div
            data-surface={darkPreview ? 'dark' : 'light'}
            className={`mt-2 min-h-[168px] rounded-[20px] border p-7 sm:p-9 flex items-center surface-switch overflow-hidden ${
              darkPreview
                ? 'bg-seniat-blue border-seniat-blue text-white'
                : 'bg-gallery-mist border-gallery-hairline/70 text-ink-primary'
            }`}
          >
            <p
              className="w-full break-words leading-[1.18]"
              style={{
                fontSize: `${fontSize}px`,
                fontWeight: weight,
                letterSpacing: tracking,
              }}
            >
              {sampleText.trim() ? sampleText : 'sima — sistema integrado de manejo aduanero'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
