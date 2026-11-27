import React, { useState } from 'react';
import {
  EXECUTION_MATRIX_COLUMNS,
  EXECUTION_MATRIX_ROWS,
  PHOTOS,
} from '../data/brandData.js';
import IsotipoAsset from './IsotipoAsset.jsx';
import SimaLockup from './SimaLockup.jsx';
import { IconCheck, IconClose, IconFile, IconFolder } from './CustomsIcons.jsx';

const OFFICIAL_DISPOSITIONS = [
  {
    id: 'horizontal',
    title: 'Principal Horizontal',
    spec: 'Isotipo izq + "sima" + descriptor + 8 estrellas centradas debajo.',
    size: 'md',
    spanClass: 'md:col-span-2 lg:col-span-2',
  },
  {
    id: 'vertical',
    title: 'Principal Vertical',
    spec: 'Isotipo arriba + "sima" + descriptor + 8 estrellas centradas abajo.',
    size: 'md',
    spanClass: '',
  },
  {
    id: 'sintesis',
    title: 'Síntesis Horizontal',
    spec: 'Isotipo + "sima" + 8 estrellas debajo (sin descriptor).',
    size: 'md',
    spanClass: '',
  },
  {
    id: 'sintesis-vertical',
    title: 'Síntesis Vertical',
    spec: 'Isotipo centrado arriba + "sima" + 8 estrellas debajo (sin descriptor).',
    size: 'md',
    spanClass: '',
  },
  {
    id: 'extendida',
    title: 'Extendida',
    spec: 'Isotipo + "sima" con 8 estrellas | línea divisoria 1px | descriptor a la derecha.',
    size: 'sm',
    spanClass: 'md:col-span-2 lg:col-span-2',
  },
];

const COLOR_VERSIONS = [
  {
    id: 'full-light',
    title: 'Full Color sobre Claro',
    surface: 'light',
    tone: 'original',
    badge: '#FFFFFF',
    cardClass: 'bg-white border-gallery-hairline text-ink-primary',
    caption: 'Uso digital principal sobre fondos blancos o grises muy claros (#F5F5F7).',
  },
  {
    id: 'negative-dark',
    title: 'Negativa Blanca sobre #272F6E',
    surface: 'dark',
    tone: 'mono-white',
    badge: '#272F6E',
    cardClass: 'bg-seniat-blue border-seniat-blue text-white',
    caption: 'Versión 100% blanca para cabeceras oscuras, modo oscuro y superposiciones.',
  },
  {
    id: 'mono-black',
    title: 'Monocromática Negro',
    surface: 'light',
    tone: 'mono-black',
    badge: '#000000',
    cardClass: 'bg-white border-gallery-hairline text-ink-primary',
    caption: 'Uso en entornos de alto contraste, documentos digitales sobrios o firmas simples.',
  },
  {
    id: 'grayscale',
    title: 'Escala de Grises',
    surface: 'light',
    tone: 'grayscale',
    badge: 'UI Muted',
    cardClass: 'bg-white border-gallery-hairline text-ink-primary',
    caption: 'Reservada para estados deshabilitados, marcas de agua y fondos secundarios UI.',
  },
];

const PHOTO_USAGES = [
  {
    id: 'white-dark-photo',
    title: 'Negativa blanca sobre foto oscura',
    allowed: true,
    photo: PHOTOS.airportDusk,
    alt: 'Terminal aérea en hora azul oscura',
    overlayClass: 'bg-seniat-blue/45',
    note: 'Alto contraste garantizado sobre fotografías nocturnas u hora azul con velo sutil.',
    renderLogo: (proposal) => (
      <SimaLockup proposal={proposal} variant="sintesis" surface="dark" tone="mono-white" size="sm" />
    ),
  },
  {
    id: 'dark-clean-photo',
    title: 'Oscura sobre fotografía limpia',
    allowed: true,
    photo: PHOTOS.lobbyBright,
    alt: 'Espacio institucional luminoso y limpio',
    overlayClass: 'bg-white/60',
    note: 'Aplicación principal permitida cuando la escena presenta tonos claros homogéneos.',
    renderLogo: (proposal) => (
      <SimaLockup proposal={proposal} variant="sintesis" surface="light" tone="original" size="sm" />
    ),
  },
  {
    id: 'negative-space',
    title: 'Sobre espacio negativo',
    allowed: true,
    photo: PHOTOS.portWide,
    alt: 'Puerto marítimo con cielo despejado superior',
    overlayClass: 'bg-white/20',
    positionClass: 'items-start justify-start p-6',
    note: 'Ubique el logotipo en zonas despejadas (≥35% de cielo o área limpia) respetando 1X.',
    renderLogo: (proposal) => (
      <SimaLockup proposal={proposal} variant="horizontal" surface="light" tone="original" size="xs" />
    ),
  },
  {
    id: 'noisy-photo',
    title: 'Sobre fondo con ruido visual',
    allowed: false,
    photo: PHOTOS.cargoMacro,
    alt: 'Contenedores con alta textura y ruido visual',
    overlayClass: 'bg-black/10',
    note: 'Prohibido colocar el logotipo directamente sobre texturas densas o elementos complejos.',
    renderLogo: (proposal) => (
      <SimaLockup proposal={proposal} variant="sintesis" surface="light" tone="original" size="sm" />
    ),
  },
];

