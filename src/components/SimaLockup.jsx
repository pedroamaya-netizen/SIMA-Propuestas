import React from 'react';
import IsotipoAsset from './IsotipoAsset.jsx';

/**
 * 8 institutional 5-pointed stars aligned horizontally (SENIAT / SIMA sub-brand signature).
 * Color adapts strictly to the surface/tone (#272F6E on light, #FFFFFF on dark, etc.).
 */
export function EightStars({ className = '', starClassName = 'w-2.5 h-2.5' }) {
  return (
    <span
      className={`inline-flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: 8 }).map((_, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          fill="currentColor"
          className={`shrink-0 ${starClassName}`}
        >
          <path d="M12 2.4c.42 0 .8.27.93.67l2.06 6.32c.13.4.5.67.92.67h6.65c.94 0 1.33 1.2.57 1.75l-5.38 3.91c-.34.25-.48.69-.35 1.09l2.06 6.32c.29.9-.74 1.64-1.5 1.09l-5.38-3.91a.97.97 0 0 0-1.16 0l-5.38 3.91c-.76.55-1.79-.19-1.5-1.09l2.06-6.32a.97.97 0 0 0-.35-1.09L.87 11.81c-.76-.55-.37-1.75.57-1.75h6.65c.42 0 .79-.27.92-.67l2.06-6.32c.13-.4.51-.67.93-.67Z" />
        </svg>
      ))}
    </span>
  );
}

/**
 * Official SIMA Digital Brand Lockups (SENIAT) — All dispositions include the 8 stars
 *
 * Variants:
 * - 'horizontal'        : Isotipo izq + "sima" + descriptor + 8 estrellas centradas debajo
 * - 'vertical'          : Isotipo arriba + "sima" + descriptor + 8 estrellas centradas debajo
 * - 'sintesis'          : Isotipo izq + "sima" + 8 estrellas debajo de "sima" (sin descriptor)
 * - 'sintesis-vertical' : Isotipo arriba + "sima" + 8 estrellas debajo de "sima" (sin descriptor)
 * - 'extendida'         : Isotipo + ("sima" + 8 estrellas debajo) | divisor 1px | descriptor a la derecha
 * - 'isotipo'           : Isotipo puro aislado
 *
 * Tones:
 * - 'original'   : Original full-color isotipo (with #272F6E or #FFFFFF text & 8 stars)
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
  let dividerBg = isDark ? 'bg-white/35' : 'bg-seniat-blue/30';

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
      wordmark: 'text-[20px] leading-[0.92]',
      descriptor: 'text-[7.5px] leading-[1.2]',
      star: 'w-[5.5px] h-[5.5px]',
      starGap: 'gap-[3px]',
      starMt: 'mt-1',
      gap: 'gap-2',
      dividerH: 'h-7',
      extDescWidth: 'max-w-[104px]',
    },
    sm: {
      iconH: 'w-11 h-11',
      iconV: 'w-12 h-12',
      iconSolo: 'w-14 h-14',
      wordmark: 'text-[28px] leading-[0.92]',
      descriptor: 'text-[9.5px] leading-[1.24]',
      star: 'w-[7px] h-[7px]',
      starGap: 'gap-[4px]',
      starMt: 'mt-1.5',
      gap: 'gap-3',
      dividerH: 'h-9',
      extDescWidth: 'max-w-[138px]',
    },
    md: {
      iconH: 'w-14 h-14 sm:w-16 sm:h-16',
      iconV: 'w-16 h-16 sm:w-[72px] sm:h-[72px]',
      iconSolo: 'w-20 h-20',
      wordmark: 'text-[36px] sm:text-[42px] leading-[0.9]',
      descriptor: 'text-[11px] sm:text-[12px] leading-[1.28]',
      star: 'w-[8.5px] h-[8.5px]',
      starGap: 'gap-[5px]',
      starMt: 'mt-2',
      gap: 'gap-3.5 sm:gap-4',
      dividerH: 'h-12',
      extDescWidth: 'max-w-[168px]',
    },
    lg: {
      iconH: 'w-16 h-16 sm:w-20 sm:h-20',
      iconV: 'w-20 h-20 sm:w-24 sm:h-24',
      iconSolo: 'w-24 h-24',
      wordmark: 'text-[44px] sm:text-[54px] leading-[0.88]',
      descriptor: 'text-[12px] sm:text-[13.5px] leading-[1.3]',
      star: 'w-[10px] h-[10px]',
      starGap: 'gap-[6px]',
      starMt: 'mt-2.5',
      gap: 'gap-4 sm:gap-5',
      dividerH: 'h-14',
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
        <EightStars
          className={`${s.starMt} ${s.starGap} ${primaryText}`}
          starClassName={s.star}
        />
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
          eager={eager}
          className={s.iconV}
          imgClassName={isotipoImgClassName}
          imgStyle={isotipoImgStyle}
        />
        <span
          className={`mt-2 font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${wordmarkClassName}`}
        >
          sima
        </span>
        <EightStars
          className={`${s.starMt} ${s.starGap} ${primaryText}`}
          starClassName={s.star}
        />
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
        <div className="inline-flex flex-col items-center">
          <span
            className={`font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${wordmarkClassName}`}
          >
            sima
          </span>
          <EightStars
            className={`${s.starMt} ${s.starGap} ${primaryText}`}
            starClassName={s.star}
          />
        </div>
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
        <div className="inline-flex flex-col items-center">
          <span
            className={`font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${wordmarkClassName}`}
          >
            sima
          </span>
          <EightStars
            className={`${s.starMt} ${s.starGap} ${primaryText}`}
            starClassName={s.star}
          />
        </div>
        <span className={`w-px shrink-0 ${s.dividerH} ${dividerBg}`} aria-hidden="true" />
        <span
          className={`font-light lowercase tracking-[0.005em] text-left ${s.descriptor} ${s.extDescWidth} ${descriptorText}`}
        >
          sistema integrado de manejo aduanero
        </span>
      </div>
    );
  }

  // Default: Principal Horizontal (Isotipo izq + "sima" + descriptor + 8 estrellas centradas debajo del bloque de texto)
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
      <div className="flex flex-col items-center text-center">
        <span
          className={`font-semibold tracking-sima lowercase ${s.wordmark} ${primaryText} ${wordmarkClassName}`}
        >
          sima
        </span>
        <span className={`mt-1 font-light lowercase tracking-[0.005em] ${s.descriptor} ${descriptorText}`}>
          sistema integrado de manejo aduanero
        </span>
        <EightStars
          className={`${s.starMt} ${s.starGap} ${primaryText}`}
          starClassName={s.star}
        />
      </div>
    </div>
  );
}
