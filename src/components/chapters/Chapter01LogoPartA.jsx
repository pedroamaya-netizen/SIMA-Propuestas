import React, { useState } from 'react';
import { PROPOSALS } from '../../data/brandData.js';
import { ChapterBanner, SubSectionHeader } from '../ChapterHeader.jsx';
import IsotipoAsset from '../IsotipoAsset.jsx';
import SimaLockup from '../SimaLockup.jsx';
import { IconCheck, IconClose, IconLink } from '../CustomsIcons.jsx';

const LOCKUP_VARIANTS = [
  { id: 'isotipo', label: 'Isotipo aislado', size: 'sm' },
  { id: 'horizontal', label: 'Principal Horizontal', size: 'sm' },
  { id: 'vertical', label: 'Principal Vertical', size: 'sm' },
  { id: 'sintesis', label: 'Síntesis Horizontal', size: 'sm' },
  { id: 'sintesis-vertical', label: 'Síntesis Vertical', size: 'sm' },
  { id: 'extendida', label: 'Extendido (1px)', size: 'xs' },
];

export default function Chapter01LogoPartA({
  activeProposal,
  selectedOption,
  onSelectOption,
  onCopyShareLink,
}) {
  const [showConstructionGrid, setShowConstructionGrid] = useState(true);
  const [clearspaceMode, setClearspaceMode] = useState('horizontal'); // 'horizontal' | 'vertical'
  const [clearspaceSurface, setClearspaceSurface] = useState('light'); // 'light' | 'dark'

  return (
    <section className="border-b border-seniat-grid bg-white">
      <ChapterBanner
        id="cap-01"
        number="01"
        title="Logotipo"
        subtitle="Sistema de identidad principal de SIMA, construcción geométrica isométrica, convivencia cromática (Recurso 4) y lineamientos de ejecución."
        accentColor="#1A1F53"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 divide-y divide-seniat-grid">
        {/* ============================================================
            01.1 SELECTOR PREVIO
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s01-1"
            code="01.1"
            title="Selector Previo de Propuestas"
            description="Comparativa limpia de los 3 isotipos originales sin alterar. Selecciona cualquiera para actualizar todo el BrandBook y el enlace compartible (?opcion=1, 2 o 3)."
            rightSlot={
              <button
                type="button"
                onClick={() => onCopyShareLink(selectedOption)}
                className="inline-flex items-center gap-2 px-4 py-2 text-[12.5px] font-medium text-seniat-blue bg-white border border-seniat-grid hover:border-seniat-blue hover:bg-seniat-surface transition-colors rounded-sm"
              >
                <IconLink className="w-3.5 h-3.5" />
                <span>Copiar enlace (?opcion={selectedOption})</span>
              </button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 border border-seniat-grid bg-seniat-grid gap-px">
            {PROPOSALS.map((proposal) => {
              const isActive = selectedOption === proposal.id;
              return (
                <div
                  key={proposal.id}
                  onClick={() => onSelectOption(proposal.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectOption(proposal.id);
                    }
                  }}
                  aria-pressed={isActive}
                  className={`group flex flex-col bg-white transition-all cursor-pointer focus:outline-none ${
                    isActive ? 'ring-2 ring-inset ring-seniat-blue z-10' : 'hover:bg-seniat-surface/40'
                  }`}
                >
                  <div
                    className={`h-1 w-full transition-colors ${
                      isActive ? 'bg-seniat-blue' : 'bg-transparent group-hover:bg-seniat-grid'
                    }`}
                  />

                  <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-seniat-grid/80">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-sm ${
                          isActive
                            ? 'bg-seniat-blue text-white'
                            : 'bg-seniat-surface text-seniat-muted border border-seniat-grid'
                        }`}
                      >
                        {proposal.code}
                      </span>
                      <span className="text-[14px] font-semibold text-seniat-black">
                        {proposal.name}
                      </span>
                    </div>

                    {isActive ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-seniat-blue bg-seniat-yellow/40 px-2.5 py-0.5 rounded-full">
                        <IconCheck className="w-3 h-3" />
                        Activa
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-seniat-muted group-hover:text-seniat-blue">
                        Activar →
                      </span>
                    )}
                  </div>

                  {/* Pure untouched asset */}
                  <div className="swiss-grid-bg relative flex items-center justify-center h-52 sm:h-60 p-8">
                    <span className="absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-seniat-blue/25" />
                    <span className="absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-seniat-blue/25" />
                    <span className="absolute bottom-3 left-3 w-2.5 h-2.5 border-b border-l border-seniat-blue/25" />
                    <span className="absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-seniat-blue/25" />

                    <IsotipoAsset
                      proposal={proposal}
                      surface="light"
                      showFormatBadge
                      className="w-36 h-36 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="px-5 py-3.5 border-t border-seniat-grid bg-white flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-semibold text-seniat-black truncate">
                        {proposal.fileName}
                      </p>
                      <p className="text-[11px] font-light text-seniat-muted truncate">
                        {proposal.morphologyNote}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectOption(proposal.id);
                        onCopyShareLink(proposal.id);
                      }}
                      title={`Copiar enlace directo (${proposal.queryParam})`}
                      className="p-2 rounded-sm border border-seniat-grid text-seniat-muted hover:text-seniat-blue hover:border-seniat-blue transition-colors shrink-0"
                    >
                      <IconLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            01.2 CONCEPTO DE MARCA
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s01-2"
            code="01.2"
            title="Concepto de Marca"
            description="Síntesis morfológica y pilares estratégicos que fundamentan la identidad visual de SIMA como plataforma aduanera digital del SENIAT."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-seniat-grid bg-seniat-grid gap-px">
            {/* Left Column: Minimalist Morphological Diagram */}
            <div className="lg:col-span-6 bg-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue">
                  Diagrama Morfológico · {activeProposal.name}
                </span>
                <p className="mt-1 text-[12.5px] text-seniat-muted">
                  {activeProposal.morphologyNote}
                </p>
              </div>

              {/* 3 Abstract Conceptual Primitives -> Active Original Isotipo */}
              <div className="my-7 grid grid-cols-1 sm:grid-cols-11 gap-3 items-center">
                {/* 3 Geometric Concept Steps */}
                <div className="sm:col-span-6 space-y-2.5">
                  <div className="flex items-center gap-3 p-3 border border-seniat-grid bg-seniat-surface/50">
                    <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0 text-seniat-blue" fill="none">
                      <polygon points="20,4 35,12.5 20,21 5,12.5" stroke="currentColor" strokeWidth="1.5" fill="#FFC60A" fillOpacity="0.28" />
                      <polyline points="5,20 20,28.5 35,20" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 2" />
                      <polyline points="5,27.5 20,36 35,27.5" stroke="#C12037" strokeWidth="1.5" />
                    </svg>
                    <div>
                      <p className="text-[12.5px] font-semibold text-seniat-black">Capas Modulares</p>
                      <p className="text-[11px] font-light text-seniat-muted">
                        Trazabilidad por estratos: carga, declaración y despacho.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 border border-seniat-grid bg-seniat-surface/50">
                    <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0 text-seniat-blue" fill="none">
                      <path d="M8 20h24" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M25 13l7 7-7 7" stroke="#C12037" strokeWidth="1.5" />
                      <circle cx="12" cy="20" r="3" fill="#FFC60A" stroke="currentColor" strokeWidth="1.3" />
                      <path d="M8 11h14M8 29h14" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.35" />
                    </svg>
                    <div>
                      <p className="text-[12.5px] font-semibold text-seniat-black">Movimiento Digital</p>
                      <p className="text-[11px] font-light text-seniat-muted">
                        Flujo continuo y ágil en importación y exportación.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 border border-seniat-grid bg-seniat-surface/50">
                    <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" fill="none">
                      <rect x="6" y="8" width="28" height="7" rx="1.5" fill="#FFC60A" />
                      <rect x="6" y="17" width="28" height="7" rx="1.5" fill="#1A1F53" />
                      <rect x="6" y="26" width="28" height="7" rx="1.5" fill="#C12037" />
                    </svg>
                    <div>
                      <p className="text-[12.5px] font-semibold text-seniat-black">Convergencia Institucional</p>
                      <p className="text-[11px] font-light text-seniat-muted">
                        Respaldo soberano de los colores institucionales SENIAT.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="sm:col-span-1 flex items-center justify-center text-seniat-blue font-semibold text-lg py-1">
                  <span className="hidden sm:inline">→</span>
                  <span className="sm:hidden">↓</span>
                </div>

                {/* Resulting Active Original Asset */}
                <div className="sm:col-span-4 swiss-grid-bg border border-seniat-grid p-5 flex flex-col items-center justify-center min-h-[190px]">
                  <IsotipoAsset proposal={activeProposal} className="w-28 h-28" />
                  <span className="mt-3 text-[11px] font-mono text-seniat-blue">
                    {activeProposal.fileName}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-seniat-grid flex items-center justify-between text-[11.5px] text-seniat-muted">
                <span>Proyección Isométrica 30°</span>
                <span className="font-mono text-seniat-blue">Tricolor SENIAT</span>
              </div>
            </div>

            {/* Right Column: Conceptual Pillars */}
            <div className="lg:col-span-6 bg-seniat-blue text-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-yellow">
                  Pilares Conceptuales · SIMA & SENIAT
                </span>
                <h4 className="mt-2 text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-snug">
                  “Modernización, automatización y digitalización”
                </h4>
                <p className="mt-3 text-[13.5px] font-light text-white/80 leading-relaxed">
                  SIMA (Sistema Integrado de Manejo Aduanero) materializa la transformación tecnológica
                  del control aduanero nacional. Su lenguaje visual traduce orden, transparencia y
                  conectividad en un símbolo modular reconocible en plataformas digitales y recintos físicos.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    n: '01',
                    t: 'Modernización',
                    d: 'Arquitectura limpia y contemporánea alineada con estándares internacionales de comercio exterior.',
                  },
                  {
                    n: '02',
                    t: 'Automatización',
                    d: 'Geometría precisa y sistémica que refleja procesos digitales sin fricción.',
                  },
                  {
                    n: '03',
                    t: 'Digitalización',
                    d: 'Diseño optimizado para interfaces, trazabilidad en vivo y entornos multi-dispositivo.',
                  },
                  {
                    n: '04',
                    t: 'Integración Aduanera',
                    d: 'Unificación de puertos, aeropuertos y fronteras bajo el respaldo oficial del SENIAT.',
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.n}
                    className="p-4 border border-white/15 bg-white/[0.04]"
                  >
                    <span className="text-[10.5px] font-mono text-seniat-yellow">{pillar.n}</span>
                    <p className="mt-1 text-[14px] font-semibold text-white">{pillar.t}</p>
                    <p className="mt-1 text-[12px] font-light text-white/75 leading-relaxed">
                      {pillar.d}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            01.3 CONSTRUCCIÓN GEOMÉTRICA
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s01-3"
            code="01.3"
            title="Construcción Geométrica"
            description="Retícula técnica modular basada en la unidad X, ejes isométricos a 30° y ejes ortogonales de alineación sobre el activo original."
            rightSlot={
              <button
                type="button"
                onClick={() => setShowConstructionGrid((v) => !v)}
                className={`px-3.5 py-2 text-[12px] font-medium border rounded-sm transition-colors ${
                  showConstructionGrid
                    ? 'bg-seniat-blue text-white border-seniat-blue'
                    : 'bg-white text-seniat-blue border-seniat-grid hover:border-seniat-blue'
                }`}
              >
                {showConstructionGrid ? 'Ocultar ejes técnicos' : 'Mostrar ejes técnicos'}
              </button>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-seniat-grid bg-seniat-grid gap-px">
            {/* Blueprint Canvas */}
            <div className="lg:col-span-8 bg-white swiss-grid-bg relative min-h-[340px] sm:min-h-[390px] flex items-center justify-center p-8 sm:p-12 overflow-hidden">
              {/* Technical isometric & orthogonal SVG overlay */}
              {showConstructionGrid && (
                <svg
                  viewBox="0 0 640 360"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  {/* Orthogonal center axes */}
                  <line x1="0" y1="180" x2="640" y2="180" stroke="#1A1F53" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="210" y1="0" x2="210" y2="360" stroke="#1A1F53" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 4" />

                  {/* Isometric 30° & 150° guidelines centered on isotipo */}
                  <line x1="60" y1="266" x2="360" y2="94" stroke="#C12037" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="5 4" />
                  <line x1="60" y1="94" x2="360" y2="266" stroke="#C12037" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="5 4" />

                  {/* Horizontal alignment guides for wordmark & descriptor */}
                  <line x1="275" y1="130" x2="575" y2="130" stroke="#1A1F53" strokeOpacity="0.3" strokeWidth="1" />
                  <line x1="275" y1="192" x2="575" y2="192" stroke="#1A1F53" strokeOpacity="0.3" strokeWidth="1" />
                  <line x1="275" y1="224" x2="575" y2="224" stroke="#E8B45D" strokeOpacity="0.65" strokeWidth="1" />

                  {/* Radius callout circle on isotipo */}
                  <circle cx="210" cy="112" r="14" fill="none" stroke="#C12037" strokeWidth="1.2" />
                  <text x="230" y="106" fill="#C12037" fontSize="10" fontFamily="monospace" fontWeight="600">
                    r = 0.5X
                  </text>

                  {/* Angle callout */}
                  <text x="78" y="88" fill="#C12037" fontSize="10" fontFamily="monospace" fontWeight="600">
                    30° ISO
                  </text>

                  {/* Height measurement ticks */}
                  <line x1="125" y1="108" x2="125" y2="252" stroke="#1A1F53" strokeWidth="1" />
                  <line x1="119" y1="108" x2="131" y2="108" stroke="#1A1F53" strokeWidth="1" />
                  <line x1="119" y1="252" x2="131" y2="252" stroke="#1A1F53" strokeWidth="1" />
                  <text x="90" y="184" fill="#1A1F53" fontSize="11" fontFamily="monospace" fontWeight="700">
                    4.5X
                  </text>

                  {/* Spacing tick between isotipo and wordmark */}
                  <line x1="254" y1="268" x2="286" y2="268" stroke="#C12037" strokeWidth="1.2" />
                  <line x1="254" y1="262" x2="254" y2="274" stroke="#C12037" strokeWidth="1.2" />
                  <line x1="286" y1="262" x2="286" y2="274" stroke="#C12037" strokeWidth="1.2" />
                  <text x="262" y="288" fill="#C12037" fontSize="10.5" fontFamily="monospace" fontWeight="700">
                    1X
                  </text>
                </svg>
              )}

              {/* Real active lockup layered cleanly */}
              <div className="relative z-10 px-6 py-4 bg-white/75 backdrop-blur-[1px] border border-seniat-blue/20">
                <SimaLockup
                  proposal={activeProposal}
                  variant="horizontal"
                  surface="light"
                  size="lg"
                />
              </div>

              <span className="absolute bottom-3 left-4 text-[10.5px] font-mono text-seniat-muted">
                PLANO TÉCNICO · UNIDAD BASE X = ALTURA DE “s”
              </span>
            </div>

            {/* Technical Specifications Column */}
            <div className="lg:col-span-4 bg-white p-6 flex flex-col justify-between space-y-5">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue">
                  Parámetros de Retícula
                </span>
                <p className="mt-2 text-[13px] text-seniat-muted leading-relaxed">
                  {activeProposal.ratioNote}. La composición tipográfica se ancla ópticamente al
                  centro vertical del isotipo manteniendo siempre una distancia fija de{' '}
                  <strong className="font-semibold text-seniat-black">1X</strong>.
                </p>
              </div>

              <div className="space-y-2.5 text-[12.5px]">
                {[
                  { k: 'Unidad modular base', v: 'X = altura letra "s"' },
                  { k: 'Ejes del isotipo', v: 'Isométrico 30° / 150°' },
                  { k: 'Separación isotipo-texto', v: '1.0 X constante' },
                  { k: 'Altura total isotipo', v: '4.5 X (Horizontal)' },
                  { k: 'Tracking logotipo "sima"', v: '-2% (-0.02em)' },
                  { k: 'Radio de vértices', v: 'r = 0.5 X suavizado' },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="flex items-center justify-between py-2 border-b border-seniat-grid/80"
                  >
                    <span className="text-seniat-muted">{row.k}</span>
                    <span className="font-mono font-semibold text-seniat-blue text-[11.5px]">
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-3.5 bg-seniat-surface border border-seniat-grid text-[11.5px] text-seniat-ink">
                <strong className="font-semibold text-seniat-blue">Nota técnica:</strong> Nunca
                reconstruir manualmente el símbolo; utilizar siempre los archivos vectoriales maestros
                del apartado <a href="#s01-12" className="underline text-seniat-blue">01.12</a>.
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            01.4 ÁREA DE SEGURIDAD Y REDUCCIÓN MÍNIMA
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s01-4"
            code="01.4"
            title="Área de Seguridad y Reducción Mínima"
            description="El marco perimetral 1X protege la legibilidad del logotipo frente a cualquier otro elemento gráfico, borde o texto. Cotas técnicas resaltadas en rojo acento (#C12037)."
            rightSlot={
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex border border-seniat-grid bg-seniat-surface p-0.5 rounded-sm">
                  {['horizontal', 'vertical'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setClearspaceMode(m)}
                      className={`px-3 py-1.5 text-[12px] font-medium capitalize rounded-sm transition-colors ${
                        clearspaceMode === m
                          ? 'bg-seniat-blue text-white'
                          : 'text-seniat-muted hover:text-seniat-black'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <div className="inline-flex border border-seniat-grid bg-seniat-surface p-0.5 rounded-sm">
                  <button
                    type="button"
                    onClick={() => setClearspaceSurface('light')}
                    className={`px-3 py-1.5 text-[12px] font-medium rounded-sm ${
                      clearspaceSurface === 'light'
                        ? 'bg-white text-seniat-blue shadow-sm'
                        : 'text-seniat-muted'
                    }`}
                  >
                    #FFFFFF
                  </button>
                  <button
                    type="button"
                    onClick={() => setClearspaceSurface('dark')}
                    className={`px-3 py-1.5 text-[12px] font-medium rounded-sm ${
                      clearspaceSurface === 'dark'
                        ? 'bg-seniat-blue text-white shadow-sm'
                        : 'text-seniat-muted'
                    }`}
                  >
                    #1A1F53
                  </button>
                </div>
              </div>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-seniat-grid bg-seniat-grid gap-px">
            {/* 1X Clearspace Blueprint with Red Cotas (#C12037) */}
            <div
              className={`lg:col-span-7 flex items-center justify-center p-10 sm:p-14 transition-colors duration-300 ${
                clearspaceSurface === 'dark' ? 'bg-seniat-blue' : 'bg-white'
              }`}
            >
              <div
                className={`relative border border-dashed border-seniat-red p-10 sm:p-12 ${
                  clearspaceSurface === 'dark'
                    ? 'clearspace-hatch-red-dark'
                    : 'clearspace-hatch-red'
                }`}
              >
                {/* 4 corner 1X squares in Red Accent #C12037 */}
                {[
                  'top-0 left-0 border-r border-b',
                  'top-0 right-0 border-l border-b',
                  'bottom-0 left-0 border-r border-t',
                  'bottom-0 right-0 border-l border-t',
                ].map((pos, idx) => (
                  <div
                    key={idx}
                    className={`absolute ${pos} w-10 h-10 sm:w-12 sm:h-12 border-dashed border-seniat-red bg-seniat-red/15 flex items-center justify-center text-[10.5px] font-mono font-bold text-seniat-red`}
                  >
                    1X
                  </div>
                ))}

                {/* Red Accent Edge Cotas */}
                <span className="absolute top-2.5 left-1/2 -translate-x-1/2 text-[10.5px] font-mono font-bold text-seniat-red">
                  |← 1X →|
                </span>
                <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 text-[10.5px] font-mono font-bold text-seniat-red">
                  |← 1X →|
                </span>
                <span className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-[10.5px] font-mono font-bold text-seniat-red">
                  1X
                </span>
                <span className="absolute right-2 top-1/2 -translate-y-1/2 rotate-90 text-[10.5px] font-mono font-bold text-seniat-red">
                  1X
                </span>

                <div
                  className={`relative px-5 py-4 border ${
                    clearspaceSurface === 'dark'
                      ? 'bg-seniat-blue border-white/25'
                      : 'bg-white border-seniat-blue/25'
                  }`}
                >
                  <SimaLockup
                    proposal={activeProposal}
                    variant={clearspaceMode}
                    surface={clearspaceSurface}
                    size="md"
                  />
                </div>
              </div>
            </div>

            {/* Minimum Reduction Panel: Print & Digital */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-red">
                  Reducción Mínima Autorizada
                </span>
                <p className="mt-1.5 text-[13px] text-seniat-muted leading-relaxed">
                  Por debajo de estas cotas el descriptor pierde legibilidad; utilizar exclusivamente
                  la versión Síntesis o el Isotipo aislado.
                </p>

                {/* Print specs */}
                <div className="mt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-seniat-blue mb-3">
                    Soportes Impresos (Offset / Digital)
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 border border-seniat-grid bg-seniat-surface/50 flex flex-col justify-between">
                      <div className="py-2 flex items-center justify-center">
                        <SimaLockup proposal={activeProposal} variant="horizontal" size="xs" />
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-seniat-grid flex items-baseline justify-between">
                        <span className="text-[11px] text-seniat-muted">Horizontal</span>
                        <span className="text-[18px] font-bold font-mono text-seniat-red">20 mm</span>
                      </div>
                    </div>

                    <div className="p-4 border border-seniat-grid bg-seniat-surface/50 flex flex-col justify-between">
                      <div className="py-2 flex items-center justify-center">
                        <IsotipoAsset proposal={activeProposal} className="w-7 h-7" />
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-seniat-grid flex items-baseline justify-between">
                        <span className="text-[11px] text-seniat-muted">Isotipo</span>
                        <span className="text-[18px] font-bold font-mono text-seniat-red">8 mm</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Digital specs */}
                <div className="mt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-seniat-blue mb-3">
                    Soportes Digitales (Web / Apps)
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 border border-seniat-grid bg-seniat-surface/50 flex flex-col justify-between">
                      <div className="py-2 flex items-center justify-center">
                        <SimaLockup proposal={activeProposal} variant="sintesis" size="xs" />
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-seniat-grid flex items-baseline justify-between">
                        <span className="text-[11px] text-seniat-muted">Horizontal</span>
                        <span className="text-[18px] font-bold font-mono text-seniat-blue">85 px</span>
                      </div>
                    </div>

                    <div className="p-4 border border-seniat-grid bg-seniat-surface/50 flex flex-col justify-between">
                      <div className="py-2 flex items-center justify-center">
                        <IsotipoAsset proposal={activeProposal} className="w-6 h-6" />
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-seniat-grid flex items-baseline justify-between">
                        <span className="text-[11px] text-seniat-muted">Isotipo</span>
                        <span className="text-[18px] font-bold font-mono text-seniat-blue">24 px</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            01.5 VERSIONES DE COLOR Y CONVIVENCIA (SEGÚN RECURSO 4)
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s01-5"
            code="01.5"
            title="Versiones de Color y Convivencia (Recurso 4)"
            description="Los isotipos SIMA integran Amarillo (#FFC60A), Azul Marino (#1A1F53) y Rojo (#C12037). Los únicos fondos autorizados para el logotipo full-color son Blanco Puro (#FFFFFF) y Azul Institucional (#1A1F53)."
          />

          {/* Strict Color Coexistence Rule Alert */}
          <div className="mb-8 border-l-4 border-seniat-red bg-seniat-surface border border-seniat-grid p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-seniat-red text-white shrink-0">
                <IconClose className="w-3.5 h-3.5" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold text-seniat-black">
                  Regla Crítica de Convivencia Cromática (Recurso 4)
                </p>
                <p className="mt-0.5 text-[12.5px] text-seniat-muted leading-relaxed">
                  <strong>NUNCA</strong> aplicar el logotipo full-color sobre fondos{' '}
                  <span className="font-semibold text-seniat-red">Rojo (#C12037)</span> ni{' '}
                  <span className="font-semibold text-amber-700">Amarillo (#FFC60A)</span>: esa capa del
                  isotipo desaparece visualmente. Sobre <strong className="text-seniat-blue">#1A1F53</strong>,
                  el isotipo conserva su tricolor intacto y solo la tipografía cambia a blanco puro (#FFFFFF).
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-seniat-grid text-[11px] font-semibold text-emerald-700">
                <IconCheck className="w-3 h-3" /> #FFFFFF
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-seniat-blue text-white text-[11px] font-semibold">
                <IconCheck className="w-3 h-3 text-seniat-yellow" /> #1A1F53
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-seniat-red text-white text-[11px] font-semibold line-through opacity-80">
                #C12037
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-seniat-yellow text-seniat-blue text-[11px] font-semibold line-through opacity-80">
                #FFC60A
              </span>
            </div>
          </div>

          {/* 2 Large Comparative Panels: Dark #1A1F53 vs Light #FFFFFF showing all 6 dispositions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 border border-seniat-grid bg-seniat-grid gap-px mb-8">
            {/* Panel 1: Authorized Dark Background #1A1F53 */}
            <div className="bg-seniat-blue text-white flex flex-col">
              <div className="px-6 py-4 border-b border-white/15 flex items-center justify-between">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-seniat-yellow">
                    Fondo Autorizado 01 · Oscuro
                  </span>
                  <h4 className="text-[16px] font-semibold text-white">
                    Azul Institucional (#1A1F53) + Texto Blanco
                  </h4>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 border border-white/20 text-white/80">
                  #1A1F53
                </span>
              </div>

              <div className="grid grid-cols-2 divide-x divide-y divide-white/10">
                {LOCKUP_VARIANTS.map((v) => (
                  <div
                    key={v.id}
                    className="p-6 min-h-[152px] flex flex-col items-center justify-center relative"
                  >
                    <span className="absolute top-2.5 left-3 text-[9.5px] uppercase tracking-wider text-white/50">
                      {v.label}
                    </span>
                    <div className="mt-3">
                      <SimaLockup
                        proposal={activeProposal}
                        variant={v.id}
                        surface="dark"
                        size={v.size}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Panel 2: Authorized Light Background #FFFFFF */}
            <div className="bg-white text-seniat-black flex flex-col">
              <div className="px-6 py-4 border-b border-seniat-grid bg-seniat-surface/60 flex items-center justify-between">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-seniat-blue">
                    Fondo Autorizado 02 · Claro
                  </span>
                  <h4 className="text-[16px] font-semibold text-seniat-black">
                    Blanco Puro (#FFFFFF) + Texto #1A1F53
                  </h4>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 border border-seniat-grid bg-white text-seniat-blue">
                  #FFFFFF
                </span>
              </div>

              <div className="grid grid-cols-2 divide-x divide-y divide-seniat-grid">
                {LOCKUP_VARIANTS.map((v) => (
                  <div
                    key={v.id}
                    className="p-6 min-h-[152px] flex flex-col items-center justify-center relative bg-white"
                  >
                    <span className="absolute top-2.5 left-3 text-[9.5px] uppercase tracking-wider text-seniat-muted">
                      {v.label}
                    </span>
                    <div className="mt-3">
                      <SimaLockup
                        proposal={activeProposal}
                        variant={v.id}
                        surface="light"
                        size={v.size}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4-Block Chromatic Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-seniat-grid bg-seniat-grid gap-px">
            {/* Block 1: Full Color on White */}
            <div className="bg-white flex flex-col">
              <div className="h-40 bg-white flex items-center justify-center p-5">
                <SimaLockup proposal={activeProposal} variant="horizontal" surface="light" size="sm" />
              </div>
              <div className="p-4 border-t border-seniat-grid bg-white flex-1">
                <span className="text-[10.5px] font-mono text-seniat-blue font-semibold">01 · PRINCIPAL</span>
                <p className="text-[13.5px] font-semibold text-seniat-black mt-0.5">Full color sobre blanco</p>
                <p className="text-[11.5px] font-light text-seniat-muted mt-1">
                  Versión estándar para papelería, web y documentos oficiales.
                </p>
              </div>
            </div>

            {/* Block 2: Full Color + White Text on #1A1F53 */}
            <div className="bg-white flex flex-col">
              <div className="h-40 bg-seniat-blue flex items-center justify-center p-5">
                <SimaLockup proposal={activeProposal} variant="horizontal" surface="dark" size="sm" />
              </div>
              <div className="p-4 border-t border-seniat-grid bg-white flex-1">
                <span className="text-[10.5px] font-mono text-seniat-blue font-semibold">02 · INVERSO COLOR</span>
                <p className="text-[13.5px] font-semibold text-seniat-black mt-0.5">Full color sobre #1A1F53</p>
                <p className="text-[11.5px] font-light text-seniat-muted mt-1">
                  Isotipo tricolor intacto con tipografía en blanco puro (#FFFFFF).
                </p>
              </div>
            </div>

            {/* Block 3: Monochrome Black Ink #010101 */}
            <div className="bg-white flex flex-col">
              <div className="h-40 bg-white flex items-center justify-center p-5">
                <SimaLockup
                  proposal={activeProposal}
                  variant="horizontal"
                  surface="light"
                  tone="mono-black"
                  size="sm"
                />
              </div>
              <div className="p-4 border-t border-seniat-grid bg-white flex-1">
                <span className="text-[10.5px] font-mono text-seniat-black font-semibold">03 · 1 TINTA NEGRA</span>
                <p className="text-[13.5px] font-semibold text-seniat-black mt-0.5">Monocromático #010101</p>
                <p className="text-[11.5px] font-light text-seniat-muted mt-1">
                  Impresión láser monocromática, sellos, facturas y formularios fiscales.
                </p>
              </div>
            </div>

            {/* Block 4: Pure White Negative */}
            <div className="bg-white flex flex-col">
              <div className="h-40 bg-seniat-black flex items-center justify-center p-5">
                <SimaLockup
                  proposal={activeProposal}
                  variant="horizontal"
                  surface="dark"
                  tone="mono-white"
                  size="sm"
                />
              </div>
              <div className="p-4 border-t border-seniat-grid bg-white flex-1">
                <span className="text-[10.5px] font-mono text-seniat-blue font-semibold">04 · NEGATIVO PURO</span>
                <p className="text-[13.5px] font-semibold text-seniat-black mt-0.5">Negativo 100% Blanco</p>
                <p className="text-[11.5px] font-light text-seniat-muted mt-1">
                  Serigrafía a 1 tinta sobre soportes oscuros o fotografía de alto contraste.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            01.6 VERSIONES ESPECIALES (ACABADOS)
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s01-6"
            code="01.6"
            title="Versiones Especiales y Acabados de Imprenta"
            description="Aplicaciones táctiles de alta gama para papelería directiva, reconocimientos institucionales y carpetas oficiales con el activo seleccionado."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 border border-seniat-grid bg-seniat-grid gap-px">
            {/* Finish 1: Blind Deboss on Cotton Paper */}
            <div className="bg-white flex flex-col">
              <div className="paper-cotton relative h-64 flex flex-col items-center justify-center p-8 overflow-hidden">
                <span className="absolute top-3.5 left-4 text-[10px] font-mono uppercase tracking-widest text-[#7E7668]">
                  Papel Algodón 350g
                </span>
                <SimaLockup
                  proposal={activeProposal}
                  variant="vertical"
                  tone="deboss"
                  size="md"
                />
              </div>
              <div className="p-5 border-t border-seniat-grid bg-white flex-1">
                <h4 className="text-[15.5px] font-semibold text-seniat-black">
                  Bajo Relieve (Golpe Seco)
                </h4>
                <p className="mt-1.5 text-[12.5px] font-light text-seniat-muted leading-relaxed">
                  Cuño seco sin tinta sobre papel algodón natural. Ideal para diplomas, sobres
                  protocolares y certificados aduaneros.
                </p>
              </div>
            </div>

            {/* Finish 2: Metallic Hot Stamping */}
            <div className="bg-white flex flex-col">
              <div
                className="relative h-64 flex flex-col items-center justify-center p-8 overflow-hidden"
                style={{
                  background:
                    'radial-gradient(circle at 30% 25%, #222638 0%, #101320 65%, #090B14 100%)',
                }}
              >
                <span className="absolute top-3.5 left-4 text-[10px] font-mono uppercase tracking-widest text-[#E8C574]/75">
                  Foil Dorado Satinado
                </span>
                <SimaLockup
                  proposal={activeProposal}
                  variant="vertical"
                  tone="foil-gold"
                  size="md"
                />
              </div>
              <div className="p-5 border-t border-seniat-grid bg-white flex-1">
                <h4 className="text-[15.5px] font-semibold text-seniat-black">
                  Estampado Metalizado (Hot Stamping)
                </h4>
                <p className="mt-1.5 text-[12.5px] font-light text-seniat-muted leading-relaxed">
                  Termoestampado en lámina oro mate / ocre metálico (referencia Pantone 466 C) para
                  portadas ejecutivas y agendas institucionales.
                </p>
              </div>
            </div>

            {/* Finish 3: Spot UV Varnish on #1A1F53 Cardstock */}
            <div className="bg-white flex flex-col">
              <div className="cardstock-navy relative h-64 flex flex-col items-center justify-center p-8 overflow-hidden">
                <span className="absolute top-3.5 left-4 text-[10px] font-mono uppercase tracking-widest text-white/45">
                  Cartulina #1A1F53 Mate + UV
                </span>
                {/* Subtle diagonal light glare across surface */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(125deg, transparent 32%, rgba(255,255,255,0.05) 48%, transparent 62%)',
                  }}
                />
                <SimaLockup
                  proposal={activeProposal}
                  variant="vertical"
                  tone="uv-gloss"
                  size="md"
                />
              </div>
              <div className="p-5 border-t border-seniat-grid bg-white flex-1">
                <h4 className="text-[15.5px] font-semibold text-seniat-black">
                  Barniz UV Sectorizado sobre #1A1F53
                </h4>
                <p className="mt-1.5 text-[12.5px] font-light text-seniat-muted leading-relaxed">
                  Contraste brillo sobre laminado mate institucional en Azul Pantone 280 C para
                  carpetas corporativas y portadas de memorias.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
