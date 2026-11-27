import React from 'react';
import IsotipoAsset from './IsotipoAsset.jsx';

/**
 * Official SIMA Digital Brand Lockups (SENIAT)
 *
 * Variants:
 * - 'horizontal' : Isotipo izquierda + "sima" + descriptor abajo
 * - 'vertical'   : Isotipo arriba + "sima" centrado + descriptor abajo
 * - 'sintesis'   : Isotipo + "sima" (sin descriptor)
 * - 'extendida'  : Isotipo + "sima" | divisor 1px | descriptor a la derecha
 * - 'isotipo'    : Isotipo puro aislado
 *
 * Tones:
 * - 'original'   : Original full-color isotipo (with #1A1F53 or #FFFFFF text)
 * - 'mono-white' : Pure white negative version (#FFFFFF) for dark/photo surfaces
 * - 'mono-black' : Pure black monochromatic version (#000000)
 * - 'grayscale'  : Grayscale muted version for disabled/watermark UI states
 */
export default function SimaLockup({
  proposal,
  variant = 'horizontal',
  surface = 'light',
  tone = 'original',
  size = 'md',
  eager = false,
  className = '',
  wordmarkClassName = '',
  isotipoImgClassName = '',
  isotipoImgStyle,
}) {
  const isDark = surface === 'dark';

  let primaryText = isDark ? 'text-white' : 'text-seniat-blue';
  let descriptorText = isDark ? 'text-white/85' : 'text-seniat-blue/80';
  let dividerBg = isDark ? 'bg-white/30' : 'bg-seniat-blue/25';

  if (tone === 'mono-black') {
    primaryText = 'text-[#000000]';
    descriptorText = 'text-[#000000]/80';
    dividerBg = 'bg-[#000000]/30';
  } else if (tone === 'mono-white') {
    primaryText = 'text-white';
    descriptorText = 'text-white/85';
    dividerBg = 'bg-white/35';
  } else if (tone === 'grayscale') {
    primaryText = 'text-[#6E6E73]';
    descriptorText = 'text-[#8E8E93]';
    dividerBg = 'bg-[#8E8E93]/40';
  }

  const scales = {
    xs: {
      iconH: 'w-7 h-7',
      iconV: 'w-8 h-8',
      iconSolo: 'w-9 h-9',
      wordmark: 'text-[20px] leading-[0.94]',
      descriptor: 'text-[7.5px] leading-[1.2]',
      gap: 'gap-2',
      dividerH: 'h-5',
      extDescWidth: 'max-w-[104px]',
    },
    sm: {
      iconH: 'w-11 h-11',
      iconV: 'w-12 h-12',
      iconSolo: 'w-14 h-14',
      wordmark: 'text-[28px] leading-[0.94]',
      descriptor: 'text-[9.5px] leading-[1.25]',
      gap: 'gap-3',
      dividerH: 'h-8',
      extDescWidth: 'max-w-[138px]',
    },
    md: {
      iconH: 'w-14 h-14 sm:w-16 sm:h-16',
      iconV: 'w-16 h-16 sm:w-[72px] sm:h-[72px]',
      iconSolo: 'w-20 h-20',
      wordmark: 'text-[36px] sm:text-[42px] leading-[0.92]',
      descriptor: 'text-[11px] sm:text-[12px] leading-[1.3]',
      gap: 'gap-3.5 sm:gap-4',
      dividerH: 'h-11',
      extDescWidth: 'max-w-[168px]',
    },
    lg: {
      iconH: 'w-16 h-16 sm:w-20 sm:h-20',
      iconV: 'w-20 h-20 sm:w-24 sm:h-24',
      iconSolo: 'w-24 h-24',
      wordmark: 'text-[44px] sm:text-[54px] leading-[0.9]',
      descriptor: 'text-[12px] sm:text-[13.5px] leading-[1.32]',
      gap: 'gap-4 sm:gap-5',
      dividerH: 'h-12',
      extDescWidth: 'max-w-[192px]',
    },
  };

  const s = scales[size] || scales.md;

  if (variant === 'isotipo') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <IsotipoAsset
          proposal={proposal}
          surface={surface}
          tone={tone}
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
          tone={tone}
          eager={eager}
          className={s.iconV}
          imgClassName={isotipoImgClassName}
          imgStyle={isotipoImgStyle}
        />
        <span
          className={`mt-2.5 font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${wordmarkClassName}`}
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
          tone={tone}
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
          tone={tone}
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
        tone={tone}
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
