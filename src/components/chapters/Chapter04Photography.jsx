import React, { useState } from 'react';
import { PHOTOS } from '../../data/brandData.js';
import { ChapterBanner, SubSectionHeader } from '../ChapterHeader.jsx';
import { CUSTOMS_ICONS, IconCheck, IconClose } from '../CustomsIcons.jsx';
import SimaLockup from '../SimaLockup.jsx';

const PHOTO_FRAMINGS = [
  {
    code: 'PLANO 01',
    title: 'Plano General · Operaciones Portuarias / Aéreas',
    photo: PHOTOS.portWide,
    focalPoint: 'Intersección tercio inferior derecho · Cielo limpio superior',
    description:
      'Muestra escala, orden logístico y capacidad operativa con al menos 35% de espacio negativo para inserción de titulares o logotipo SIMA.',
  },
  {
    code: 'PLANO 02',
    title: 'Plano Medio · Funcionarios y Agentes Aduanales',
    photo: PHOTOS.customsAgents,
    focalPoint: 'Tercios verticales activos · Luz natural lateral',
    description:
      'Retrato documental espontáneo con tecnología en uso. Proyecta transparencia, eficiencia humana y modernidad institucional.',
  },
  {
    code: 'PLANO 03',
    title: 'Plano Detalle (Macro) · Contenedores, Sellos y Tecnología',
    photo: PHOTOS.cargoMacro,
    focalPoint: 'Líneas geométricas paralelas · Enfoque selectivo',
    description:
      'Resalta precisión técnica, trazabilidad digital, sellos de seguridad y texturas industriales con geometría limpia.',
  },
];