const INCORRECT_USAGES = [
  {
    id: 'stretch',
    title: '1. Deformación o estiramiento',
    rule: 'Nunca escale de forma desproporcionada el isotipo ni el bloque tipográfico.',
    render: (proposal) => (
      <div style={{ transform: 'scale(1.48, 0.56)' }}>
        <SimaLockup proposal={proposal} variant="sintesis" size="sm" />
      </div>
    ),
  },
  {
    id: 'colors',
    title: '2. Colores no autorizados',
    rule: 'Prohibido recolorar el isotipo, aplicar filtros o alterar la paleta SENIAT.',
    render: (proposal) => (
      <SimaLockup
        proposal={proposal}
        variant="sintesis"
        size="sm"
        isotipoImgStyle={{ filter: 'hue-rotate(155deg) saturate(1.4)' }}
        wordmarkClassName="!text-[#0F766E]"
      />
    ),
  },
  {
    id: 'rotate',
    title: '3. Rotación o inclinación',
    rule: 'La marca debe mantenerse siempre en eje horizontal de 0° sin giros ni sesgos.',
    render: (proposal) => (
      <div className="-rotate-12">
        <SimaLockup proposal={proposal} variant="sintesis" size="sm" />
      </div>
    ),
  },
  {
    id: 'shadows-3d',
    title: '4. Sombras o efectos 3D',
    rule: 'No añadir sombras paralelas, biseles, resplandores ni perspectivas 3D artificiales.',
    render: (proposal) => (
      <div
        style={{
          transform: 'perspective(220px) rotateX(18deg) rotateY(-12deg)',
          filter: 'drop-shadow(6px 10px 4px rgba(39,47,110,0.45))',
        }}
      >
        <SimaLockup proposal={proposal} variant="sintesis" size="sm" />
      </div>
    ),
  },
  {
    id: 'ratio',
    title: '5. Alterar proporción isotipo-texto',
    rule: 'No reduzca el isotipo ni agrande desmedidamente la tipografía respecto al módulo X.',
    render: (proposal) => (
      <div className="inline-flex items-center gap-2">
        <IsotipoAsset proposal={proposal} className="w-5 h-5" />
        <span className="text-[42px] font-semibold tracking-sima lowercase leading-none text-seniat-blue">
          sima
        </span>
      </div>
    ),
  },
  {
    id: 'unapproved-box',
    title: '6. Contenedores no aprobados',
    rule: 'No encerrar el logotipo en cápsulas estridentes o marcos que invadan el área 1X.',
    render: (proposal) => (
      <div className="px-3 py-1.5 rounded-full bg-seniat-yellow border-2 border-seniat-red">
        <SimaLockup proposal={proposal} variant="sintesis" size="xs" />
      </div>
    ),
  },
];

const FILE_TREE = [
  {
    folder: '01_Principal/',
    files: [
      'SIMA_Principal_RGB_1x.png',
      'SIMA_Principal_RGB_2x.png',
      'SIMA_Principal_RGB.svg',
      'SIMA_Principal_White.svg',
    ],
  },
  {
    folder: '02_Horizontal_Compacto/',
    files: [
      'SIMA_Horizontal_RGB.svg',
      'SIMA_Horizontal_White.svg',
      'SIMA_Horizontal_RGB_2x.webp',
    ],
  },
  {
    folder: '03_Isotipo_App_Favicon/',
    files: [
      'SIMA_Isotipo_RGB.svg',
      'SIMA_Isotipo_White.svg',
      'SIMA_Isotipo_Black.svg',
      'SIMA_Favicon_32px.ico',
    ],
  },
];

const SENIAT_POSITIVE_CHAIN = [
  '/logos/SVG/Logo SENIAT/seniat-sintesis-horizontal-positivo.svg',
  '/logos/PNG/Logo SENIAT/seniat-sintesis-horizontal-positivo.png',
  '/logos/PNG/Logo-seniat.png',
];

