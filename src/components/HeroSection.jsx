import React from 'react';
import IsotipoAsset from './IsotipoAsset.jsx';
import { WordmarkWidthStars } from './SimaLockup.jsx';
import { IconLink } from './CustomsIcons.jsx';

export default function HeroSection({
  activeProposal,
  isSwapping,
  onCopyShareLink,
}) {
  return (
    <section
      id="hero"
      aria-labelledby="heading-hero"
      className="bg-gallery-white py-20 sm:py-24 lg:py-[112px]"
    >
      <div className="max-w-[920px] mx-auto px-5 sm:px-8 flex flex-col items-center text-center">
        {/* Protagonist Active Isotipo + Official Typographic Lockup + 8 Stars */}
        <div
          className="asset-swap flex flex-col items-center"
          data-swapping={isSwapping}
        >
          <div className="flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 rounded-gallery bg-gallery-mist border border-gallery-hairline/70 p-6 sm:p-8">
            <IsotipoAsset
              proposal={activeProposal}
              eager
              className="w-full h-full"
            />
          </div>

          {/* Official SIMA Typographic Composition + 8 Institutional Stars */}
          <div className="mt-7 sm:mt-8 flex flex-col items-center">
            <span className="text-[52px] sm:text-[68px] font-semibold tracking-sima lowercase leading-[0.9] text-seniat-blue">
              sima
            </span>
            <span className="mt-2.5 text-[14px] sm:text-[16px] font-light lowercase tracking-[0.01em] text-seniat-blue/80">
              sistema integrado de manejo aduanero
            </span>
            <WordmarkWidthStars
              wordmarkClassName="text-[52px] sm:text-[68px] leading-[0.9]"
              starClassName="w-[9.5px] h-[9.5px] sm:w-[11.5px] sm:h-[11.5px]"
              colorClassName="text-seniat-blue"
              className="mt-3"
            />
          </div>
        </div>

        {/* Subtle 1px Gallery Hairline Divider */}
        <div className="my-9 sm:my-10 w-16 h-px bg-gallery-hairline" aria-hidden="true" />

        {/* Compact Apple Hero Scale Headline & Claim */}
        <h1
          id="heading-hero"
          className="text-[36px] sm:text-[52px] lg:text-[62px] font-bold tracking-display leading-[1.05] text-ink-primary max-w-[18ch]"
        >
          Guía Rápida de Identidad Visual
        </h1>

        <p className="mt-4 sm:mt-5 text-[18px] sm:text-[22px] font-light tracking-ui leading-[1.35] text-ink-secondary max-w-[44ch]">
          Modernización, automatización y digitalización
        </p>

        {/* Surgical SENIAT Blue Pill Action + Direct Share Link */}
        <div className="mt-9 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#logotipo"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-pill bg-seniat-blue text-white text-[14px] font-medium tracking-ui ui-press"
          >
            Explorar normativa
          </a>
          <button
            type="button"
            onClick={() => onCopyShareLink(activeProposal.id)}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-pill bg-gallery-mist border border-gallery-hairline text-ink-primary text-[14px] font-medium tracking-ui hover:border-seniat-blue ui-press"
          >
            <IconLink className="w-4 h-4 text-seniat-blue" />
            <span className="tabular-nums-georama">
              {activeProposal.name} · {activeProposal.queryParam}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
