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
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-8 lg:space-y-10">
        {/* Section Heading */}
        <div className="max-w-[64ch]">
          <h2
            id="heading-tipografia"
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold tracking-editorial leading-[1.1] text-ink-primary"
          >
            03 — Tipografía (Georama Digital)
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] font-normal leading-[1.55] text-ink-secondary">
            Georama es la familia tipográfica oficial de SIMA en todos los entornos digitales. Diseñada para máxima claridad en pantallas de alta densidad, tablas operativas y lectura prolongada.
          </p>
        </div>

        {/* 1. SISTEMA TIPOGRÁFICO (Panoramic Specimen Card) */}
        <article className="rounded-gallery bg-white border border-gallery-hairline p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Large Panoramic Specimen */}
            <div className="lg:col-span-6">
              <div className="rounded-[22px] bg-gallery-mist border border-gallery-hairline/70 p-7 sm:p-9">
                <span className="block text-[52px] sm:text-[72px] font-semibold tracking-display leading-[0.98] text-seniat-blue tabular-nums-georama">
                  Aa Bb Cc
                </span>
                <span className="mt-2 block text-[36px] sm:text-[48px] font-light tracking-editorial leading-none text-ink-primary tabular-nums-georama">
                  1234567890
                </span>
                <div className="mt-6 pt-5 border-t border-gallery-hairline flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                  <span className="font-semibold text-seniat-blue">Georama · Google Fonts</span>
                  <span className="text-ink-secondary tabular-nums-georama">Pesos 300 · 400 · 500 · 600 · 700</span>
                </div>
              </div>
            </div>

            {/* Legibility Justification & Pairing */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
                  Combinación y Legibilidad en Pantalla
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink-secondary">
                  Su geometría humanista con amplia altura de “x” y trazos abiertos evita el cierre óptico en tamaños pequeños (12px–14px), garantizando precisión en códigos de contenedores, números de DUA y formularios extensos.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-[20px] bg-gallery-mist p-5">
                  <span className="block text-[28px] font-semibold tracking-sima lowercase text-seniat-blue leading-none">
                    sima
                  </span>
                  <p className="mt-2.5 text-[13px] font-semibold text-ink-primary">
                    SemiBold 600 · Titulares y Marca
                  </p>
                  <p className="mt-1 text-[12.5px] text-ink-secondary leading-[1.45]">
                    Presencia institucional firme en encabezados y logotipo con tracking -2%.
                  </p>
                </div>

                <div className="rounded-[20px] bg-gallery-mist p-5">
                  <span className="block text-[20px] font-light lowercase text-seniat-blue leading-snug">
                    lectura clara
                  </span>
                  <p className="mt-2.5 text-[13px] font-semibold text-ink-primary">
                    Light 300 / Regular 400 · Cuerpo
                  </p>
                  <p className="mt-1 text-[12.5px] text-ink-secondary leading-[1.45]">
                    Descanso visual en descriptores, tablas aduaneras y flujos operativos largos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* 2. ESPÉCIMEN PRINCIPAL Y SECUNDARIO (Alphabet, Glyphs, Weights, Fallbacks, Line-Heights) */}
        <article className="rounded-gallery bg-white border border-gallery-hairline p-7 sm:p-10 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-gallery-hairline">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-editorial text-ink-primary">
                Alfabeto Completo, Números y Glifos
              </h3>
              <div className="rounded-[20px] bg-gallery-mist p-5 sm:p-6 space-y-3 text-ink-primary tabular-nums-georama">
                <p className="text-[19px] sm:text-[22px] font-semibold tracking-editorial leading-snug break-words">
                  A B C D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z
                </p>
                <p className="text-[18px] sm:text-[20px] font-normal leading-snug break-words">
                  a b c d e f g h i j k l m n ñ o p q r s t u v w x y z · á é í ó ú ü
                </p>
                <p className="text-[17px] sm:text-[19px] font-light text-seniat-blue leading-snug break-words">
                  0 1 2 3 4 5 6 7 8 9 · # % &amp; $ € @ / — ( ) [ ] « » ¡ ! ¿ ? + − =
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="rounded-[20px] bg-gallery-mist p-5">
                <p className="text-[12.5px] font-semibold text-seniat-blue">
                  Web Safe Fallback Stack
                </p>
                <p className="mt-2 text-[13px] font-medium text-ink-primary break-words leading-relaxed">
                  &quot;Georama&quot;, system-ui, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif
                </p>
                <p className="mt-1.5 text-[12px] text-ink-secondary">
                  Si la red restringe Google Fonts, el sistema degrada a la sans-serif nativa sin saltos de diseño.
                </p>
              </div>

              <div className="rounded-[20px] bg-gallery-mist p-5">
                <p className="text-[12.5px] font-semibold text-seniat-blue">
                  Interlineados Recomendados
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2 text-[12.5px] tabular-nums-georama">
                  <span>Display / H1: <strong className="text-ink-primary">1.05–1.10</strong></span>
                  <span>Títulos H2: <strong className="text-ink-primary">1.18–1.25</strong></span>
                  <span>Cuerpo UI: <strong className="text-ink-primary">1.55–1.60</strong></span>
                  <span>Botones: <strong className="text-ink-primary">1.20</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Weight Cascade (300 to 700) */}
          <div className="space-y-3">
            <h4 className="text-[16px] font-semibold text-ink-primary tracking-ui">
              Cascada de Pesos Oficiales (300 – 700)
            </h4>
            <div className="divide-y divide-gallery-hairline/70 border border-gallery-hairline/70 rounded-[20px] overflow-hidden">
              {GEORAMA_WEIGHTS.map((item) => (
                <div
                  key={item.weight}
                  className="px-5 py-4 bg-white grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
                >
                  <div className="md:col-span-3 flex items-center gap-2 text-[13px] tabular-nums-georama">
                    <span className="px-2.5 py-0.5 rounded-pill bg-gallery-mist font-semibold text-seniat-blue">
                      {item.weight}
                    </span>
                    <span className="font-semibold text-ink-primary">{item.name}</span>
                    <span className="text-ink-secondary">· LH {item.leading}</span>
                  </div>
                  <div className="md:col-span-5">
                    <p
                      className="text-[19px] sm:text-[21px] text-ink-primary tracking-ui leading-snug"
                      style={{ fontWeight: item.weight }}
                    >
                      {item.sample}
                    </p>
                  </div>
                  <div className="md:col-span-4 text-[12.5px] text-ink-secondary">
                    {item.role}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* 3. JERARQUÍA TIPOGRÁFICA (Responsive Type Scale Table) */}
        <article className="rounded-gallery bg-white border border-gallery-hairline overflow-hidden">
          <div className="px-7 sm:px-9 py-6 border-b border-gallery-hairline flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 id="type-scale-caption" className="text-[20px] sm:text-[22px] font-semibold tracking-editorial text-ink-primary">
                Jerarquía Tipográfica (Type Scale)
              </h3>
              <p className="mt-1 text-[13.5px] text-ink-secondary">
                Escala digital completa en px y rem con interlineado y tracking calibrados.
              </p>
            </div>
            <span className="text-[12.5px] text-ink-secondary tabular-nums-georama">
              Base 1rem = 16px
            </span>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="type-scale-caption"
            className="sima-table-wrapper"
          >
            <table className="sima-data-table text-left">
              <caption className="sr-only">
                Escala tipográfica digital de Georama: roles, pesos, tamaños en px y rem, interlineado y tracking
              </caption>
              <thead>
                <tr className="border-b border-gallery-hairline text-[12px] font-semibold text-ink-primary">
                  <th scope="col" className="py-3.5 px-6 border-b border-gallery-hairline">Nivel</th>
                  <th scope="col" className="py-3.5 px-4 border-b border-gallery-hairline">Fuente / Peso</th>
                  <th scope="col" className="py-3.5 px-4 border-b border-gallery-hairline">Tamaño</th>
                  <th scope="col" className="py-3.5 px-4 border-b border-gallery-hairline">LH / Tracking</th>
                  <th scope="col" className="py-3.5 px-6 border-b border-gallery-hairline">Muestra en Vivo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gallery-hairline/70">
                {TYPE_SCALE.map((row) => (
                  <tr key={row.role}>
                    <th scope="row" className="py-5 px-6 text-[14px] font-semibold text-seniat-blue whitespace-nowrap">
                      {row.role}
                    </th>
                    <td data-label="Fuente / Peso" className="py-5 px-4 text-[12.5px] text-ink-secondary whitespace-nowrap">
                      {row.weightLabel}
                    </td>
                    <td data-label="Tamaño" className="py-5 px-4 text-[12.5px] font-medium text-ink-primary tabular-nums-georama whitespace-nowrap">
                      {row.sizeLabel}
                    </td>
                    <td data-label="LH / Tracking" className="py-5 px-4 text-[12.5px] text-ink-secondary tabular-nums-georama whitespace-nowrap">
                      {row.lineHeight} · {row.tracking}
                    </td>
                    <td data-label="Muestra" data-stacked="true" className="py-5 px-6 min-w-[260px]">
                      {row.isPill ? (
                        <span
                          className="inline-flex items-center px-5 py-2.5 rounded-pill bg-seniat-blue text-white"
                          style={{
                            fontSize: `${row.px}px`,
                            fontWeight: row.weight,
                            lineHeight: row.lineHeight,
                            letterSpacing: row.tracking,
                          }}
                        >
                          {row.sample}
                        </span>
                      ) : (
                        <p
                          className="text-ink-primary break-words"
                          style={{
                            fontSize: `${row.px}px`,
                            fontWeight: row.weight,
                            lineHeight: row.lineHeight,
                            letterSpacing: row.tracking,
                          }}
                        >
                          {row.sample}
                        </p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* 4. PROBADOR INTERACTIVO EN TIEMPO REAL */}
        <article className="rounded-gallery bg-white border border-gallery-hairline p-7 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gallery-hairline">
            <div>
              <h3 className="text-[20px] font-semibold tracking-editorial text-ink-primary">
                Probador Interactivo en Tiempo Real
              </h3>
              <p className="mt-1 text-[13.5px] text-ink-secondary">
                Pruebe titulares, etiquetas de aduana o descriptores ajustando peso, tamaño y tracking.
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
                    : 'text-ink-primary/80 font-medium'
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
                    : 'text-ink-primary/80 font-medium'
                }`}
              >
                #1A1F53
              </button>
            </div>
          </div>

          {/* Controls */}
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

          {/* Live Preview */}
          <div
            data-surface={darkPreview ? 'dark' : 'light'}
            className={`mt-2 min-h-[160px] rounded-[20px] border p-7 sm:p-9 flex items-center surface-switch overflow-hidden ${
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
        </article>
      </div>
    </section>
  );
}