const SENIAT_NEGATIVE_CHAIN = [
  '/logos/SVG/Logo SENIAT/seniat-sintesis-horizontal-negativo.svg',
  '/logos/PNG/Logo SENIAT/seniat-sintesis-horizontal-negativo.png',
];

export default function Section01Logo({ activeProposal, isSwapping }) {
  const [archSurface, setArchSurface] = useState('light');
  const [seniatPosIdx, setSeniatPosIdx] = useState(0);
  const [seniatNegIdx, setSeniatNegIdx] = useState(0);

  const isArchDark = archSurface === 'dark';

  const handleSeniatPosError = () => {
    setSeniatPosIdx((prev) =>
      prev + 1 < SENIAT_POSITIVE_CHAIN.length ? prev + 1 : prev
    );
  };

  const handleSeniatNegError = () => {
    setSeniatNegIdx((prev) =>
      prev + 1 < SENIAT_NEGATIVE_CHAIN.length ? prev + 1 : prev
    );
  };

  return (
    <section
      id="logotipo"
      aria-labelledby="heading-logotipo"
      className="bg-gallery-mist py-16 sm:py-20 lg:py-[90px]"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-8 lg:space-y-10">
        {/* Section Heading */}
        <div className="max-w-[66ch]">
          <h2
            id="heading-logotipo"
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold tracking-editorial leading-[1.1] text-ink-primary"
          >
            01 — Logotipo (Sistema 100% Digital)
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] font-normal leading-[1.55] text-ink-secondary">
            Arquitectura conceptual, construcción geométrica en píxeles, matriz de ejecución en pantalla, adaptación responsive y normativa de archivos digitales para <strong className="font-semibold text-ink-primary">{activeProposal.name}</strong> ({activeProposal.fileName}).
          </p>
        </div>

        {/* 1. CONCEPTO DE MARCA (2-Column Editorial Spread) */}
        <article className="rounded-gallery bg-white border border-gallery-hairline p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Conceptual Diagram of Active Isotipo */}
            <div className="lg:col-span-5">
              <div className="rounded-[20px] bg-gallery-mist border border-gallery-hairline/70 p-8 sm:p-10 flex flex-col items-center justify-center relative">
                {/* Subtle optical crosshairs */}
                <div aria-hidden="true" className="absolute inset-x-10 top-1/2 h-px border-t border-dashed border-seniat-blue/20" />
                <div aria-hidden="true" className="absolute inset-y-10 left-1/2 w-px border-l border-dashed border-seniat-blue/20" />

                <div className="relative z-10 asset-swap" data-swapping={isSwapping}>
                  <IsotipoAsset proposal={activeProposal} className="w-36 h-36 sm:w-44 sm:h-44" />
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-2 text-[11.5px] tabular-nums-georama">
                  <span className="px-3 py-1 rounded-pill bg-white border border-gallery-hairline text-ink-primary font-medium">
                    {activeProposal.geometrySpecs.angle}
                  </span>
                  <span className="px-3 py-1 rounded-pill bg-white border border-gallery-hairline text-seniat-blue font-medium">
                    {activeProposal.fileName}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Conceptual Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
                  Concepto de Marca — {activeProposal.conceptTitle}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary">
                  {activeProposal.conceptSummary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeProposal.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-[20px] bg-gallery-mist p-5 flex flex-col justify-between"
                  >
                    <span className="text-[11.5px] font-semibold text-seniat-blue tabular-nums-georama">
                      0{idx + 1}
                    </span>
                    <div className="mt-3">
                      <h4 className="text-[14.5px] font-semibold text-ink-primary tracking-ui">
                        {pillar.title}
                      </h4>
                      <p className="mt-1.5 text-[12.5px] leading-[1.5] text-ink-secondary">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* 1B. ARQUITECTURA Y DISPOSICIONES OFICIALES (CON LAS 8 ESTRELLAS) */}
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-[60ch]">
              <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
                Arquitectura y Disposiciones Oficiales (8 Estrellas)
              </h3>
              <p className="mt-1.5 text-[14.5px] text-ink-secondary">
                Todas las variantes oficiales incorporan las 8 estrellas institucionales alineadas en #272F6E sobre claro o #FFFFFF sobre fondo oscuro.
              </p>
            </div>

            <div
              role="group"
              aria-label="Alternar superficie de las disposiciones oficiales"
              className="self-start md:self-auto inline-flex p-1 rounded-pill bg-white border border-gallery-hairline shrink-0"
            >
              <button
                type="button"
                onClick={() => setArchSurface('light')}
                aria-pressed={!isArchDark}
                className={`min-h-[34px] px-4 py-1 rounded-pill text-[12.5px] ui-press ${
                  !isArchDark
                    ? 'bg-seniat-blue text-white font-semibold'
                    : 'text-ink-primary/80 hover:text-ink-primary font-medium'
                }`}
              >
                Claro · #FFFFFF
              </button>
              <button
                type="button"
                onClick={() => setArchSurface('dark')}
                aria-pressed={isArchDark}
                className={`min-h-[34px] px-4 py-1 rounded-pill text-[12.5px] ui-press ${
                  isArchDark
                    ? 'bg-seniat-blue text-white font-semibold'
                    : 'text-ink-primary/80 hover:text-ink-primary font-medium'
                }`}
              >
                Oscuro · #272F6E
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {OFFICIAL_DISPOSITIONS.map((disp) => (
              <article
                key={disp.id}
                data-surface={isArchDark ? 'dark' : 'light'}
                className={`rounded-gallery border p-7 flex flex-col justify-between surface-switch ${disp.spanClass} ${
                  isArchDark
                    ? 'bg-seniat-blue border-seniat-blue text-white'
                    : 'bg-white border-gallery-hairline text-ink-primary'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[16px] font-semibold tracking-ui">{disp.title}</h4>
                  <span
                    className={`px-3 py-1 rounded-pill text-[11px] font-medium ${
                      isArchDark ? 'bg-white/10 text-white/85' : 'bg-gallery-mist text-seniat-blue'
                    }`}
                  >
                    8 Estrellas
                  </span>
                </div>

                <div className="my-8 min-h-[124px] flex items-center justify-center px-2 overflow-x-auto">
                  <div className="asset-swap" data-swapping={isSwapping}>
                    <SimaLockup
                      proposal={activeProposal}
                      variant={disp.id}
                      surface={archSurface}
                      size={disp.size}
                    />
                  </div>
                </div>

                <p
                  className={`pt-4 border-t border-current/10 text-[12.5px] leading-[1.5] ${
                    isArchDark ? 'text-white/80' : 'text-ink-secondary'
                  }`}
                >
                  {disp.spec}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* 2. CONSTRUCCIÓN GEOMÉTRICA + 3. ÁREA DE SEGURIDAD Y REDUCCIÓN MÍNIMA (PX ONLY) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Construcción Geométrica */}
          <article className="rounded-gallery bg-white border border-gallery-hairline p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-editorial text-ink-primary">
                Construcción Geométrica (Retícula “X”)
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-ink-secondary">
                Estructura modular definida a partir de la unidad base <strong className="font-semibold text-ink-primary">X</strong> (altura de la letra “s” en Georama SemiBold 600), alineación óptica central y ejes proporcionales.
              </p>
            </div>

            <div className="my-6 rounded-[20px] border border-seniat-grid blueprint-grid p-8 sm:p-10 flex items-center justify-center relative overflow-hidden">
              {/* Guide lines */}
              <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-seniat-blue/25" />
              <div aria-hidden="true" className="absolute inset-y-4 left-[36%] w-px border-l border-dashed border-seniat-blue/30" />

              <div className="relative border border-seniat-blue/40 bg-white/85 px-6 py-5">
                <span aria-hidden="true" className="absolute -top-6 left-0 text-[11px] font-semibold text-seniat-blue tabular-nums-georama">
                  Módulo base: {activeProposal.geometrySpecs.gridRatio}
                </span>
                <span aria-hidden="true" className="absolute -bottom-6 right-0 text-[11px] font-medium text-ink-secondary tabular-nums-georama">
                  Radio: {activeProposal.geometrySpecs.cornerRadius}
                </span>
                <div className="asset-swap" data-swapping={isSwapping}>
                  <SimaLockup proposal={activeProposal} variant="horizontal" size="md" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-gallery-hairline/70 text-[12px]">
              <div>
                <span className="block text-ink-secondary">Proporción</span>
                <span className="font-semibold text-ink-primary tabular-nums-georama">
                  {activeProposal.geometrySpecs.gridRatio}
                </span>
              </div>
              <div>
                <span className="block text-ink-secondary">Ángulo</span>
                <span className="font-semibold text-ink-primary tabular-nums-georama">
                  {activeProposal.geometrySpecs.angle}
                </span>
              </div>
              <div>
                <span className="block text-ink-secondary">Radios</span>
                <span className="font-semibold text-ink-primary tabular-nums-georama">
                  {activeProposal.geometrySpecs.cornerRadius}
                </span>
              </div>
              <div>
                <span className="block text-ink-secondary">Tracking</span>
                <span className="font-semibold text-ink-primary tabular-nums-georama">-0.02em</span>
              </div>
            </div>
          </article>

          {/* Área de Seguridad y Reducción Mínima (PX EXCLUSIVAMENTE) */}
          <article className="rounded-gallery bg-white border border-gallery-hairline p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-editorial text-ink-primary">
                Área de Seguridad “1X” y Reducción Mínima (px)
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-ink-secondary">
                Mantenga un resguardo libre mínimo de <strong className="font-semibold text-ink-primary">1X</strong> en los cuatro lados. Tamaños mínimos exclusivos para web y aplicaciones móviles en píxeles.
              </p>
            </div>

            <div className="my-6 rounded-[20px] border border-seniat-grid blueprint-grid py-9 px-6 flex items-center justify-center">
              <div className="relative inline-flex items-center justify-center p-9 sm:p-11 border border-dashed border-seniat-red bg-seniat-red/[0.03]">
                <span aria-hidden="true" className="absolute top-1.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-pill bg-seniat-red text-white text-[10.5px] font-semibold leading-none tabular-nums-georama">
                  1X
                </span>
                <span aria-hidden="true" className="absolute bottom-1.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-pill bg-seniat-red text-white text-[10.5px] font-semibold leading-none tabular-nums-georama">
                  1X
                </span>
                <span aria-hidden="true" className="absolute left-1.5 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded-pill bg-seniat-red text-white text-[10.5px] font-semibold leading-none tabular-nums-georama">
                  1X
                </span>
                <span aria-hidden="true" className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded-pill bg-seniat-red text-white text-[10.5px] font-semibold leading-none tabular-nums-georama">
                  1X
                </span>

                <div className="border border-seniat-blue/40 bg-white px-4 py-3">
                  <div className="asset-swap" data-swapping={isSwapping}>
                    <SimaLockup proposal={activeProposal} variant="sintesis" size="sm" />
                  </div>
                </div>
              </div>
            </div>

            {/* Minimum pixel thresholds (Digital ONLY) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-gallery-hairline/70 text-[12px] tabular-nums-georama">
              <div className="rounded-2xl bg-gallery-mist px-3 py-2.5">
                <span className="block text-ink-secondary">Principal Web</span>
                <span className="font-semibold text-seniat-blue text-[14px]">≥ 120px</span>
              </div>
              <div className="rounded-2xl bg-gallery-mist px-3 py-2.5">
                <span className="block text-ink-secondary">Compacto Mobile</span>
                <span className="font-semibold text-seniat-blue text-[14px]">≥ 88px</span>
              </div>
              <div className="rounded-2xl bg-gallery-mist px-3 py-2.5">
                <span className="block text-ink-secondary">App Icon / UI</span>
                <span className="font-semibold text-seniat-blue text-[14px]">≥ 24px</span>
              </div>
              <div className="rounded-2xl bg-gallery-mist px-3 py-2.5">
                <span className="block text-ink-secondary">Favicon Web</span>
                <span className="font-semibold text-seniat-blue text-[14px]">16px / 32px</span>
              </div>
            </div>
          </article>
        </div>

        {/* 4. VERSIONES DE COLOR (4-Block Grid) */}
        <div className="space-y-4">
          <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
            Versiones de Color
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {COLOR_VERSIONS.map((item) => {
              const isDark = item.surface === 'dark';
              return (
                <article
                  key={item.id}
                  data-surface={item.surface}
                  className={`rounded-gallery border p-7 flex flex-col justify-between ${item.cardClass}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="text-[16px] font-semibold tracking-ui">{item.title}</h4>
                    <span
                      className={`px-3 py-1 rounded-pill text-[11.5px] font-medium tabular-nums-georama ${
                        isDark ? 'bg-white/10 text-white' : 'bg-gallery-mist text-ink-primary'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <div className="my-8 min-h-[104px] flex items-center justify-center">
                    <div className="asset-swap" data-swapping={isSwapping}>
                      <SimaLockup
                        proposal={activeProposal}
                        variant="horizontal"
                        surface={item.surface}
                        tone={item.tone}
                        size="sm"
                      />
                    </div>
                  </div>

                  <p
                    className={`pt-4 border-t border-current/10 text-[13px] leading-[1.5] ${
                      isDark ? 'text-white/80' : 'text-ink-secondary'
                    }`}
                  >
                    {item.caption}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* 5. USO FOTOGRÁFICO (4-Example Matrix) */}
        <div className="space-y-4">
          <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
            Uso Fotográfico en Interfaces y Heroes
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PHOTO_USAGES.map((item) => (
              <article
                key={item.id}
                className="rounded-gallery border border-gallery-hairline bg-white overflow-hidden flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-seniat-blue">
                  <img
                    src={item.photo}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 ${item.overlayClass}`} aria-hidden="true" />

                  <div
                    className={`absolute inset-0 flex ${
                      item.positionClass || 'items-center justify-center p-5'
                    }`}
                  >
                    <div className="asset-swap" data-swapping={isSwapping}>
                      {item.renderLogo(activeProposal)}
                    </div>
                  </div>

                  <span
                    className={`absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-pill text-[11px] font-semibold ${
                      item.allowed
                        ? 'bg-seniat-blue text-white'
                        : 'bg-seniat-red text-white'
                    }`}
                  >
                    {item.allowed ? (
                      <>
                        <IconCheck className="w-3 h-3" /> Permitido
                      </>
                    ) : (
                      <>
                        <IconClose className="w-3 h-3" /> Evitar
                      </>
                    )}
                  </span>
                </div>

                <div className="p-5 flex-1 border-t border-gallery-hairline/70">
                  <h4
                    className={`text-[14.5px] font-semibold tracking-ui ${
                      item.allowed ? 'text-ink-primary' : 'text-seniat-red'
                    }`}
                  >
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[12.5px] leading-[1.5] text-ink-secondary">
                    {item.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 6. MATRIZ DE EJECUCIÓN DIGITAL (Responsive Table with Sticky Headers) */}
        <article className="rounded-gallery bg-white border border-gallery-hairline overflow-hidden">
          <div className="px-7 sm:px-9 py-6 border-b border-gallery-hairline">
            <h3 id="matrix-caption" className="text-[20px] sm:text-[22px] font-semibold tracking-editorial text-ink-primary">
              Matriz de Ejecución Digital
            </h3>
            <p className="mt-1 text-[13.5px] text-ink-secondary">
              Cruce normativo entre variantes oficiales del logotipo y superficies digitales autorizadas.
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="matrix-caption"
            className="sima-table-wrapper"
          >
            <table className="sima-data-table text-left">
              <caption className="sr-only">
                Matriz de ejecución digital: variantes de logotipo frente a superficies de pantalla
              </caption>
              <thead>
                <tr className="border-b border-gallery-hairline text-[12.5px] font-semibold text-ink-primary">
                  <th scope="col" className="py-4 px-6 border-b border-gallery-hairline min-w-[220px]">
                    Variante del Logotipo
                  </th>
                  {EXECUTION_MATRIX_COLUMNS.map((col) => (
                    <th
                      key={col.key}
                      scope="col"
                      className="py-4 px-4 text-center border-b border-gallery-hairline whitespace-nowrap"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gallery-hairline/70">
                {EXECUTION_MATRIX_ROWS.map((row) => (
                  <tr key={row.variant}>
                    <th scope="row" className="py-4 px-6 font-normal text-left">
                      <span className="block text-[14px] font-semibold text-ink-primary">
                        {row.variant}
                      </span>
                      <span className="block text-[12px] text-ink-secondary mt-0.5">
                        {row.note}
                      </span>
                    </th>
                    {EXECUTION_MATRIX_COLUMNS.map((col) => {
                      const allowed = row.values[col.key];
                      return (
                        <td
                          key={col.key}
                          data-label={col.label}
                          className="py-4 px-4 text-center"
                        >
                          {allowed ? (
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-pill bg-seniat-blue text-white">
                              <IconCheck className="w-4 h-4" />
                              <span className="sr-only">Permitido</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-pill bg-gallery-mist border border-gallery-hairline text-seniat-red">
                              <IconClose className="w-4 h-4" />
                              <span className="sr-only">No permitido</span>
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* 7. RESPONSIVE (4 Breakpoints) */}
        <div className="space-y-4">
          <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
            Sistema Responsive (4 Breakpoints)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <article className="rounded-gallery bg-white border border-gallery-hairline p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-seniat-blue">Desktop</span>
                <span className="text-ink-secondary tabular-nums-georama">≥ 1024px</span>
              </div>
              <div className="my-7 min-h-[104px] flex items-center justify-center overflow-x-auto">
                <div className="asset-swap" data-swapping={isSwapping}>
                  <SimaLockup proposal={activeProposal} variant="extendida" size="xs" />
                </div>
              </div>
              <p className="pt-3 border-t border-gallery-hairline/70 text-[12.5px] text-ink-secondary">
                Versión completa con descriptor en cabeceras web y portales.
              </p>
            </article>

            <article className="rounded-gallery bg-white border border-gallery-hairline p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-seniat-blue">Tablet</span>
                <span className="text-ink-secondary tabular-nums-georama">640–1023px</span>
              </div>
              <div className="my-7 min-h-[104px] flex items-center justify-center">
                <div className="asset-swap" data-swapping={isSwapping}>
                  <SimaLockup proposal={activeProposal} variant="horizontal" size="xs" />
                </div>
              </div>
              <p className="pt-3 border-t border-gallery-hairline/70 text-[12.5px] text-ink-secondary">
                Disposición principal optimizada para confrontadores y reconocedores.
              </p>
            </article>

            <article className="rounded-gallery bg-white border border-gallery-hairline p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-seniat-blue">Mobile</span>
                <span className="text-ink-secondary tabular-nums-georama">&lt; 640px</span>
              </div>
              <div className="my-7 min-h-[104px] flex items-center justify-center">
                <div className="asset-swap" data-swapping={isSwapping}>
                  <SimaLockup proposal={activeProposal} variant="sintesis" size="sm" />
                </div>
              </div>
              <p className="pt-3 border-t border-gallery-hairline/70 text-[12.5px] text-ink-secondary">
                Síntesis compacta horizontal sin descriptor para barras móviles.
              </p>
            </article>

            <article className="rounded-gallery bg-white border border-gallery-hairline p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-seniat-blue">Favicon / App</span>
                <span className="text-ink-secondary tabular-nums-georama">16–64px</span>
              </div>
              <div className="my-7 min-h-[104px] flex flex-col items-center justify-center gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-14 h-14 rounded-2xl bg-gallery-mist border border-gallery-hairline flex items-center justify-center p-2.5">
                    <div className="asset-swap w-full h-full" data-swapping={isSwapping}>
                      <IsotipoAsset proposal={activeProposal} surface="light" className="w-full h-full" />
                    </div>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-seniat-blue flex items-center justify-center p-2.5">
                    <div className="asset-swap w-full h-full" data-swapping={isSwapping}>
                      <IsotipoAsset proposal={activeProposal} surface="dark" tone="mono-white" className="w-full h-full" />
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-gallery-mist border border-gallery-hairline text-[11px] text-ink-primary">
                  <IsotipoAsset proposal={activeProposal} className="w-3.5 h-3.5" />
                  sima.seniat.gob.ve
                </span>
              </div>
              <p className="pt-3 border-t border-gallery-hairline/70 text-[12.5px] text-ink-secondary">
                Solo isotipo puro para ícono de app, avatar y pestaña del navegador.
              </p>
            </article>
          </div>
        </div>

        {/* 8. USOS INCORRECTOS (6 Warning Cards) */}
        <div className="space-y-4">
          <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
            Usos Incorrectos (6 Restricciones Críticas)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INCORRECT_USAGES.map((item) => (
              <article
                key={item.id}
                className="rounded-gallery bg-white border border-gallery-hairline overflow-hidden flex flex-col"
              >
                <div className="relative h-40 bg-gallery-mist/70 flex items-center justify-center px-5 overflow-hidden">
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-pill bg-seniat-red text-white text-[11px] font-semibold">
                    <IconClose className="w-3 h-3" /> No permitido
                  </span>
                  <div className="asset-swap pt-4" data-swapping={isSwapping}>
                    {item.render(activeProposal)}
                  </div>
                </div>
                <div className="p-5 flex-1 border-t border-gallery-hairline/70">
                  <h4 className="text-[14.5px] font-semibold text-seniat-red tracking-ui">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[12.5px] leading-[1.5] text-ink-secondary">
                    {item.rule}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 9. CONVIVENCIA CON OTRAS MARCAS + 10. NOMENCLATURA DE ARTES FINALES DIGITALES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Co-branding Digital */}
          <article className="lg:col-span-6 rounded-gallery bg-white border border-gallery-hairline p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-editorial text-ink-primary">
                Convivencia con Otras Marcas
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-ink-secondary">
                Al convivir con SENIAT u otros entes digitales, separe ambos signos mediante una línea vertical de <strong className="font-semibold text-ink-primary">1px</strong> con margen simétrico de <strong className="font-semibold text-ink-primary">1X</strong> a cada lado y alineación óptica central.
              </p>
            </div>

            <div className="my-6 space-y-4">
              {/* Co-branding sobre fondo claro (#FFFFFF) */}
              <div className="rounded-[20px] border border-gallery-hairline bg-white px-6 py-9 flex items-center justify-center overflow-x-auto">
                <div className="inline-flex items-center gap-6 sm:gap-8 shrink-0">
                  <div className="asset-swap shrink-0" data-swapping={isSwapping}>
                    <SimaLockup proposal={activeProposal} variant="sintesis" surface="light" size="sm" />
                  </div>

                  <span
                    aria-hidden="true"
                    className="w-px h-12 bg-seniat-blue shrink-0"
                  />

                  <div className="flex items-center justify-center shrink-0">
                    <img
                      src={SENIAT_POSITIVE_CHAIN[seniatPosIdx]}
                      alt="Logotipo oficial SENIAT positivo"
                      onError={handleSeniatPosError}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-[46px] sm:h-[50px] w-auto object-contain select-none"
                    />
                  </div>
                </div>
              </div>

              {/* Co-branding sobre fondo oscuro (#272F6E) */}
              <div
                data-surface="dark"
                className="rounded-[20px] border border-seniat-blue bg-seniat-blue px-6 py-9 flex items-center justify-center overflow-x-auto"
              >
                <div className="inline-flex items-center gap-6 sm:gap-8 shrink-0">
                  <div className="asset-swap shrink-0" data-swapping={isSwapping}>
                    <SimaLockup proposal={activeProposal} variant="sintesis" surface="dark" size="sm" />
                  </div>

                  <span
                    aria-hidden="true"
                    className="w-px h-12 bg-white/60 shrink-0"
                  />

                  <div className="flex items-center justify-center shrink-0">
                    <img
                      src={SENIAT_NEGATIVE_CHAIN[seniatNegIdx]}
                      alt="Logotipo oficial SENIAT negativo"
                      onError={handleSeniatNegError}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-[46px] sm:h-[50px] w-auto object-contain select-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <p className="pt-4 border-t border-gallery-hairline/70 text-[12.5px] text-ink-secondary">
              Igualar siempre la altura visual (masa óptica) entre SIMA y la marca aliada; nunca subordinar el área de seguridad 1X.
            </p>
          </article>

          {/* Nomenclatura de Artes Finales Digitales */}
          <article className="lg:col-span-6 rounded-gallery bg-white border border-gallery-hairline p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-editorial text-ink-primary">
                Nomenclatura de Artes Finales Digitales
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-ink-secondary">
                Convención obligatoria para repositorios web, kits UI y despliegues en pantalla.
              </p>

              {/* Naming Anatomy */}
              <div className="mt-4 rounded-2xl bg-gallery-mist border border-gallery-hairline/70 p-4">
                <p className="text-[12px] font-semibold text-seniat-blue mb-2">
                  Anatomía de archivo
                </p>
                <div className="flex flex-wrap items-center gap-1.5 text-[12.5px] font-semibold tabular-nums-georama">
                  <span className="px-2.5 py-1 rounded-pill bg-seniat-blue text-white">[Marca]</span>
                  <span className="text-ink-secondary">_</span>
                  <span className="px-2.5 py-1 rounded-pill bg-white border border-gallery-hairline text-ink-primary">[Variante]</span>
                  <span className="text-ink-secondary">_</span>
                  <span className="px-2.5 py-1 rounded-pill bg-white border border-gallery-hairline text-ink-primary">[Color]</span>
                  <span className="text-ink-secondary">_</span>
                  <span className="px-2.5 py-1 rounded-pill bg-white border border-gallery-hairline text-ink-primary">[Resolución/Uso]</span>
                  <span className="text-ink-secondary">.</span>
                  <span className="px-2.5 py-1 rounded-pill bg-seniat-yellow text-seniat-blue">[ext]</span>
                </div>
              </div>
            </div>

            {/* Folder Tree */}
            <div className="my-5 space-y-3 text-[12.5px] tabular-nums-georama">
              {FILE_TREE.map((branch) => (
                <div key={branch.folder} className="rounded-2xl bg-gallery-mist/60 border border-gallery-hairline/60 p-3.5">
                  <div className="flex items-center gap-2 font-semibold text-seniat-blue">
                    <IconFolder className="w-4 h-4 shrink-0" />
                    <span>SIMA_Kit_Digital/{branch.folder}</span>
                  </div>
                  <ul className="mt-2 ml-6 space-y-1 text-ink-secondary">
                    {branch.files.map((file) => (
                      <li key={file} className="flex items-center gap-2">
                        <IconFile className="w-3.5 h-3.5 text-ink-secondary/70 shrink-0" />
                        <span>{file}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Digital Formats Only */}
            <div className="pt-4 border-t border-gallery-hairline/70 flex flex-wrap items-center gap-2 text-[12px]">
              <span className="font-medium text-ink-secondary">Formatos autorizados:</span>
              {['SVG (Vector Web)', 'PNG (@1x/@2x)', 'WebP (UI Rápido)', 'ICO (Favicon)'].map((fmt) => (
                <span
                  key={fmt}
                  className="px-3 py-1 rounded-pill bg-gallery-mist text-ink-primary font-medium"
                >
                  {fmt}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
