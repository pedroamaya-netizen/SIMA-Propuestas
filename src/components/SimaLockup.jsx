import React from 'react';
import IsotipoAsset from './IsotipoAsset.jsx';

/**
 * Official SIMA Brand Lockups (Manual SENIAT Septiembre 2026)
 *
 * Variants:
 * - 'isotipo'           : Isotipo aislado
 * - 'horizontal'        : Principal Horizontal (Isotipo izq + "sima" + descriptor abajo)
 * - 'vertical'          : Principal Vertical (Isotipo arriba + "sima" + descriptor abajo)
 * - 'sintesis'          : Síntesis Horizontal (Isotipo + "sima" sin descriptor)
 * - 'sintesis-vertical' : Síntesis Vertical (Isotipo arriba + "sima" centrado sin descriptor)
 * - 'extendida'         : Extendida (Isotipo + "sima" | 1px vertical | descriptor a la derecha)
 *
 * Color Coexistence Rule (Recurso 4):
 * - Light authorized surface (#FFFFFF): original tricolor isotipo + #1A1F53 typography
 * - Dark authorized surface (#1A1F53): original tricolor isotipo + #FFFFFF typography
 */
export default function SimaLockup({
  proposal,
  variant = 'horizontal',
  surface = 'light',
  tone = 'original',
  size = 'md',
  className = '',
  customWordmarkClass = '',
  isotipoImgClassName = '',
  isotipoImgStyle,
}) {
  const isDark = surface === 'dark';

  let primaryText = isDark ? 'text-white' : 'text-seniat-blue';
  let descriptorText = isDark ? 'text-white/85' : 'text-seniat-blue/80';
  let dividerColor = isDark ? 'bg-white/35' : 'bg-seniat-blue/25';

  if (tone === 'mono-black') {
    primaryText = 'text-seniat-black';
    descriptorText = 'text-seniat-black/80';
    dividerColor = 'bg-seniat-black/30';
  } else if (tone === 'mono-white') {
    primaryText = 'text-white';
    descriptorText = 'text-white/85';
    dividerColor = 'bg-white/35';
  } else if (tone === 'deboss') {
    primaryText = 'text-[#CBC4B6] drop-shadow-[1px_1px_0px_rgba(255,255,255,0.92)]';
    descriptorText = 'text-[#C2BBAC] drop-shadow-[1px_1px_0px_rgba(255,255,255,0.85)]';
    dividerColor = 'bg-[#CFC8B9]';
  } else if (tone === 'foil-gold') {
    primaryText =
      'bg-gradient-to-br from-[#F9E39A] via-[#D4A143] to-[#FFF2BE] bg-clip-text text-transparent';
    descriptorText = 'text-[#E8C574]/90';
    dividerColor = 'bg-[#E8C574]/50';
  } else if (tone === 'uv-gloss') {
    primaryText = 'text-[#2D3580] drop-shadow-[0_1px_1px_rgba(255,255,255,0.25)]';
    descriptorText = 'text-[#313A8A]/90';
    dividerColor = 'bg-white/15';
  }

  const scaleMap = {
    xs: {
      iconH: 'w-7 h-7',
      iconV: 'w-8 h-8',
      iconSolo: 'w-9 h-9',
      wordmark: 'text-[20px] leading-[0.94]',
      descriptor: 'text-[7.5px] leading-[1.2]',
      gap: 'gap-2',
      dividerH: 'h-5',
      extDescWidth: 'max-w-[96px]',
    },
    sm: {
      iconH: 'w-10 h-10',
      iconV: 'w-11 h-11',
      iconSolo: 'w-14 h-14',
      wordmark: 'text-[26px] leading-[0.94]',
      descriptor: 'text-[9px] leading-[1.24]',
      gap: 'gap-2.5',
      dividerH: 'h-7',
      extDescWidth: 'max-w-[125px]',
    },
    md: {
      iconH: 'w-14 h-14 sm:w-16 sm:h-16',
      iconV: 'w-16 h-16 sm:w-[70px] sm:h-[70px]',
      iconSolo: 'w-20 h-20',
      wordmark: 'text-[36px] sm:text-[42px] leading-[0.92]',
      descriptor: 'text-[10.5px] sm:text-[11.5px] leading-[1.28]',
      gap: 'gap-3.5 sm:gap-4',
      dividerH: 'h-10',
      extDescWidth: 'max-w-[155px]',
    },
    lg: {
      iconH: 'w-16 h-16 sm:w-20 sm:h-20',
      iconV: 'w-20 h-20 sm:w-24 sm:h-24',
      iconSolo: 'w-24 h-24',
      wordmark: 'text-[46px] sm:text-[54px] leading-[0.9]',
      descriptor: 'text-[12px] sm:text-[13.5px] leading-[1.3]',
      gap: 'gap-5',
      dividerH: 'h-12',
      extDescWidth: 'max-w-[185px]',
    },
    hero: {
      iconH: 'w-20 h-20 sm:w-24 sm:h-24',
      iconV: 'w-24 h-24',
      iconSolo: 'w-28 h-28',
      wordmark: 'text-[56px] sm:text-[72px] leading-[0.88]',
      descriptor: 'text-[13px] sm:text-[15px] leading-[1.35]',
      gap: 'gap-5 sm:gap-6',
      dividerH: 'h-14',
      extDescWidth: 'max-w-[210px]',
    },
  };

  const s = scaleMap[size] || scaleMap.md;

  if (variant === 'isotipo') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <IsotipoAsset
          proposal={proposal}
          surface={surface}
          tone={tone}
          className={s.iconSolo}
          imgClassName={isotipoImgClassName}
          imgStyle={isotipoImgStyle}
        />
      </div>
    );
  }

  if (variant === 'vertical') {
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`}>
        <IsotipoAsset
          proposal={proposal}
          surface={surface}
          tone={tone}
          className={s.iconV}
          imgClassName={isotipoImgClassName}
          imgStyle={isotipoImgStyle}
        />
        <span
          className={`mt-2.5 font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${customWordmarkClass}`}
        >
          sima
        </span>
        <span className={`mt-1 font-light lowercase tracking-[0.01em] ${s.descriptor} ${descriptorText}`}>
          sistema integrado de manejo aduanero
        </span>
      </div>
    );
  }

  if (variant === 'sintesis-vertical') {
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`}>
        <IsotipoAsset
          proposal={proposal}
          surface={surface}
          tone={tone}
          className={s.iconV}
          imgClassName={isotipoImgClassName}
          imgStyle={isotipoImgStyle}
        />
        <span
          className={`mt-2 font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${customWordmarkClass}`}
        >
          sima
        </span>
      </div>
    );
  }

  if (variant === 'sintesis') {
    return (
      <div className={`inline-flex items-center ${s.gap} ${className}`}>
        <IsotipoAsset
          proposal={proposal}
          surface={surface}
          tone={tone}
          className={s.iconH}
          imgClassName={isotipoImgClassName}
          imgStyle={isotipoImgStyle}
        />
        <span
          className={`font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${customWordmarkClass}`}
        >
          sima
        </span>
      </div>
    );
  }

  if (variant === 'extendida') {
    return (
      <div className={`inline-flex items-center ${s.gap} ${className}`}>
        <IsotipoAsset
          proposal={proposal}
          surface={surface}
          tone={tone}
          className={s.iconH}
          imgClassName={isotipoImgClassName}
          imgStyle={isotipoImgStyle}
        />
        <span
          className={`font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${customWordmarkClass}`}
        >
          sima
        </span>
        <span className={`w-px shrink-0 ${s.dividerH} ${dividerColor}`} aria-hidden="true" />
        <span
          className={`font-light lowercase tracking-[0.01em] text-left ${s.descriptor} ${s.extDescWidth} ${descriptorText}`}
        >
          sistema integrado de manejo aduanero
        </span>
      </div>
    );
  }

  // Default: 'horizontal'
  return (
    <div className={`inline-flex items-center ${s.gap} ${className}`}>
      <IsotipoAsset
        proposal={proposal}
        surface={surface}
        tone={tone}
        className={s.iconH}
        imgClassName={isotipoImgClassName}
        imgStyle={isotipoImgStyle}
      />
      <div className="flex flex-col items-start text-left">
        <span
          className={`font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${customWordmarkClass}`}
        >
          sima
        </span>
        <span className={`mt-1 font-light lowercase tracking-[0.01em] ${s.descriptor} ${descriptorText}`}>
          sistema integrado de manejo aduanero
        </span>
      </div>
    </div>
  );
}
