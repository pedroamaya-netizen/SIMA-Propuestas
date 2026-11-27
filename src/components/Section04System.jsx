import React, { useState } from 'react';
import { CUSTOMS_ICONS, IconCheck, IconClose } from './CustomsIcons.jsx';
import IsotipoAsset from './IsotipoAsset.jsx';
import SimaLockup from './SimaLockup.jsx';

const PROHIBITED_CASES = [
  {
    id: 'stretch',
    title: 'Deformar o estirar',
    rule: 'Nunca altere la relación de aspecto del isotipo ni del bloque tipográfico.',
    bgClass: 'bg-gallery-mist',
    render: (proposal) => (
      <div style={{ transform: 'scale(1.45, 0.58)' }}>
        <SimaLockup proposal={proposal} variant="sintesis" size="sm" />
      </div>
    ),
  },
  {
    id: 'yellow-bg',
    title: 'Fondo Amarillo o Rojo',
    rule: 'Sobre #FFC60A o #C12037 el isotipo tricolor pierde contraste y desaparece una de sus capas.',
    bgClass: 'bg-seniat-yellow',
    render: (proposal) => (
      <SimaLockup proposal={proposal} variant="sintesis" size="sm" />
    ),
  },
  {
    id: 'rotate',
    title: 'Rotar o inclinar',
    rule: 'La marca SIMA debe permanecer siempre en eje horizontal de 0° sin inclinaciones.',
    bgClass: 'bg-gallery-mist',
    render: (proposal) => (
      <div className="-rotate-12">
        <SimaLockup proposal={proposal} variant="sintesis" size="sm" />
      </div>
    ),
  },
  {
    id: 'recolor',
    title: 'Alterar colores del isotipo',
    rule: 'Queda prohibido aplicar filtros, tintes o cambiar los colores oficiales del archivo original.',
    bgClass: 'bg-gallery-mist',
    render: (proposal) => (
      <SimaLockup
        proposal={proposal}
        variant="sintesis"
        size="sm"
        isotipoImgStyle={{ filter: 'hue-rotate(155deg) saturate(1.35)' }}
      />
    ),
  },
];

