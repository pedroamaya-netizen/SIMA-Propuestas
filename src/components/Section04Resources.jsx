import React, { useState } from 'react';
import { PHOTOS } from '../data/brandData.js';
import {
  CUSTOMS_ICONS,
  IconCheck,
  IconClose,
  IconGlobe,
  IconMail,
  IconPhone,
} from './CustomsIcons.jsx';
import IsotipoAsset from './IsotipoAsset.jsx';
import SimaLockup from './SimaLockup.jsx';

const PHOTO_FRAMINGS = [
  {
    code: 'PLANO 01',
    title: 'Plano General · Espacio Negativo',
    photo: PHOTOS.portWide,
    focal: '≥ 35% espacio negativo superior para titulares o logotipo',
    description:
      'Muestra escala operativa portuaria o aérea con horizontes limpios y áreas abiertas para superposición digital.',
  },
  {
    code: 'PLANO 02',
    title: 'Plano Medio · Humano y Operativo',
    photo: PHOTOS.customsAgents,
    focal: 'Tercios verticales activos · Luz natural lateral',
    description:
      'Retrato documental espontáneo de funcionarios interactuando con plataformas digitales en campo.',
  },
  {
    code: 'PLANO 03',
    title: 'Plano Detalle · Precisión y Carga',
    photo: PHOTOS.cargoMacro,
    focal: 'Líneas geométricas paralelas · Enfoque selectivo',
    description:
      'Destaca contenedores, precintos, escáneres y trazabilidad tecnológica con encuadre geométrico.',
  },
];

