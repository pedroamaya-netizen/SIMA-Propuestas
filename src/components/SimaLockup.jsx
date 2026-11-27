import React from 'react';
import IsotipoAsset from './IsotipoAsset.jsx';

/**
 * Official SIMA Brand Lockups (Manual SENIAT)
 *
 * Variants:
 * - 'horizontal' : Isotipo izquierda + "sima" + descriptor abajo
 * - 'vertical'   : Isotipo arriba + "sima" centrado + descriptor abajo
 * - 'sintesis'   : Isotipo + "sima" (sin descriptor)
 * - 'extendida'  : Isotipo + "sima" | divisor 1px | descriptor a la derecha
 * - 'isotipo'    : Isotipo puro aislado
 *
 * Official surface coexistence:
 * - surface="light" (#FFFFFF): original tricolor isotipo + #1A1F53 typography
 * - surface="dark"  (#1A1F53): original tricolor isotipo + #FFFFFF typography
 */
export default function SimaLockup({
  proposal,
  variant = 'horizontal',
  surface = 'light',
  size = 'md',
  eager = false,
  className = '',
  wordmarkClassName = '',
  isotipoImgClassName = '',
  isotipoImgStyle,
}) {
  const isDark = surface === 'dark';

  const primaryText = isDark ? 'text-white' : 'text-seniat-blue';
  const descriptorText = isDark ? 'text-white/85' : 'text-seniat-blue/80';
  const dividerBg = isDark ? 'bg-white/30' : 'bg-seniat-blue/25';

  const scales = {
    sm: {
      iconH: 'w-11 h-11',
      iconV: 'w-12 h-12',
      iconSolo: 'w-14 h-14',
      wordmark: 'text-[28px] leading-[0.94]',
      descriptor: 'text-[9.5px] leading-[1.25]',
      gap: 'gap-3',
      dividerH: 'h-8',
      extDescWidth: 'max-w-[132px]',
    },
    md: {
      iconH: 'w-14 h-14 sm:w-16 sm:h-16',
      iconV: 'w-16 h-16 sm:w-[72px] sm:h-[72px]',
      iconSolo: 'w-20 h-20',
      wordmark: 'text-[36px] sm:text-[42px] leading-[0.92]',
      descriptor: 'text-[11px] sm:text-[12px] leading-[1.3]',
      gap: 'gap-3.5 sm:gap-4',
      dividerH: 'h-11',
      extDescWidth: 'max-w-[162px]',
    },
    lg: {
      iconH: 'w-16 h-16 sm:w-20 sm:h-20',
      iconV: 'w-20 h-20 sm:w-24 sm:h-24',
      iconSolo: 'w-24 h-24',
      wordmark: 'text-[44px] sm:text-[54px] leading-[0.9]',
      descriptor: 'text-[12px] sm:text-[13.5px] leading-[1.32]',
      gap: 'gap-4 sm:gap-5',
      dividerH: 'h-12',
      extDescWidth: 'max-w-[186px]',
    },
    hero: {
      iconH: 'w-20 h-20 sm:w-24 sm:h-24',
      iconV: 'w-24 h-24 sm:w-28 sm:h-28',
      iconSolo: 'w-28 h-28 sm:w-32 sm:h-32',
      wordmark: 'text-[52px] sm:text-[64px] leading-[0.9]',
      descriptor: 'text-[13px] sm:text-[15px] leading-[1.35]',
      gap: 'gap-5 sm:gap-6',
      dividerH: 'h-14',
      extDescWidth: 'max-w-[216px]',
    },
  };

  const s = scales[size] || scales.md;

  if (variant === 'isotipo') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <IsotipoAsset
          proposal={proposal}
          surface={surface}
          eager={eager}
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
          eager={eager}
          className={s.iconV}
          imgClassName={isotipoImgClassName}
          imgStyle={isotipoImgStyle}
        />
        <span
          className={`mt-3 font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${wordmarkClassName}`}
        >
          sima
        </span>
        <span className={`mt-1.5 font-light lowercase tracking-[0.005em] ${s.descriptor} ${descriptorText}`}>
          sistema integrado de manejo aduanero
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
          eager={eager}
          className={s.iconH}
          imgClassName={isotipoImgClassName}
          imgStyle={isotipoImgStyle}
        />
        <span
          className={`font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${wordmarkClassName}`}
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
          eager={eager}
          className={s.iconH}
          imgClassName={isotipoImgClassName}
          imgStyle={isotipoImgStyle}
        />
        <span
          className={`font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${wordmarkClassName}`}
        >
          sima
        </span>
        <span className={`w-px shrink-0 ${s.dividerH} ${dividerBg}`} aria-hidden="true" />
        <span
          className={`font-light lowercase tracking-[0.005em] text-left ${s.descriptor} ${s.extDescWidth} ${descriptorText}`}
        >
          sistema integrado de manejo aduanero
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center ${s.gap} ${className}`}>
      <IsotipoAsset
        proposal={proposal}
        surface={surface}
        eager={eager}
        className={s.iconH}
        imgClassName={isotipoImgClassName}
        imgStyle={isotipoImgStyle}
      />
      <div className="flex flex-col items-start text-left">
        <span
          className={`font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${wordmarkClassName}`}
        >
          sima
        </span>
        <span className={`mt-1 font-light lowercase tracking-[0.005em] ${s.descriptor} ${descriptorText}`}>
          sistema integrado de manejo aduanero
        </span>
      </div>
    </div>
  );
}
