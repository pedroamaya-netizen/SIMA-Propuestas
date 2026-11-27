import React from 'react';
import { PROPOSALS } from '../data/brandData.js';
import IsotipoAsset from './IsotipoAsset.jsx';
import { IconCheck, IconLink } from './CustomsIcons.jsx';

export default function Section00Proposals({
  selectedOption,
  activeProposal,
  onSelectOption,
  onCopyShareLink,
}) {
  return (
    <section
      id="propuestas"
      aria-labelledby="heading-propuestas"
      className="bg-gallery-mist py-14 sm:py-20 lg:py-[90px] border-b border-gallery-hairline/70"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-[60ch]">
            <h2
              id="heading-propuestas"
              className="text-[28px] sm:text-[36px] lg:text-[40px] font-semibold tracking-editorial leading-[1.1] text-ink-primary"
            >
              00 — Comparativa Previa
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] font-normal leading-[1.55] text-ink-secondary">
              Seleccione una de las tres propuestas de isotipo para actualizar automáticamente toda la guía y generar su enlace directo.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onCopyShareLink(activeProposal.id)}
            className="self-start md:self-auto inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-pill bg-white border border-gallery-hairline text-[13px] font-medium text-seniat-blue tracking-ui hover:border-seniat-blue ui-press shrink-0"
          >
            <IconLink className="w-3.5 h-3.5" />
            <span className="tabular-nums-georama">Copiar enlace {activeProposal.queryParam}</span>
          </button>
        </div>

        {/* 3 Pure Flat White Cards (#ffffff on #f5f5f7, radius 28px, shadowless) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {PROPOSALS.map((proposal) => {
            const isActive = selectedOption === proposal.id;
            return (
              <button
                key={proposal.id}
                type="button"
                onClick={() => onSelectOption(proposal.id)}
                aria-pressed={isActive}
                className={`group text-left bg-white rounded-gallery p-6 sm:p-7 flex flex-col justify-between border-[1.5px] gallery-interactive-card ${
                  isActive
                    ? 'border-seniat-blue'
                    : 'border-gallery-hairline'
                }`}
              >
                {/* Top Meta Row */}
                <div className="flex items-center justify-between gap-3 w-full">
                  <span className="text-[13px] font-semibold tracking-ui text-ink-primary tabular-nums-georama">
                    {proposal.name}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-pill text-[11.5px] font-medium tracking-ui nav-link-transition ${
                      isActive
                        ? 'bg-seniat-blue text-white'
                        : 'bg-gallery-mist text-ink-primary/80'
                    }`}
                  >
                    {isActive && <IconCheck className="w-3 h-3" />}
                    <span>{isActive ? 'Activa' : 'Seleccionar'}</span>
                  </span>
                </div>

                {/* Intact Isotipo Display Stage */}
                <div className="my-8 sm:my-10 flex items-center justify-center h-36 sm:h-40 w-full">
                  <IsotipoAsset
                    proposal={proposal}
                    eager
                    className="w-28 h-28 sm:w-32 sm:h-32"
                  />
                </div>

                {/* Bottom Caption */}
                <div className="pt-4 border-t border-gallery-hairline/70 w-full">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-semibold tracking-ui text-ink-primary">
                      {proposal.subtitle}
                    </span>
                    <span className="text-[12px] font-normal text-ink-secondary tabular-nums-georama shrink-0">
                      {proposal.fileName}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] font-normal leading-[1.5] text-ink-secondary">
                    {proposal.morphologyNote}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