export default function Section04Resources({ activeProposal, isSwapping }) {
  const [showThirds, setShowThirds] = useState(true);
  const [iconDark, setIconDark] = useState(false);

  return (
    <section
      id="recursos"
      aria-labelledby="heading-recursos"
      className="bg-gallery-white py-16 sm:py-20 lg:py-[90px]"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-14 lg:space-y-16">
        {/* Section Heading */}
        <div className="max-w-[66ch]">
          <h2
            id="heading-recursos"
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold tracking-editorial leading-[1.1] text-ink-primary"
          >
            04 — Fotografía y Recursos Digitales
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] font-normal leading-[1.55] text-ink-secondary">
            Dirección fotográfica aduanera, los 10 íconos lineales de servicio, patrones vectoriales, contenedores SENIAT, avatares y firma de correo HTML.
          </p>
        </div>

        {/* 1. PLANOS FOTOGRÁFICOS (3 Framings + Rule of Thirds Grid) */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
                Planos Fotográficos (Regla de Tercios)
              </h3>
              <p className="mt-1.5 text-[14.5px] text-ink-secondary">
                Tres encuadres oficiales que garantizan equilibrio compositivo y espacio negativo funcional en pantalla.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowThirds((prev) => !prev)}
              aria-pressed={showThirds}
              className={`self-start sm:self-auto min-h-[38px] px-4 py-1.5 rounded-pill text-[12.5px] font-medium border ui-press shrink-0 ${
                showThirds
                  ? 'bg-seniat-blue text-white border-seniat-blue'
                  : 'bg-gallery-mist text-ink-primary border-gallery-hairline'
              }`}
            >
              {showThirds ? 'Ocultar regla de tercios' : 'Mostrar regla de tercios'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {PHOTO_FRAMINGS.map((frame) => (
              <article
                key={frame.code}
                className="rounded-gallery border border-gallery-hairline bg-white overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-seniat-blue">
                  <img
                    src={frame.photo}
                    alt={frame.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />

                  {showThirds && (
                    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                      <div className="absolute top-1/3 inset-x-0 h-px bg-white/70" />
                      <div className="absolute top-2/3 inset-x-0 h-px bg-white/70" />
                      <div className="absolute left-1/3 inset-y-0 w-px bg-white/70" />
                      <div className="absolute left-2/3 inset-y-0 w-px bg-white/70" />
                      <span className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-pill border-2 border-seniat-yellow bg-seniat-blue/70" />
                      <span className="absolute top-1/3 left-2/3 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-pill border-2 border-seniat-yellow bg-seniat-blue/70" />
                      <span className="absolute top-2/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-pill border-2 border-seniat-yellow bg-seniat-blue/70" />
                      <span className="absolute top-2/3 left-2/3 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-pill border-2 border-seniat-yellow bg-seniat-blue/70" />
                    </div>
                  )}

                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-pill bg-seniat-blue/90 text-white text-[11px] font-semibold tabular-nums-georama">
                    {frame.code}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-[16px] font-semibold text-ink-primary tracking-ui">
                      {frame.title}
                    </h4>
                    <p className="mt-1.5 text-[13px] leading-[1.5] text-ink-secondary">
                      {frame.description}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-gallery-hairline/70 text-[12px] font-medium text-seniat-blue">
                    {frame.focal}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 2. ESTILOS FOTOGRÁFICOS (Moodboard + Atributos Clave vs Evitar) */}
        <article className="rounded-gallery bg-gallery-mist border border-gallery-hairline/70 p-6 sm:p-8 lg:p-10">
          <div className="mb-6">
            <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
              Estilos Fotográficos (Moodboard de Dirección de Arte)
            </h3>
            <p className="mt-1.5 text-[14.5px] text-ink-secondary">
              Referencia tonal institucional basada en autenticidad documental, luz natural y tonos neutros limpios.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 5-Photo Editorial Moodboard */}
            <div className="lg:col-span-8 grid grid-cols-6 gap-3">
              <div className="col-span-4 aspect-[16/10] rounded-[20px] overflow-hidden relative bg-white">
                <img src={PHOTOS.portWide} alt="Operación portuaria con luz natural" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-pill bg-white/95 text-seniat-blue text-[11px] font-semibold">
                  01 · Luz natural
                </span>
              </div>
              <div className="col-span-2 rounded-[20px] overflow-hidden relative bg-white min-h-[140px]">
                <img src={PHOTOS.customsAgents} alt="Funcionarios aduaneros espontáneos" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-pill bg-white/95 text-seniat-blue text-[11px] font-semibold">
                  02 · Espontáneo
                </span>
              </div>
              <div className="col-span-2 aspect-[4/3] rounded-[20px] overflow-hidden relative bg-white">
                <img src={PHOTOS.cargoMacro} alt="Detalle técnico de carga" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-pill bg-white/95 text-seniat-blue text-[11px] font-semibold">
                  03 · Precisión
                </span>
              </div>
              <div className="col-span-2 aspect-[4/3] rounded-[20px] overflow-hidden relative bg-seniat-blue">
                <img src={PHOTOS.airportDusk} alt="Aduana aérea en hora azul" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-pill bg-seniat-blue/90 text-white text-[11px] font-semibold">
                  04 · Hora azul
                </span>
              </div>
              <div className="col-span-2 aspect-[4/3] rounded-[20px] overflow-hidden relative bg-white">
                <img src={PHOTOS.lobbyBright} alt="Arquitectura limpia institucional" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-pill bg-white/95 text-seniat-blue text-[11px] font-semibold">
                  05 · Tonos limpios
                </span>
              </div>
            </div>

            {/* Key Attributes vs Avoid */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="rounded-[22px] bg-white border border-gallery-hairline p-6 flex-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-seniat-blue text-white text-[11.5px] font-semibold">
                  <IconCheck className="w-3.5 h-3.5" /> Atributos Clave
                </span>
                <ul className="mt-4 space-y-2.5 text-[13px] text-ink-secondary">
                  <li>
                    <strong className="text-ink-primary font-semibold">Luz natural:</strong> iluminación diurna equilibrada u hora azul limpia.
                  </li>
                  <li>
                    <strong className="text-ink-primary font-semibold">Tonos limpios:</strong> predominio de blancos, grises neutros y azul profundo.
                  </li>
                  <li>
                    <strong className="text-ink-primary font-semibold">Espontáneo:</strong> escenas documentales reales con tecnología en uso.
                  </li>
                </ul>
              </div>

              <div className="rounded-[22px] bg-white border border-gallery-hairline p-6 flex-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-seniat-red text-white text-[11.5px] font-semibold">
                  <IconClose className="w-3.5 h-3.5" /> Evitar
                </span>
                <ul className="mt-4 space-y-2 text-[13px] text-ink-secondary">
                  <li>× Filtros saturados, HDR agresivo o viñetas oscuras.</li>
                  <li>× Poses forzadas de banco de imágenes mirando rígidamente a cámara.</li>
                  <li>× Ruido visual excesivo o marcas comerciales de terceros visibles.</li>
                </ul>
              </div>
            </div>
          </div>
        </article>

        {/* 3. ICONOGRAFÍA LINEAL ADUANERA COMPLETA (10 ÍCONOS: ADU-01 a ADU-10) */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
                Iconografía Lineal Aduanera Completa (10 Servicios)
              </h3>
              <p className="mt-1.5 text-[14.5px] text-ink-secondary">
                Trazo uniforme <strong className="font-semibold text-ink-primary">1.5px</strong> sobre retícula óptica <strong className="font-semibold text-ink-primary">24×24</strong> con terminaciones redondeadas (#272F6E sobre claro / #FFFFFF sobre oscuro).
              </p>
            </div>

            <div
              role="group"
              aria-label="Superficie de los 10 íconos aduaneros"
              className="self-start sm:self-auto inline-flex p-1 rounded-pill bg-gallery-mist border border-gallery-hairline shrink-0"
            >
              <button
                type="button"
                onClick={() => setIconDark(false)}
                aria-pressed={!iconDark}
                className={`min-h-[34px] px-3.5 py-1 rounded-pill text-[12.5px] ui-press ${
                  !iconDark
                    ? 'bg-seniat-blue text-white font-semibold'
                    : 'text-ink-primary/80 font-medium'
                }`}
              >
                Claro (#272F6E)
              </button>
              <button
                type="button"
                onClick={() => setIconDark(true)}
                aria-pressed={iconDark}
                className={`min-h-[34px] px-3.5 py-1 rounded-pill text-[12.5px] ui-press ${
                  iconDark
                    ? 'bg-seniat-blue text-white font-semibold'
                    : 'text-ink-primary/80 font-medium'
                }`}
              >
                Oscuro (#FFFFFF)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {CUSTOMS_ICONS.map((icon) => (
              <article
                key={icon.id}
                data-surface={iconDark ? 'dark' : 'light'}
                className={`rounded-gallery border p-5 flex flex-col justify-between surface-switch ${
                  iconDark
                    ? 'bg-seniat-blue border-seniat-blue text-white'
                    : 'bg-gallery-mist border-gallery-hairline/70 text-ink-primary'
                }`}
              >
                <span
                  className={`text-[11px] font-semibold tabular-nums-georama ${
                    iconDark ? 'text-white/70' : 'text-ink-secondary'
                  }`}
                >
                  {icon.code}
                </span>

                <div className="my-6 flex items-center justify-center">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                      iconDark
                        ? 'bg-white/10 text-white'
                        : 'bg-white border border-gallery-hairline/70 text-seniat-blue'
                    }`}
                  >
                    {icon.render('w-7 h-7')}
                  </div>
                </div>

                <div>
                  <h4 className="text-[15px] font-semibold tracking-ui">{icon.name}</h4>
                  <p
                    className={`mt-1 text-[12px] leading-[1.45] ${
                      iconDark ? 'text-white/80' : 'text-ink-secondary'
                    }`}
                  >
                    {icon.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 4. RECURSOS CORPORATIVOS DIGITALES: PATRONES, CURVA SENIAT Y AVATARES */}
        <div className="space-y-6">
          <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
            Patrones Vectoriales, Contenedores SENIAT y Avatares Digitales
          </h3>

          {/* Subtle Vector Patterns (3 cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-gallery border border-gallery-hairline overflow-hidden bg-white">
              <div className="h-32 pattern-isometric-light border-b border-gallery-hairline/70" aria-hidden="true" />
              <div className="p-5">
                <h4 className="text-[14.5px] font-semibold text-ink-primary">Trama Isométrica Clara (30°)</h4>
                <p className="mt-1 text-[12.5px] text-ink-secondary">
                  Fondo sutil en 6% de opacidad para cabeceras técnicas y pantallas de bienvenida.
                </p>
              </div>
            </div>

            <div className="rounded-gallery border border-seniat-blue overflow-hidden bg-seniat-blue text-white" data-surface="dark">
              <div className="h-32 pattern-isometric-dark border-b border-white/15" aria-hidden="true" />
              <div className="p-5">
                <h4 className="text-[14.5px] font-semibold">Trama Isométrica Oscura (#272F6E)</h4>
                <p className="mt-1 text-[12.5px] text-white/75">
                  Textura geométrica ligera para banners de portada, splash screens y modo oscuro.
                </p>
              </div>
            </div>

            <div className="rounded-gallery border border-gallery-hairline overflow-hidden bg-white">
              <div className="h-32 pattern-dots-light border-b border-gallery-hairline/70" aria-hidden="true" />
              <div className="p-5">
                <h4 className="text-[14.5px] font-semibold text-ink-primary">Retícula de Puntos UI</h4>
                <p className="mt-1 text-[12.5px] text-ink-secondary">
                  Soporte estructural para lienzos interactivos, mapas aduaneros y módulos analíticos.
                </p>
              </div>
            </div>
          </div>

          {/* SENIAT Curved Containers + Digital Avatars */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Curved Container */}
            <div className="lg:col-span-7 rounded-gallery border border-gallery-hairline bg-gallery-mist overflow-hidden flex flex-col justify-between">
              <div data-surface="dark" className="relative bg-seniat-blue text-white pt-9 px-8 pb-16">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[12px] font-medium text-white/75">
                    Contenedor Curvo Institucional · SENIAT
                  </span>
                  <span className="w-2.5 h-2.5 rounded-pill bg-seniat-yellow" aria-hidden="true" />
                </div>
                <div className="asset-swap" data-swapping={isSwapping}>
                  <SimaLockup proposal={activeProposal} variant="horizontal" surface="dark" tone="mono-white" size="sm" />
                </div>
                <p className="mt-5 text-[13.5px] font-light text-white/80 max-w-[44ch]">
                  Borde inferior con curva suave en plano puro (#272F6E + arco #FFC60A) para encabezados de portales y boletines digitales.
                </p>

                <svg viewBox="0 0 600 44" preserveAspectRatio="none" aria-hidden="true" className="absolute bottom-0 left-0 w-full h-9 block">
                  <path d="M0,10 Q300,44 600,10 L600,44 L0,44 Z" fill="#F5F5F7" />
                  <path d="M0,9 Q300,43 600,9" fill="none" stroke="#FFC60A" strokeWidth="2.5" />
                </svg>
              </div>
              <div className="px-8 py-5 flex items-center justify-between text-[13px]">
                <span className="font-medium text-ink-primary">Curva inferior SENIAT sin degradados ni sombras</span>
                <span className="text-ink-secondary tabular-nums-georama">SVG fluido</span>
              </div>
            </div>

            {/* Digital Avatars & App Badges */}
            <div className="lg:col-span-5 rounded-gallery border border-gallery-hairline bg-gallery-mist p-7 flex flex-col justify-between">
              <div>
                <h4 className="text-[17px] font-semibold text-ink-primary tracking-ui">
                  Avatares Digitales y App Icons
                </h4>
                <p className="mt-1 text-[13px] text-ink-secondary">
                  Encuadre centrado con margen interno del 22% para perfiles sociales, correo y plataformas móviles.
                </p>
              </div>

              <div className="my-7 flex flex-wrap items-center justify-around gap-4">
                {/* Circular White Avatar */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-pill bg-white border border-gallery-hairline p-3.5 flex items-center justify-center">
                    <div className="asset-swap w-full h-full" data-swapping={isSwapping}>
                      <IsotipoAsset proposal={activeProposal} className="w-full h-full" />
                    </div>
                  </div>
                  <span className="text-[11.5px] text-ink-secondary">Perfil Claro</span>
                </div>

                {/* Circular Navy Negative Avatar */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-pill bg-seniat-blue p-3.5 flex items-center justify-center">
                    <div className="asset-swap w-full h-full" data-swapping={isSwapping}>
                      <IsotipoAsset proposal={activeProposal} surface="dark" tone="mono-white" className="w-full h-full" />
                    </div>
                  </div>
                  <span className="text-[11.5px] text-ink-secondary">Negativo #272F6E</span>
                </div>

                {/* Squircle App Icon (Clean White Canvas for Full Color Clarity) */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-[18px] bg-white border border-gallery-hairline p-3.5 flex items-center justify-center">
                    <div className="asset-swap w-full h-full" data-swapping={isSwapping}>
                      <IsotipoAsset proposal={activeProposal} surface="light" className="w-full h-full" />
                    </div>
                  </div>
                  <span className="text-[11.5px] text-ink-secondary">App iOS/Android</span>
                </div>
              </div>

              <p className="pt-3 border-t border-gallery-hairline/70 text-[12px] text-ink-secondary tabular-nums-georama">
                Exportar en PNG 512×512px y SVG vectorial.
              </p>
            </div>
          </div>
        </div>

        {/* 5. FIRMA DE CORREO CORPORATIVA HTML */}
        <article className="rounded-gallery border border-gallery-hairline bg-gallery-mist p-6 sm:p-8 lg:p-10">
          <div className="mb-6">
            <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
              Firma de Correo Corporativa HTML
            </h3>
            <p className="mt-1.5 text-[14.5px] text-ink-secondary">
              Maqueta estándar para clientes de correo institucionales con jerarquía Georama, logotipo activo, canales digitales y aviso legal.
            </p>
          </div>

          <div className="rounded-[24px] border border-gallery-hairline bg-white overflow-hidden">
            {/* Email Client Window Header */}
            <div className="px-5 py-3.5 bg-gallery-nav border-b border-gallery-navBorder flex flex-wrap items-center justify-between gap-3 text-[12px]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-pill bg-gallery-hairline" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-pill bg-gallery-hairline" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-pill bg-gallery-hairline" aria-hidden="true" />
                <span className="ml-2 font-semibold text-ink-primary">
                  Re: Validación de Manifiesto DUA-2026-004819
                </span>
              </div>
              <span className="text-ink-secondary">Correo Institucional SENIAT</span>
            </div>

            {/* Email Metadata */}
            <div className="px-6 sm:px-8 py-4 border-b border-gallery-navBorder text-[12.5px] text-ink-secondary space-y-1">
              <p>
                <strong className="font-medium text-ink-primary">De:</strong> Carlos Méndez &lt;cmendez@seniat.gob.ve&gt;
              </p>
              <p>
                <strong className="font-medium text-ink-primary">Para:</strong> Agencia Aduanera Costa Norte &lt;operaciones@costanorte.ve&gt;
              </p>
            </div>

            {/* Email Body + HTML Signature */}
            <div className="px-6 sm:px-8 py-7 space-y-7">
              <p className="text-[14px] leading-[1.6] text-ink-primary max-w-[65ch]">
                Estimado agente aduanal, confirmamos que el expediente electrónico fue confrontado satisfactoriamente en el sistema SIMA. Puede descargar el pase de salida digital desde su panel web o aplicación móvil.
              </p>

              {/* Signature Block */}
              <div className="pt-6 border-t border-gallery-hairline max-w-[680px]">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  {/* Left: Active SIMA Lockup */}
                  <div className="sm:pr-6 sm:border-r border-gallery-hairline shrink-0">
                    <div className="asset-swap" data-swapping={isSwapping}>
                      <SimaLockup proposal={activeProposal} variant="horizontal" surface="light" size="xs" />
                    </div>
                  </div>

                  {/* Right: Typographic Hierarchy & Contact */}
                  <div className="space-y-2.5 min-w-0">
                    <div>
                      <p className="text-[16px] font-semibold text-seniat-blue leading-tight">
                        Carlos Méndez
                      </p>
                      <p className="text-[13px] font-normal text-ink-secondary">
                        Coordinador de Operaciones Digitales · Intendencia Nacional de Aduanas (SENIAT)
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-ink-primary tabular-nums-georama">
                      <span className="inline-flex items-center gap-1.5">
                        <IconPhone className="w-3.5 h-3.5 text-seniat-blue" />
                        +58 212 709 2400
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <IconMail className="w-3.5 h-3.5 text-seniat-blue" />
                        cmendez@seniat.gob.ve
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <IconGlobe className="w-3.5 h-3.5 text-seniat-blue" />
                        sima.seniat.gob.ve
                      </span>
                    </div>

                    {/* Social Pills */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {['@SENIAT_Oficial', 'LinkedIn', 'Portal SIMA'].map((channel) => (
                        <span
                          key={channel}
                          className="px-2.5 py-0.5 rounded-pill bg-gallery-mist border border-gallery-hairline/80 text-[11px] font-medium text-seniat-blue"
                        >
                          {channel}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tricolor Hairline + Legal Disclaimer */}
                <div className="mt-5 pt-4 border-t border-gallery-navBorder space-y-2">
                  <div className="flex h-[2px] w-28 rounded-pill overflow-hidden" aria-hidden="true">
                    <span className="w-1/3 bg-seniat-yellow" />
                    <span className="w-1/3 bg-seniat-blue" />
                    <span className="w-1/3 bg-seniat-red" />
                  </div>
                  <p className="text-[11px] leading-[1.5] text-ink-secondary">
                    Aviso de confidencialidad: Este mensaje y sus archivos adjuntos son para uso exclusivo del destinatario y contienen información oficial del Sistema Integrado de Manejo Aduanero (SIMA — SENIAT). Si recibió este correo por error, notifíquelo al remitente y elimínelo de su sistema.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