export default function Chapter04Photography({ activeProposal }) {
  const [showThirdsGrid, setShowThirdsGrid] = useState(true);
  const [iconSurface, setIconSurface] = useState('light');
  const isIconDark = iconSurface === 'dark';

  return (
    <section className="border-b border-seniat-grid bg-white">
      <ChapterBanner
        id="cap-04"
        number="04"
        title="Fotografía y Recursos Gráficos"
        subtitle="Dirección fotográfica aduanera, moodboard institucional, iconografía lineal y recursos geométricos del sistema SENIAT/SIMA."
        accentColor="#C12037"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 divide-y divide-seniat-grid">
        {/* ============================================================
            04.1 PLANOS FOTOGRÁFICOS (CON REGLA DE TERCIOS)
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s04-1"
            code="04.1"
            title="Planos Fotográficos"
            description="Tres encuadres oficiales que estructuran la narrativa visual de SIMA bajo la regla de tercios para asegurar equilibrio y espacio negativo funcional."
            rightSlot={
              <button
                type="button"
                onClick={() => setShowThirdsGrid((v) => !v)}
                className={`px-3.5 py-2 text-[12px] font-medium border rounded-sm transition-colors ${
                  showThirdsGrid
                    ? 'bg-seniat-blue text-white border-seniat-blue'
                    : 'bg-white text-seniat-blue border-seniat-grid hover:border-seniat-blue'
                }`}
              >
                {showThirdsGrid ? 'Ocultar regla de tercios' : 'Mostrar regla de tercios'}
              </button>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 border border-seniat-grid bg-seniat-grid gap-px">
            {PHOTO_FRAMINGS.map((frame) => (
              <div key={frame.code} className="bg-white flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-seniat-blueDark">
                  <img
                    src={frame.photo}
                    alt={frame.title}
                    className="w-full h-full object-cover"
                  />

                  {/* Rule of Thirds Grid Overlay */}
                  {showThirdsGrid && (
                    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                      <div className="absolute top-1/3 left-0 right-0 h-px bg-white/65" />
                      <div className="absolute top-2/3 left-0 right-0 h-px bg-white/65" />
                      <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/65" />
                      <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/65" />
                      {/* Power points */}
                      <span className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-seniat-yellow bg-seniat-blue/60" />
                      <span className="absolute top-1/3 left-2/3 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-seniat-yellow bg-seniat-blue/60" />
                      <span className="absolute top-2/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-seniat-yellow bg-seniat-blue/60" />
                      <span className="absolute top-2/3 left-2/3 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-seniat-yellow bg-seniat-blue/60" />
                    </div>
                  )}

                  <span className="absolute top-3 left-3 px-2 py-0.5 bg-seniat-blue/90 text-white text-[10px] font-mono font-semibold uppercase tracking-wider">
                    {frame.code}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-[15.5px] font-semibold text-seniat-black">{frame.title}</h4>
                    <p className="mt-1.5 text-[12.5px] font-light text-seniat-muted leading-relaxed">
                      {frame.description}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-seniat-grid/80 text-[11px] font-mono text-seniat-blue">
                    {frame.focalPoint}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================
            04.2 ESTILO FOTOGRÁFICO (MOODBOARD DE 5 ESCENAS + ATRIBUTOS)
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s04-2"
            code="04.2"
            title="Estilo Fotográfico (Moodboard Institucional)"
            description="Collage de referencia tonal y compositiva acompañado de atributos obligatorios y prácticas visuales a evitar."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-seniat-grid bg-seniat-grid gap-px">
            {/* 5-Scene Editorial Collage */}
            <div className="lg:col-span-8 bg-white p-4 sm:p-5">
              <div className="grid grid-cols-6 gap-2.5">
                <div className="col-span-4 aspect-[16/10] overflow-hidden relative bg-seniat-surface">
                  <img
                    src={PHOTOS.portWide}
                    alt="Operación portuaria diurna limpia"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-white/90 text-seniat-blue text-[10px] font-semibold">
                    01 · Puerto diurno
                  </span>
                </div>

                <div className="col-span-2 aspect-[4/5] sm:aspect-auto overflow-hidden relative bg-seniat-surface">
                  <img
                    src={PHOTOS.customsAgents}
                    alt="Agentes aduanales con tablet"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-white/90 text-seniat-blue text-[10px] font-semibold">
                    02 · Equipo
                  </span>
                </div>

                <div className="col-span-2 aspect-[4/3] overflow-hidden relative bg-seniat-surface">
                  <img
                    src={PHOTOS.cargoMacro}
                    alt="Detalle macro contenedor y sensor"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-white/90 text-seniat-blue text-[10px] font-semibold">
                    03 · Precisión
                  </span>
                </div>

                <div className="col-span-2 aspect-[4/3] overflow-hidden relative bg-seniat-surface">
                  <img
                    src={PHOTOS.airportDusk}
                    alt="Terminal aérea en hora azul"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-seniat-blue/90 text-white text-[10px] font-semibold">
                    04 · Hora azul
                  </span>
                </div>

                <div className="col-span-2 aspect-[4/3] overflow-hidden relative bg-seniat-surface">
                  <img
                    src={PHOTOS.lobbyBright}
                    alt="Arquitectura institucional luminosa"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-white/90 text-seniat-blue text-[10px] font-semibold">
                    05 · Espacios
                  </span>
                </div>
              </div>
            </div>

            {/* Attributes + Avoid Sidebar */}
            <div className="lg:col-span-4 bg-white flex flex-col divide-y divide-seniat-grid">
              <div className="p-6 flex-1">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700 mb-4">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white inline-flex items-center justify-center">
                    <IconCheck className="w-3 h-3" />
                  </span>
                  Atributos Fotográficos
                </div>
                <ul className="space-y-3 text-[13px]">
                  {[
                    { t: 'Luz natural', d: 'Iluminación diurna equilibrada o hora azul limpia.' },
                    { t: 'Orden y transparencia', d: 'Encuadres geométricos, horizontes rectos y claridad.' },
                    { t: 'Tonos limpios', d: 'Predominio de blancos, grises neutros y acentos azul marino.' },
                    { t: 'Autenticidad operativa', d: 'Escenas reales con tecnología aduanera en funcionamiento.' },
                  ].map((item) => (
                    <li key={item.t} className="leading-snug">
                      <span className="font-semibold text-seniat-black">{item.t}:</span>{' '}
                      <span className="font-light text-seniat-muted">{item.d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 bg-red-50/35 flex-1">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-red mb-4">
                  <span className="w-5 h-5 rounded-full bg-seniat-red text-white inline-flex items-center justify-center">
                    <IconClose className="w-3 h-3" />
                  </span>
                  Evitar
                </div>
                <ul className="space-y-2.5 text-[12.5px] text-seniat-ink">
                  <li className="flex items-start gap-2">
                    <span className="text-seniat-red font-bold">×</span>
                    <span>Filtros saturados, HDR agresivo o viñetas pesadas.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-seniat-red font-bold">×</span>
                    <span>Poses artificiales de banco de imágenes mirando rígidamente a cámara.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-seniat-red font-bold">×</span>
                    <span>Ambientes oscuros, desordenados o con contaminación visual.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-seniat-red font-bold">×</span>
                    <span>Logotipos comerciales visibles de navieras o marcas ajenas.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            04.3 RECURSOS CORPORATIVOS (8 ICONOS + TRAMAS ISO + CURVAS)
            ============================================================ */}
        <div className="py-14 sm:py-16 space-y-12">
          <SubSectionHeader
            id="s04-3"
            code="04.3"
            title="Recursos Corporativos"
            description="Sistema completo de iconografía lineal aduanera, tramas isométricas derivadas del isotipo y contenedores con curva orgánica inferior propios del SENIAT."
            rightSlot={
              <div className="inline-flex border border-seniat-grid bg-seniat-surface p-0.5 rounded-sm">
                <button
                  type="button"
                  onClick={() => setIconSurface('light')}
                  className={`px-3 py-1.5 text-[12px] font-medium rounded-sm ${
                    !isIconDark ? 'bg-white text-seniat-blue shadow-sm' : 'text-seniat-muted'
                  }`}
                >
                  Claro (#FFFFFF)
                </button>
                <button
                  type="button"
                  onClick={() => setIconSurface('dark')}
                  className={`px-3 py-1.5 text-[12px] font-medium rounded-sm ${
                    isIconDark ? 'bg-seniat-blue text-white shadow-sm' : 'text-seniat-muted'
                  }`}
                >
                  Azul (#1A1F53)
                </button>
              </div>
            }
          />

          {/* 8 Linear Customs Icons */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue mb-3">
              Iconografía Lineal Aduanera · 8 Iconos Base (24×24px · Trazo 1.5px)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-seniat-grid bg-seniat-grid gap-px">
              {CUSTOMS_ICONS.map((icon) => (
                <div key={icon.id} className="bg-white flex flex-col">
                  <div
                    className={`relative h-32 flex items-center justify-center transition-colors ${
                      isIconDark
                        ? 'bg-seniat-blue text-seniat-yellow swiss-grid-dark'
                        : 'bg-white text-seniat-blue swiss-grid-bg'
                    }`}
                  >
                    <span
                      className={`absolute top-2.5 left-3 text-[10px] font-mono ${
                        isIconDark ? 'text-white/45' : 'text-seniat-muted'
                      }`}
                    >
                      {icon.code}
                    </span>
                    <div
                      className={`w-14 h-14 flex items-center justify-center border border-dashed ${
                        isIconDark ? 'border-white/20' : 'border-seniat-grid'
                      }`}
                    >
                      {icon.render('w-8 h-8')}
                    </div>
                  </div>
                  <div className="p-4 border-t border-seniat-grid bg-white flex-1">
                    <p className="text-[13.5px] font-semibold text-seniat-black">{icon.name}</p>
                    <p className="mt-0.5 text-[11.5px] font-light text-seniat-muted leading-snug">
                      {icon.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Isometric Patterns Derived from Isotipo */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue mb-3">
              Tramas Isométricas Sutiles (Derivadas de la Geometría a 30° del Isotipo)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 border border-seniat-grid bg-seniat-grid gap-px">
              <div className="isometric-pattern-light p-8 min-h-[190px] flex flex-col justify-between relative overflow-hidden">
                <span className="text-[10.5px] font-mono uppercase tracking-wider text-seniat-blue bg-white/85 px-2.5 py-1 border border-seniat-grid self-start">
                  Trama Clara · #F4F5F8 + 6% #1A1F53
                </span>
                <div className="my-4">
                  <SimaLockup proposal={activeProposal} variant="sintesis" surface="light" size="sm" />
                </div>
                <p className="text-[11.5px] text-seniat-muted bg-white/80 px-2.5 py-1 self-start">
                  Fondos de sección, portadillas de reportes y diapositivas institucionales.
                </p>
              </div>

              <div className="isometric-pattern-dark p-8 min-h-[190px] flex flex-col justify-between relative overflow-hidden text-white">
                <span className="text-[10.5px] font-mono uppercase tracking-wider text-seniat-yellow bg-seniat-blueDark/80 px-2.5 py-1 border border-white/15 self-start">
                  Trama Institucional · #1A1F53 + 7% #FFFFFF
                </span>
                <div className="my-4">
                  <SimaLockup proposal={activeProposal} variant="sintesis" surface="dark" size="sm" />
                </div>
                <p className="text-[11.5px] text-white/75 bg-seniat-blueDark/70 px-2.5 py-1 self-start">
                  Cabeceras digitales, portadas de manuales, vallas y pantallas de bienvenida.
                </p>
              </div>
            </div>
          </div>

          {/* SENIAT Organic Lower-Curve Containers */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue mb-3">
              Contenedores Institucionales con Curva Orgánica Inferior (Sistema SENIAT)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 border border-seniat-grid bg-seniat-grid gap-px">
              {/* Container 1: Authorized #1A1F53 with SIMA full-color logo & Yellow arc */}
              <div className="bg-white flex flex-col overflow-hidden">
                <div className="relative bg-seniat-blue text-white px-6 pt-7 pb-12">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-seniat-yellow">
                    Cabecera Portal SIMA
                  </span>
                  <div className="mt-4">
                    <SimaLockup proposal={activeProposal} variant="sintesis" surface="dark" size="sm" />
                  </div>
                  <svg viewBox="0 0 400 36" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-7" aria-hidden="true">
                    <path d="M0,6 Q200,38 400,6 L400,36 L0,36 Z" fill="#FFFFFF" />
                    <path d="M0,4 Q200,36 400,4" fill="none" stroke="#FFC60A" strokeWidth="3" />
                  </svg>
                </div>
                <div className="px-5 py-4 bg-white">
                  <p className="text-[13px] font-semibold text-seniat-black">Curva Azul + Filete Amarillo</p>
                  <p className="text-[11.5px] font-light text-seniat-muted mt-0.5">
                    Fondo #1A1F53 autorizado para logotipo full-color con texto blanco.
                  </p>
                </div>
              </div>

              {/* Container 2: Institutional Notice (Text-only on Red, respecting Recurso 4!) */}
              <div className="bg-white flex flex-col overflow-hidden">
                <div className="relative bg-seniat-red text-white px-6 pt-7 pb-12">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">
                    Comunicado Normativo · Solo Texto
                  </span>
                  <p className="mt-3 text-[18px] font-semibold leading-snug tracking-[-0.015em]">
                    Actualización Arancelaria 2026
                  </p>
                  <p className="mt-1 text-[11.5px] font-light text-white/85">
                    Sin logotipo full-color sobre rojo (regla Recurso 4).
                  </p>
                  <svg viewBox="0 0 400 36" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-7" aria-hidden="true">
                    <path d="M0,8 Q160,36 400,2 L400,36 L0,36 Z" fill="#FFFFFF" />
                    <path d="M0,6 Q160,34 400,0" fill="none" stroke="#E8B45D" strokeWidth="2.5" />
                  </svg>
                </div>
                <div className="px-5 py-4 bg-white">
                  <p className="text-[13px] font-semibold text-seniat-black">Curva de Alerta Roja + Ocre</p>
                  <p className="text-[11.5px] font-light text-seniat-muted mt-0.5">
                    Uso exclusivamente tipográfico o con versión monocromática blanca 100%.
                  </p>
                </div>
              </div>

              {/* Container 3: Light White/Surface Container with SIMA full-color logo */}
              <div className="bg-white flex flex-col overflow-hidden">
                <div className="relative bg-seniat-surface text-seniat-blue px-6 pt-7 pb-12">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-seniat-blue/70">
                    Módulo Editorial Claro
                  </span>
                  <div className="mt-4">
                    <SimaLockup proposal={activeProposal} variant="sintesis" surface="light" size="sm" />
                  </div>
                  <svg viewBox="0 0 400 36" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-7" aria-hidden="true">
                    <path d="M0,10 Q240,36 400,8 L400,36 L0,36 Z" fill="#FFFFFF" />
                    <path d="M0,8 Q240,34 400,6" fill="none" stroke="#1A1F53" strokeWidth="2" />
                  </svg>
                </div>
                <div className="px-5 py-4 bg-white">
                  <p className="text-[13px] font-semibold text-seniat-black">Curva Neutra + Filete #1A1F53</p>
                  <p className="text-[11.5px] font-light text-seniat-muted mt-0.5">
                    Ideal para fichas técnicas, formularios e informes descargables.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