export default function Section04System({ activeProposal, isSwapping }) {
  const [iconDark, setIconDark] = useState(false);

  return (
    <section
      id="sistema"
      aria-labelledby="heading-sistema"
      className="bg-gallery-white py-16 sm:py-20 lg:py-[90px]"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-12 lg:space-y-16">
        {/* Section Heading */}
        <div className="max-w-[64ch]">
          <h2
            id="heading-sistema"
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold tracking-editorial leading-[1.1] text-ink-primary"
          >
            04 — Sistema Gráfico y Restricciones
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] font-normal leading-[1.55] text-ink-secondary">
            Recursos contenedores con la curva institucional SENIAT, iconografía lineal de operaciones aduaneras y control normativo de uso correcto frente a usos no permitidos.
          </p>
        </div>

        {/* 1. Institutional Containers with Soft Bottom Curve (SENIAT Style) */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
              Contenedores Institucionales con Curva SENIAT
            </h3>
            <span className="text-[13px] text-ink-secondary">
              Borde inferior curvo plano · Sin degradados ni sombras
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Dark Institutional Blue Curved Container */}
            <div className="rounded-gallery border border-gallery-hairline bg-gallery-mist overflow-hidden flex flex-col justify-between">
              <div
                data-surface="dark"
                className="relative bg-seniat-blue text-white pt-10 px-8 pb-16 sm:px-10"
              >
                <div className="flex items-center justify-between gap-3 mb-7">
                  <span className="text-[12px] font-medium text-white/75 tracking-ui">
                    Cabecera Institucional · #1A1F53
                  </span>
                  <span className="w-2.5 h-2.5 rounded-pill bg-seniat-yellow" aria-hidden="true" />
                </div>

                <div className="asset-swap" data-swapping={isSwapping}>
                  <SimaLockup
                    proposal={activeProposal}
                    variant="horizontal"
                    surface="dark"
                    size="sm"
                  />
                </div>

                <p className="mt-6 text-[14px] font-light text-white/80 max-w-[40ch] leading-[1.5]">
                  Contenedor rector para portadas, encabezados de portales y comunicaciones oficiales del SENIAT.
                </p>

                {/* Signature SENIAT Soft Bottom Curve */}
                <svg
                  viewBox="0 0 600 44"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-full h-9 block"
                >
                  <path d="M0,10 Q300,44 600,10 L600,44 L0,44 Z" fill="#F5F5F7" />
                  <path
                    d="M0,9 Q300,43 600,9"
                    fill="none"
                    stroke="#FFC60A"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>

              <div className="px-8 sm:px-10 py-6 flex items-center justify-between gap-4 text-[13px]">
                <span className="font-medium text-ink-primary">
                  Curva inferior suave + línea de acento #FFC60A
                </span>
                <span className="text-ink-secondary tabular-nums-georama shrink-0">
                  Radio 28px
                </span>
              </div>
            </div>

            {/* Light Gallery Curved Container with Institutional Blue Base */}
            <div className="rounded-gallery border border-gallery-hairline bg-seniat-blue overflow-hidden flex flex-col justify-between">
              <div className="relative bg-white text-ink-primary pt-10 px-8 pb-16 sm:px-10">
                <div className="flex items-center justify-between gap-3 mb-7">
                  <span className="text-[12px] font-medium text-ink-secondary tracking-ui">
                    Tarjeta Editorial · #FFFFFF
                  </span>
                  <span className="w-2.5 h-2.5 rounded-pill bg-seniat-red" aria-hidden="true" />
                </div>

                <div className="flex items-center gap-4">
                  <div className="asset-swap shrink-0" data-swapping={isSwapping}>
                    <IsotipoAsset proposal={activeProposal} className="w-12 h-12" />
                  </div>
                  <div>
                    <p className="text-[18px] font-semibold tracking-ui text-seniat-blue">
                      Despacho Aduanero Digital
                    </p>
                    <p className="text-[13.5px] text-ink-secondary mt-0.5">
                      Control unificado de manifiestos y trazabilidad en tiempo real.
                    </p>
                  </div>
                </div>

                {/* Signature SENIAT Soft Bottom Curve into Navy */}
                <svg
                  viewBox="0 0 600 44"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-full h-9 block"
                >
                  <path d="M0,10 Q300,44 600,10 L600,44 L0,44 Z" fill="#1A1F53" />
                  <path
                    d="M0,9 Q300,43 600,9"
                    fill="none"
                    stroke="#C12037"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>

              <div
                data-surface="dark"
                className="px-8 sm:px-10 py-6 flex items-center justify-between gap-4 text-[13px] text-white"
              >
                <span className="font-medium">
                  Cierre institucional en #1A1F53 con arco #C12037
                </span>
                <span className="text-white/75 tabular-nums-georama shrink-0">
                  SENIAT
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Linear Customs Iconography (Importación, Exportación, Puerto, Aeropuerto, Carga) */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
                Iconografía Lineal Aduanera
              </h3>
              <p className="mt-1.5 text-[14.5px] text-ink-secondary">
                Trazo uniforme de 1.5px sobre retícula óptica 24×24 con terminaciones redondeadas.
              </p>
            </div>

            <div
              role="group"
              aria-label="Superficie de la iconografía lineal"
              className="self-start sm:self-auto inline-flex p-1 rounded-pill bg-gallery-mist border border-gallery-hairline"
            >
              <button
                type="button"
                onClick={() => setIconDark(false)}
                aria-pressed={!iconDark}
                className={`min-h-[34px] px-3.5 py-1 rounded-pill text-[12.5px] ui-press ${
                  !iconDark
                    ? 'bg-seniat-blue text-white font-semibold'
                    : 'text-ink-secondary font-medium'
                }`}
              >
                Claro
              </button>
              <button
                type="button"
                onClick={() => setIconDark(true)}
                aria-pressed={iconDark}
                className={`min-h-[34px] px-3.5 py-1 rounded-pill text-[12.5px] ui-press ${
                  iconDark
                    ? 'bg-seniat-blue text-white font-semibold'
                    : 'text-ink-secondary font-medium'
                }`}
              >
                #1A1F53
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CUSTOMS_ICONS.map((icon) => (
              <div
                key={icon.id}
                data-surface={iconDark ? 'dark' : 'light'}
                className={`rounded-gallery border p-6 flex flex-col justify-between surface-switch ${
                  iconDark
                    ? 'bg-seniat-blue border-seniat-blue text-white'
                    : 'bg-gallery-mist border-gallery-hairline/70 text-ink-primary'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-medium tabular-nums-georama ${
                      iconDark ? 'text-white/65' : 'text-ink-secondary'
                    }`}
                  >
                    {icon.code}
                  </span>
                </div>

                <div className="my-7 flex items-center justify-center">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                      iconDark
                        ? 'bg-white/10 text-white'
                        : 'bg-white border border-gallery-hairline/70 text-seniat-blue'
                    }`}
                  >
                    {icon.render('w-8 h-8')}
                  </div>
                </div>

                <div>
                  <h4 className="text-[15.5px] font-semibold tracking-ui">
                    {icon.name}
                  </h4>
                  <p
                    className={`mt-1 text-[12.5px] leading-[1.45] ${
                      iconDark ? 'text-white/75' : 'text-ink-secondary'
                    }`}
                  >
                    {icon.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Uso Correcto vs. Usos No Permitidos (Active Asset) */}
        <div className="space-y-6">
          <div className="max-w-[60ch]">
            <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
              Uso Correcto vs. Usos No Permitidos
            </h3>
            <p className="mt-1.5 text-[14.5px] text-ink-secondary">
              Validación directa aplicada sobre la <strong className="font-semibold text-ink-primary">{activeProposal.name}</strong> ({activeProposal.fileName}).
            </p>
          </div>

          {/* Correct Usages Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-gallery border border-gallery-hairline bg-white p-7 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-seniat-blue text-white text-[12px] font-medium">
                  <IconCheck className="w-3.5 h-3.5" />
                  Uso correcto · Fondo Blanco
                </span>
                <span className="text-[12px] text-ink-secondary tabular-nums-georama">#FFFFFF</span>
              </div>
              <div className="my-8 flex items-center justify-center min-h-[96px]">
                <div className="asset-swap" data-swapping={isSwapping}>
                  <SimaLockup proposal={activeProposal} variant="horizontal" surface="light" size="sm" />
                </div>
              </div>
              <p className="text-[13px] text-ink-secondary leading-[1.5]">
                Isotipo original intacto acompañado de tipografía en Azul Institucional (#1A1F53) y área de resguardo 1x.
              </p>
            </div>

            <div
              data-surface="dark"
              className="rounded-gallery border border-seniat-blue bg-seniat-blue text-white p-7 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-white text-seniat-blue text-[12px] font-semibold">
                  <IconCheck className="w-3.5 h-3.5" />
                  Uso correcto · Fondo Institucional
                </span>
                <span className="text-[12px] text-white/75 tabular-nums-georama">#1A1F53</span>
              </div>
              <div className="my-8 flex items-center justify-center min-h-[96px]">
                <div className="asset-swap" data-swapping={isSwapping}>
                  <SimaLockup proposal={activeProposal} variant="horizontal" surface="dark" size="sm" />
                </div>
              </div>
              <p className="text-[13px] text-white/80 leading-[1.5]">
                Sobre #1A1F53, el texto “sima” y el descriptor pasan a blanco puro (#FFFFFF) sin modificar los colores del isotipo.
              </p>
            </div>
          </div>

          {/* Prohibited Usages Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROHIBITED_CASES.map((item) => (
              <div
                key={item.id}
                className="rounded-gallery border border-gallery-hairline bg-white overflow-hidden flex flex-col"
              >
                <div
                  className={`relative h-40 px-5 flex items-center justify-center overflow-hidden ${item.bgClass}`}
                >
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-pill bg-seniat-red text-white text-[11px] font-semibold">
                    <IconClose className="w-3 h-3" />
                    No permitido
                  </span>
                  <div className="asset-swap pt-5" data-swapping={isSwapping}>
                    {item.render(activeProposal)}
                  </div>
                </div>

                <div className="p-5 flex-1 border-t border-gallery-hairline/70">
                  <h4 className="text-[15px] font-semibold tracking-ui text-seniat-red">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[12.5px] leading-[1.5] text-ink-secondary">
                    {item.rule}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
