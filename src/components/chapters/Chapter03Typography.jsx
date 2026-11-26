import React, { useState } from 'react';
import { GEORAMA_WEIGHTS, TYPE_SCALE } from '../../data/brandData.js';
import { ChapterBanner, SubSectionHeader } from '../ChapterHeader.jsx';

export default function Chapter03Typography() {
  const [sampleText, setSampleText] = useState(
    'Modernización, automatización y digitalización del sistema aduanero'
  );
  const [testerWeight, setTesterWeight] = useState(600);
  const [testerSize, setTesterSize] = useState(34);
  const [testerTracking, setTesterTracking] = useState('-0.02em');
  const [testerDark, setTesterDark] = useState(false);

  return (
    <section className="border-b border-seniat-grid bg-white">
      <ChapterBanner
        id="cap-03"
        number="03"
        title="Tipografía"
        subtitle="Familia institucional única Georama: arquitectura geométrica, precisión digital y legibilidad oficial en todos los soportes."
        accentColor="#1A1F53"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 divide-y divide-seniat-grid">
        {/* ============================================================
            03.1 SISTEMA TIPOGRÁFICO (LÁMINA PANORÁMICA GEORAMA)
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s03-1"
            code="03.1"
            title="Sistema Tipográfico · Georama"
            description="Georama es la fuente exclusiva del ecosistema SIMA. Su construcción sans-serif geométrica aporta claridad técnica en interfaces digitales y autoridad editorial en documentos normativos."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-seniat-grid bg-seniat-grid gap-px">
            {/* Giant Specimen */}
            <div className="lg:col-span-7 bg-seniat-blue text-white p-8 sm:p-10 swiss-grid-dark flex flex-col justify-between min-h-[300px]">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-white/70">
                <span className="text-seniat-yellow font-semibold">Fuente Única Oficial</span>
                <span className="font-mono">Google Fonts · OFL</span>
              </div>

              <div className="my-6">
                <p className="text-[64px] sm:text-[86px] font-semibold tracking-sima leading-[0.95] text-white">
                  Aa Bb Cc
                </p>
                <p className="mt-2 text-[40px] sm:text-[52px] font-light tracking-[0.04em] text-seniat-yellow leading-none">
                  0123456789
                </p>
              </div>

              <div className="pt-4 border-t border-white/15 flex flex-wrap gap-3 text-[11.5px] text-white/80">
                <span>Geométrica Humanista</span>
                <span>·</span>
                <span>Óptica Digital</span>
                <span>·</span>
                <span>Soporte completo ES (Ñ, tildes, símbolos)</span>
              </div>
            </div>

            {/* Official Lockup Typographic Anatomy */}
            <div className="lg:col-span-5 bg-white p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue">
                  Anatomía de Marca SIMA
                </span>
                <div className="mt-6 border-l-2 border-seniat-blue pl-5 py-2">
                  <div className="text-[58px] sm:text-[68px] font-semibold tracking-sima lowercase text-seniat-blue leading-[0.88]">
                    sima
                  </div>
                  <div className="mt-2.5 text-[16px] sm:text-[18px] font-light lowercase text-seniat-blue/80">
                    sistema integrado de manejo aduanero
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-2.5 text-[12px]">
                <div className="p-3 bg-seniat-surface border border-seniat-grid flex items-center justify-between">
                  <span className="font-semibold text-seniat-blue">Logotipo “sima”</span>
                  <span className="font-mono text-seniat-black">SemiBold 600 · -2%</span>
                </div>
                <div className="p-3 bg-seniat-surface border border-seniat-grid flex items-center justify-between">
                  <span className="font-light text-seniat-black">Descriptor oficial</span>
                  <span className="font-mono text-seniat-black">Light 300 · minúsculas</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            03.2 ESPÉCIMEN PRINCIPAL Y SECUNDARIO (PESOS + ALFABETO)
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s03-2"
            code="03.2"
            title="Espécimen Principal y Secundario (Pesos)"
            description="Cascada oficial de pesos y repertorio completo de glifos en español para asegurar coherencia entre marca, interfaz y documentación."
          />

          {/* Full Glyph Sheet */}
          <div className="border border-seniat-grid bg-seniat-surface/50 p-6 sm:p-8 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-seniat-blue">
                  Mayúsculas y Minúsculas (Georama SemiBold 600)
                </span>
                <p className="mt-3 text-[20px] sm:text-[22px] font-semibold tracking-wide text-seniat-black leading-relaxed break-words">
                  A B C D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z
                </p>
                <p className="mt-2 text-[19px] sm:text-[21px] font-normal tracking-wide text-seniat-ink leading-relaxed break-words">
                  a b c d e f g h i j k l m n ñ o p q r s t u v w x y z
                </p>
              </div>
              <div className="md:border-l md:border-seniat-grid md:pl-6">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-seniat-blue">
                  Números, Diacríticos y Glifos Técnicos
                </span>
                <p className="mt-3 text-[20px] sm:text-[22px] font-medium tracking-wider text-seniat-blue leading-relaxed break-words">
                  0 1 2 3 4 5 6 7 8 9 · % # $ € Bs.
                </p>
                <p className="mt-2 text-[18px] font-light tracking-wider text-seniat-muted leading-relaxed break-words">
                  Á É Í Ó Ú Ü · á é í ó ú ü · ¿ ? ¡ ! — / ( ) [ ] : ; “ ”
                </p>
              </div>
            </div>
          </div>

          {/* 5 Official Weights Cascade */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-seniat-grid bg-seniat-grid gap-px">
            {GEORAMA_WEIGHTS.map((w) => (
              <div key={w.weight} className="bg-white p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-seniat-surface border border-seniat-grid text-seniat-blue">
                      {w.tier}
                    </span>
                    <span className="text-[11px] font-mono text-seniat-muted">{w.weight}</span>
                  </div>
                  <p
                    style={{ fontWeight: w.weight }}
                    className="text-[46px] text-seniat-blue leading-none"
                  >
                    Aa
                  </p>
                  <p
                    style={{ fontWeight: w.weight }}
                    className="mt-3 text-[15px] text-seniat-black"
                  >
                    Georama {w.name}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-seniat-grid/80 text-[11.5px] font-light text-seniat-muted leading-snug">
                  {w.usage}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================
            03.3 JERARQUÍA TIPOGRÁFICA (TYPE SCALE) + PROBADOR EN VIVO
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s03-3"
            code="03.3"
            title="Jerarquía Tipográfica (Type Scale) y Probador en Vivo"
            description="Escala normativa de tamaños, pesos, interlineados y tracking para medios digitales e impresos, acompañada de un campo interactivo de pruebas."
          />

          {/* Type Scale Table */}
          <div className="border border-seniat-grid bg-white mb-10">
            <div className="px-6 py-3.5 border-b border-seniat-grid bg-seniat-surface/70 flex items-center justify-between text-[11.5px]">
              <span className="font-semibold uppercase tracking-wider text-seniat-blue">
                Escala Tipográfica Normativa
              </span>
              <span className="font-mono text-seniat-muted">H1 · H2 · Sub · Cuerpo · UI · Caption</span>
            </div>

            <div className="divide-y divide-seniat-grid">
              {TYPE_SCALE.map((item) => (
                <div
                  key={item.role}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-seniat-surface/40 transition-colors"
                >
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-semibold text-seniat-blue">
                        {item.role}
                      </span>
                      <span className="text-[11px] font-mono px-1.5 py-0.5 bg-seniat-surface border border-seniat-grid text-seniat-black">
                        {item.size}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-seniat-muted">
                      {item.weightLabel} · LH {item.leading} · Track {item.tracking}
                    </p>
                  </div>

                  <div className="lg:col-span-9">
                    {item.isButton ? (
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center px-4 py-2 bg-seniat-blue text-white text-[14px] font-medium tracking-[0.01em] rounded-sm">
                          Validar Declaración Aduanera
                        </span>
                        <span className="inline-flex items-center px-4 py-2 bg-white text-seniat-blue border border-seniat-blue text-[14px] font-medium tracking-[0.01em] rounded-sm">
                          Consultar Manifiesto
                        </span>
                      </div>
                    ) : (
                      <p
                        style={{
                          fontSize: `${item.px}px`,
                          fontWeight: item.weight,
                          letterSpacing: item.tracking,
                          lineHeight: item.leading,
                        }}
                        className="text-seniat-black break-words"
                      >
                        {item.sample}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Live Type Tester */}
          <div className="border border-seniat-grid bg-white">
            <div className="px-6 py-4 border-b border-seniat-grid bg-seniat-surface/70 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue">
                  Probador Tipográfico en Vivo
                </span>
                <p className="text-[13px] text-seniat-muted">
                  Escribe o edita directamente para validar titulares, formularios o etiquetas en Georama.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 text-[12px]">
                <div className="inline-flex border border-seniat-grid bg-white rounded-sm p-0.5">
                  {[300, 400, 500, 600, 700].map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setTesterWeight(w)}
                      className={`px-2 py-1 rounded-sm transition-colors ${
                        testerWeight === w
                          ? 'bg-seniat-blue text-white font-semibold'
                          : 'text-seniat-muted hover:text-seniat-black'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>

                <select
                  aria-label="Tracking tipográfico"
                  value={testerTracking}
                  onChange={(e) => setTesterTracking(e.target.value)}
                  className="px-2.5 py-1.5 bg-white border border-seniat-grid text-seniat-black rounded-sm focus:border-seniat-blue focus:outline-none"
                >
                  <option value="-0.02em">Tracking -2% (SIMA)</option>
                  <option value="0em">Tracking 0%</option>
                  <option value="0.02em">Tracking +2%</option>
                </select>

                <label className="inline-flex items-center gap-2 px-2.5 py-1 bg-white border border-seniat-grid rounded-sm">
                  <span className="text-seniat-muted">Tamaño</span>
                  <input
                    type="range"
                    min={12}
                    max={60}
                    value={testerSize}
                    onChange={(e) => setTesterSize(Number(e.target.value))}
                    className="w-20 accent-seniat-blue cursor-pointer"
                  />
                  <span className="font-mono text-seniat-blue w-9 text-right">{testerSize}px</span>
                </label>

                <button
                  type="button"
                  onClick={() => setTesterDark((v) => !v)}
                  className={`px-3 py-1.5 rounded-sm border transition-colors ${
                    testerDark
                      ? 'bg-seniat-blue text-white border-seniat-blue'
                      : 'bg-white text-seniat-black border-seniat-grid hover:border-seniat-blue'
                  }`}
                >
                  {testerDark ? '#1A1F53' : '#FFFFFF'}
                </button>
              </div>
            </div>

            <div
              className={`p-6 sm:p-8 transition-colors duration-200 ${
                testerDark ? 'bg-seniat-blue text-white' : 'bg-white text-seniat-black'
              }`}
            >
              <textarea
                value={sampleText}
                onChange={(e) => setSampleText(e.target.value)}
                rows={3}
                aria-label="Campo editable de prueba Georama"
                style={{
                  fontWeight: testerWeight,
                  fontSize: `${testerSize}px`,
                  letterSpacing: testerTracking,
                  lineHeight: 1.24,
                }}
                className={`w-full resize-none bg-transparent border-0 focus:outline-none focus:ring-0 p-0 ${
                  testerDark ? 'text-white' : 'text-seniat-black'
                }`}
              />
              <div
                className={`mt-4 pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-[11.5px] ${
                  testerDark
                    ? 'border-white/15 text-white/65'
                    : 'border-seniat-grid text-seniat-muted'
                }`}
              >
                <span>
                  Georama {testerWeight} · {testerSize}px · Tracking {testerTracking}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSampleText('sima — sistema integrado de manejo aduanero');
                      setTesterWeight(600);
                      setTesterSize(38);
                      setTesterTracking('-0.02em');
                    }}
                    className="underline underline-offset-2 hover:opacity-100 opacity-80"
                  >
                    Preset SIMA
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSampleText(
                        'Modernización, automatización y digitalización del sistema aduanero'
                      );
                      setTesterWeight(600);
                      setTesterSize(34);
                      setTesterTracking('-0.02em');
                    }}
                    className="underline underline-offset-2 hover:opacity-100 opacity-80"
                  >
                    Restablecer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
