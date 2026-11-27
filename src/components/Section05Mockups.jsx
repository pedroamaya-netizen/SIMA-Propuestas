import React, { useState } from 'react';
import { MOCKUPS } from '../data/brandData.js';
import IsotipoAsset from './IsotipoAsset.jsx';
import SimaLockup from './SimaLockup.jsx';
import { IconMonitor, IconSmartphone, IconTablet } from './CustomsIcons.jsx';

export default function Section05Mockups({ activeProposal, isSwapping }) {
  const [desktopIdx, setDesktopIdx] = useState(0);
  const [tabletFilter, setTabletFilter] = useState('all'); // 'all' | 'portrait' | 'landscape'
  const [mobileView, setMobileView] = useState('devices'); // 'devices' | 'splash'

  const activeDesktop = MOCKUPS.desktop[desktopIdx] || MOCKUPS.desktop[0];
  const visibleTablets =
    tabletFilter === 'all'
      ? MOCKUPS.tablet
      : MOCKUPS.tablet.filter((t) => t.orientation === tabletFilter);

  return (
    <section
      id="aplicaciones"
      aria-labelledby="heading-aplicaciones"
      className="bg-gallery-mist py-16 sm:py-20 lg:py-[90px]"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-12 lg:space-y-14">
        {/* Section Heading */}
        <div className="max-w-[66ch]">
          <h2
            id="heading-aplicaciones"
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold tracking-editorial leading-[1.1] text-ink-primary"
          >
            05 — Aplicaciones Digitales (Ecosistema Multiplataforma)
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] font-normal leading-[1.55] text-ink-secondary">
            Implementación real de la identidad <strong className="font-semibold text-ink-primary">{activeProposal.name}</strong> ({activeProposal.fileName}) sobre las pantallas operativas de SIMA en escritorio, tabletas de confrontación/reconocimiento y dispositivos móviles.
          </p>
        </div>

        {/* A) MOCKUPS DESKTOP */}
        <article className="rounded-gallery bg-white border border-gallery-hairline p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-seniat-blue mb-1.5">
                <IconMonitor className="w-4 h-4" />
                <span>05.A · Entorno Web / Desktop</span>
              </div>
              <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
                Mockups Desktop — Portal Web SIMA
              </h3>
              <p className="mt-1 text-[14px] text-ink-secondary">
                Variante horizontal principal en la barra superior clara y negativa blanca en zonas oscuras institucionales.
              </p>
            </div>

            <div
              role="group"
              aria-label="Seleccionar vista de escritorio"
              className="self-start md:self-auto inline-flex p-1 rounded-pill bg-gallery-mist border border-gallery-hairline shrink-0"
            >
              {MOCKUPS.desktop.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDesktopIdx(idx)}
                  aria-pressed={desktopIdx === idx}
                  className={`min-h-[34px] px-3.5 py-1 rounded-pill text-[12.5px] ui-press whitespace-nowrap ${
                    desktopIdx === idx
                      ? 'bg-seniat-blue text-white font-semibold'
                      : 'text-ink-primary/80 hover:text-ink-primary font-medium'
                  }`}
                >
                  Vista 0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Flat Browser Hardware Frame */}
          <div className="rounded-[24px] border border-gallery-hairline bg-gallery-mist overflow-hidden">
            {/* Browser Chrome + Integrated Active SIMA Brand Bar */}
            <div className="px-5 py-3 bg-gallery-nav border-b border-gallery-navBorder flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-pill bg-gallery-hairline" />
                <span className="w-2.5 h-2.5 rounded-pill bg-gallery-hairline" />
                <span className="w-2.5 h-2.5 rounded-pill bg-gallery-hairline" />
              </div>

              <div className="px-4 py-1 rounded-pill bg-white border border-gallery-navBorder text-[11.5px] text-ink-secondary tabular-nums-georama">
                https://sima.seniat.gob.ve/panel-operativo
              </div>

              <span className="text-[11.5px] font-medium text-ink-secondary hidden sm:inline">
                {activeDesktop.label}
              </span>
            </div>

            {/* Brand Application Strip (Light Horizontal + Dark Negative Comparison) */}
            <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-gallery-hairline bg-white">
              <div className="sm:col-span-4 bg-seniat-blue text-white px-5 py-3 flex items-center justify-between" data-surface="dark">
                <div className="asset-swap" data-swapping={isSwapping}>
                  <SimaLockup proposal={activeProposal} variant="sintesis" surface="dark" tone="mono-white" size="xs" />
                </div>
                <span className="text-[10.5px] text-white/70">Sidebar Oscuro</span>
              </div>
              <div className="sm:col-span-8 bg-white px-5 py-3 flex items-center justify-between gap-3">
                <div className="asset-swap" data-swapping={isSwapping}>
                  <SimaLockup proposal={activeProposal} variant="horizontal" surface="light" size="xs" />
                </div>
                <span className="text-[11px] font-medium text-seniat-blue px-3 py-1 rounded-pill bg-gallery-mist shrink-0">
                  Header Web · Horizontal
                </span>
              </div>
            </div>

            {/* Real Captured Desktop Screen */}
            <div className="bg-white">
              <img
                src={activeDesktop.file}
                alt={`Captura real SIMA Desktop — ${activeDesktop.label}`}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block object-contain"
              />
            </div>
          </div>
        </article>

        {/* B) MOCKUPS TABLET (Vertical y Horizontal) */}
        <article className="rounded-gallery bg-white border border-gallery-hairline p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-seniat-blue mb-1.5">
                <IconTablet className="w-4 h-4" />
                <span>05.B · Tabletas Operativas (Confrontador y Reconocedor)</span>
              </div>
              <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
                Mockups Tablet — Vertical y Horizontal
              </h3>
              <p className="mt-1 text-[14px] text-ink-secondary">
                Adaptación de la variante principal en barras institucionales #1A1F53 para inspección y confrontación en patio aduanero.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filtrar orientación de tabletas"
              className="self-start md:self-auto inline-flex p-1 rounded-pill bg-gallery-mist border border-gallery-hairline shrink-0"
            >
              {[
                { id: 'all', label: 'Todas (5)' },
                { id: 'landscape', label: 'Horizontal' },
                { id: 'portrait', label: 'Vertical' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTabletFilter(tab.id)}
                  aria-pressed={tabletFilter === tab.id}
                  className={`min-h-[34px] px-3.5 py-1 rounded-pill text-[12.5px] ui-press whitespace-nowrap ${
                    tabletFilter === tab.id
                      ? 'bg-seniat-blue text-white font-semibold'
                      : 'text-ink-primary/80 hover:text-ink-primary font-medium'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {visibleTablets.map((tablet) => {
              const isLandscape = tablet.orientation === 'landscape';
              return (
                <div
                  key={tablet.id}
                  className={`rounded-gallery bg-gallery-mist border border-gallery-hairline/80 p-5 sm:p-6 flex flex-col justify-between ${
                    isLandscape ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-[14px] font-semibold text-ink-primary">
                      {tablet.label}
                    </span>
                    <span className="px-3 py-1 rounded-pill bg-white border border-gallery-hairline text-[11.5px] text-ink-secondary">
                      {isLandscape ? 'Orientación Horizontal' : 'Orientación Vertical'}
                    </span>
                  </div>

                  {/* Flat Tablet Hardware Bezel */}
                  <div
                    className={`mx-auto w-full rounded-[26px] bg-ink-primary p-2.5 sm:p-3 ${
                      isLandscape ? 'max-w-[920px]' : 'max-w-[420px]'
                    }`}
                  >
                    <div className="rounded-[18px] overflow-hidden bg-white">
                      {/* Integrated SIMA Tablet Header */}
                      <div
                        data-surface="dark"
                        className="px-4 py-2.5 bg-seniat-blue text-white flex items-center justify-between gap-2"
                      >
                        <div className="asset-swap" data-swapping={isSwapping}>
                          <SimaLockup
                            proposal={activeProposal}
                            variant={isLandscape ? 'horizontal' : 'sintesis'}
                            surface="dark"
                            tone="mono-white"
                            size="xs"
                          />
                        </div>
                        <span className="text-[10.5px] text-white/75">
                          App Tablet · SENIAT
                        </span>
                      </div>

                      <img
                        src={tablet.file}
                        alt={`Captura real SIMA Tablet — ${tablet.label}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto block object-contain"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        {/* C) MOCKUPS MOBILE (iOS / Android + Splash & Menú con Isotipo) */}
        <article className="rounded-gallery bg-white border border-gallery-hairline p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-seniat-blue mb-1.5">
                <IconSmartphone className="w-4 h-4" />
                <span>05.C · Aplicaciones Móviles (iOS y Android)</span>
              </div>
              <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
                Mockups Mobile — Navbar Compacta y Splash
              </h3>
              <p className="mt-1 text-[14px] text-ink-secondary">
                Variante compacta en la barra superior de validación de pases e isotipo protagonista en la pantalla de carga y menú.
              </p>
            </div>

            <div
              role="group"
              aria-label="Modo de visualización móvil"
              className="self-start md:self-auto inline-flex p-1 rounded-pill bg-gallery-mist border border-gallery-hairline shrink-0"
            >
              <button
                type="button"
                onClick={() => setMobileView('devices')}
                aria-pressed={mobileView === 'devices'}
                className={`min-h-[34px] px-3.5 py-1 rounded-pill text-[12.5px] ui-press ${
                  mobileView === 'devices'
                    ? 'bg-seniat-blue text-white font-semibold'
                    : 'text-ink-primary/80 font-medium'
                }`}
              >
                Pantallas Operativas + Splash
              </button>
              <button
                type="button"
                onClick={() => setMobileView('splash')}
                aria-pressed={mobileView === 'splash'}
                className={`min-h-[34px] px-3.5 py-1 rounded-pill text-[12.5px] ui-press ${
                  mobileView === 'splash'
                    ? 'bg-seniat-blue text-white font-semibold'
                    : 'text-ink-primary/80 font-medium'
                }`}
              >
                Enfoque Splash &amp; Menú
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {/* Splash & Menu Smartphone Frame (Active Isotipo) */}
            <div className="rounded-gallery bg-gallery-mist border border-gallery-hairline/80 p-5 flex flex-col items-center">
              <div className="w-full flex items-center justify-between text-[12.5px] mb-4">
                <span className="font-semibold text-ink-primary">Splash / Menú App</span>
                <span className="px-2.5 py-0.5 rounded-pill bg-white border border-gallery-hairline text-seniat-blue text-[11px] font-medium">
                  Isotipo puro
                </span>
              </div>

              <div className="w-full max-w-[260px] rounded-[34px] bg-ink-primary p-2.5">
                <div
                  data-surface="dark"
                  className="rounded-[26px] bg-seniat-blue text-white min-h-[470px] px-6 py-8 flex flex-col items-center justify-between text-center pattern-isometric-dark"
                >
                  <div className="w-20 h-4 rounded-pill bg-black/50" aria-hidden="true" />

                  <div className="flex flex-col items-center">
                    <div className="w-24 h-24 rounded-[24px] bg-white p-4 flex items-center justify-center">
                      <div className="asset-swap w-full h-full" data-swapping={isSwapping}>
                        <IsotipoAsset proposal={activeProposal} surface="light" className="w-full h-full" />
                      </div>
                    </div>
                    <span className="mt-5 text-[32px] font-semibold tracking-sima lowercase leading-none">
                      sima
                    </span>
                    <span className="mt-1.5 text-[10.5px] font-light lowercase text-white/75 max-w-[22ch]">
                      sistema integrado de manejo aduanero
                    </span>
                  </div>

                  <div className="w-full space-y-2">
                    <div className="w-full py-2.5 rounded-pill bg-white text-seniat-blue text-[12px] font-semibold">
                      Escanear Pase de Salida
                    </div>
                    <span className="block text-[10px] text-white/60">
                      SENIAT · Control Móvil
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Real Mobile Captures: iPhone 14 Pro & Pixel 7 Pro */}
            {MOCKUPS.mobile.map((phone) => (
              <div
                key={phone.id}
                className={`rounded-gallery bg-gallery-mist border border-gallery-hairline/80 p-5 flex flex-col items-center nav-indicator-transition ${
                  mobileView === 'splash' ? 'opacity-65' : 'opacity-100'
                }`}
              >
                <div className="w-full flex items-center justify-between text-[12.5px] mb-4">
                  <span className="font-semibold text-ink-primary">{phone.label}</span>
                  <span className="px-2.5 py-0.5 rounded-pill bg-white border border-gallery-hairline text-ink-secondary text-[11px]">
                    Navbar Compacta
                  </span>
                </div>

                <div className="w-full max-w-[260px] rounded-[34px] bg-ink-primary p-2.5">
                  <div className="rounded-[26px] overflow-hidden bg-white">
                    {/* Mobile Compact Top Navbar with Active SIMA Synthesis Lockup */}
                    <div
                      data-surface="dark"
                      className="px-4 pt-3 pb-2.5 bg-seniat-blue text-white flex items-center justify-between"
                    >
                      <div className="asset-swap" data-swapping={isSwapping}>
                        <SimaLockup
                          proposal={activeProposal}
                          variant="sintesis"
                          surface="dark"
                          tone="mono-white"
                          size="xs"
                        />
                      </div>
                      <span className="text-[10px] text-white/75 tabular-nums-georama">
                        {phone.platform}
                      </span>
                    </div>

                    <img
                      src={phone.file}
                      alt={`Captura real SIMA Mobile — ${phone.label}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block object-contain"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* D) COMPOSICIÓN ECOSISTEMA MULTIPLATAFORMA */}
        <article className="rounded-gallery bg-white border border-gallery-hairline p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[12.5px] font-semibold text-seniat-blue">
                05.D · Vista Panorámica Unificada
              </span>
              <h3 className="mt-1 text-[22px] sm:text-[26px] font-semibold tracking-editorial text-ink-primary">
                Composición Ecosistema Multiplataforma
              </h3>
              <p className="mt-1 text-[14px] text-ink-secondary">
                Coherencia total de <strong className="font-semibold text-ink-primary">{activeProposal.name}</strong> entre portal web de escritorio, tableta de confrontación y terminal móvil.
              </p>
            </div>
            <span className="px-3.5 py-1.5 rounded-pill bg-gallery-mist text-[12px] font-medium text-seniat-blue tabular-nums-georama self-start sm:self-auto">
              Desktop + Tablet + Mobile
            </span>
          </div>

          {/* Panoramic Multi-Device Gallery Stage */}
          <div className="rounded-[24px] bg-gallery-mist border border-gallery-hairline/70 p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              {/* Desktop Primary (7 cols) */}
              <div className="lg:col-span-7">
                <div className="rounded-[20px] bg-ink-primary p-2">
                  <div className="rounded-[14px] overflow-hidden bg-white">
                    <div className="px-4 py-2 bg-white border-b border-gallery-hairline flex items-center justify-between">
                      <div className="asset-swap" data-swapping={isSwapping}>
                        <SimaLockup proposal={activeProposal} variant="horizontal" size="xs" />
                      </div>
                      <span className="text-[10px] text-ink-secondary">Desktop · Principal</span>
                    </div>
                    <img
                      src={MOCKUPS.desktop[0].file}
                      alt="Ecosistema SIMA — Escritorio"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block object-contain"
                    />
                  </div>
                </div>
                <p className="mt-2.5 text-[12px] text-ink-secondary text-center">
                  Desktop Web · Variante Horizontal Principal
                </p>
              </div>

              {/* Tablet Horizontal (3 cols) */}
              <div className="lg:col-span-3">
                <div className="rounded-[18px] bg-ink-primary p-2">
                  <div className="rounded-[12px] overflow-hidden bg-white">
                    <div data-surface="dark" className="px-3 py-1.5 bg-seniat-blue text-white flex items-center justify-between">
                      <div className="asset-swap" data-swapping={isSwapping}>
                        <SimaLockup proposal={activeProposal} variant="sintesis" surface="dark" tone="mono-white" size="xs" />
                      </div>
                    </div>
                    <img
                      src={MOCKUPS.tablet[1].file}
                      alt="Ecosistema SIMA — Tableta Confrontador"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block object-contain"
                    />
                  </div>
                </div>
                <p className="mt-2.5 text-[12px] text-ink-secondary text-center">
                  Tablet · Variante Adaptada
                </p>
              </div>

              {/* Mobile Compact (2 cols) */}
              <div className="lg:col-span-2">
                <div className="max-w-[190px] mx-auto rounded-[24px] bg-ink-primary p-1.5">
                  <div className="rounded-[18px] overflow-hidden bg-white">
                    <div data-surface="dark" className="px-2.5 py-1.5 bg-seniat-blue text-white flex items-center justify-center">
                      <div className="asset-swap" data-swapping={isSwapping}>
                        <IsotipoAsset proposal={activeProposal} surface="dark" tone="mono-white" className="w-5 h-5" />
                      </div>
                    </div>
                    <img
                      src={MOCKUPS.mobile[0].file}
                      alt="Ecosistema SIMA — Mobile iPhone"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block object-contain"
                    />
                  </div>
                </div>
                <p className="mt-2.5 text-[12px] text-ink-secondary text-center">
                  Mobile · Compacta / Isotipo
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
