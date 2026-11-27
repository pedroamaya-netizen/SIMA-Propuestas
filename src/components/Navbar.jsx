import React, { useRef } from 'react';
import { NAV_LINKS, PROPOSALS } from '../data/brandData.js';
import { IconMenu } from './CustomsIcons.jsx';

export default function Navbar({
  selectedOption,
  activeSection,
  onSelectOption,
  onSelectSection,
}) {
  const mobilePopoverRef = useRef(null);

  const closeMobilePopover = () => {
    const el = mobilePopoverRef.current;
    if (el && typeof el.hidePopover === 'function') {
      try {
        el.hidePopover();
      } catch {
        // already closed
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 gallery-navbar">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        {/* Left: Brand Title "sima" */}
        <a
          href="#hero"
          className="inline-flex items-baseline gap-2 shrink-0 text-seniat-blue tracking-sima lowercase focus-visible:rounded-full"
          aria-label="SIMA — Ir al inicio de la guía"
        >
          <span className="text-[21px] font-semibold leading-none">sima</span>
          <span className="hidden sm:inline text-[12px] font-normal tracking-ui uppercase text-ink-secondary">
            SENIAT
          </span>
        </a>

        {/* Center: Clean Frameless Section Links (Desktop) */}
        <nav aria-label="Navegación de secciones" className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_LINKS.map((link) => {
            const isCurrent = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => onSelectSection?.(link.id)}
                aria-current={isCurrent ? 'location' : undefined}
                className={`relative py-1 text-[13px] tracking-ui nav-link-transition ${
                  isCurrent
                    ? 'text-seniat-blue font-semibold'
                    : 'text-ink-secondary hover:text-ink-primary font-normal'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[17px] h-[2px] bg-seniat-blue nav-indicator-transition ${
                    isCurrent ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Pill Selector (Propuesta 1 / 2 / 3) + Mobile Nav Popover Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Selector global de propuesta SIMA"
            className="inline-flex items-center p-0.5 rounded-pill bg-gallery-mist border border-gallery-hairline"
          >
            {PROPOSALS.map((proposal) => {
              const isActive = selectedOption === proposal.id;
              return (
                <button
                  key={proposal.id}
                  type="button"
                  onClick={() => onSelectOption(proposal.id)}
                  aria-pressed={isActive}
                  className={`min-h-[34px] px-3 sm:px-3.5 py-1 rounded-pill text-[12px] tracking-ui whitespace-nowrap ui-press ${
                    isActive
                      ? 'bg-seniat-blue text-white font-semibold'
                      : 'text-ink-primary/80 hover:text-ink-primary font-medium'
                  }`}
                >
                  <span className="hidden sm:inline">{proposal.shortLabel}</span>
                  <span className="sm:hidden">P{proposal.compactLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile / Tablet Native Popover Trigger */}
          <button
            type="button"
            popoverTarget="sima-mobile-nav"
            popoverTargetAction="toggle"
            aria-controls="sima-mobile-nav"
            aria-label="Abrir índice de secciones"
            className="lg:hidden inline-flex items-center justify-center min-w-[38px] min-h-[38px] rounded-pill border border-gallery-hairline bg-white text-ink-primary ui-press"
          >
            <IconMenu className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Native Popover Navigation Sheet (Narrow Viewports) */}
      <nav
        ref={mobilePopoverRef}
        id="sima-mobile-nav"
        popover="auto"
        aria-label="Secciones de la guía"
        className="nav-mobile-popover"
      >
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-gallery-navBorder">
          <span className="text-[12px] font-semibold tracking-ui text-ink-secondary">
            Secciones de la Guía
          </span>
          <button
            type="button"
            popoverTarget="sima-mobile-nav"
            popoverTargetAction="hide"
            className="px-3 py-1 rounded-pill text-[12px] font-medium bg-gallery-mist text-ink-primary ui-press"
          >
            Cerrar
          </button>
        </div>
        <ul className="space-y-1">
          {NAV_LINKS.map((link) => {
            const isCurrent = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isCurrent ? 'location' : undefined}
                  onClick={() => {
                    onSelectSection?.(link.id);
                    closeMobilePopover();
                  }}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl text-[15px] tracking-ui ui-press ${
                    isCurrent
                      ? 'bg-seniat-blue text-white font-semibold'
                      : 'text-ink-primary hover:bg-gallery-mist font-medium'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`text-[12px] tabular-nums-georama ${
                      isCurrent ? 'text-white/75' : 'text-ink-secondary'
                    }`}
                  >
                    {link.number}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
