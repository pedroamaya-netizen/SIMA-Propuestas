import React, { useEffect, useState } from 'react';

/**
 * Strictly renders the original isotipo files located in:
 * - Primary: /logos/SVG/Asset {1|2|3}.svg
 * - Fallback: /logos/PNG/Asset {1|2|3}.png
 *
 * NEVER redraws or synthesizes an SVG isotipo.
 * Always preserves 100% original aspect ratio via `object-contain`.
 * Supports official reproduction tones (original, mono-black, mono-white, deboss, foil-gold, uv-gloss)
 * derived directly from the original asset file.
 */
export default function IsotipoAsset({
  proposal,
  className = 'w-16 h-16',
  imgClassName = '',
  imgStyle,
  surface = 'light',
  tone = 'original', // 'original' | 'mono-black' | 'mono-white' | 'deboss' | 'foil-gold' | 'uv-gloss'
  showFormatBadge = false,
  onStatusChange,
}) {
  const [stage, setStage] = useState('svg');

  useEffect(() => {
    setStage('svg');
  }, [proposal.id, proposal.svgPath, proposal.pngPath]);

  const handleError = () => {
    if (stage === 'svg') {
      setStage('png');
      onStatusChange?.('png');
    } else if (stage === 'png') {
      setStage('missing');
      onStatusChange?.('missing');
    }
  };

  const handleLoad = () => {
    onStatusChange?.(stage);
  };

  const currentSrc = stage === 'svg' ? proposal.svgPath : proposal.pngPath;
  const encodedMaskUrl =
    stage === 'svg'
      ? `url("${proposal.encodedSvgPath}")`
      : `url("${encodeURI(proposal.pngPath)}")`;
  const isDark = surface === 'dark';

  if (stage === 'missing') {
    return (
      <div
        className={`relative flex flex-col items-center justify-center rounded-sm border border-dashed text-center select-none ${
          isDark
            ? 'border-white/30 bg-white/[0.06] text-white/80'
            : 'border-seniat-blue/25 bg-seniat-surface/80 text-seniat-blue'
        } ${className}`}
        style={imgStyle}
      >
        <span className="text-[10px] font-semibold tracking-wider uppercase opacity-90 leading-tight px-1">
          {proposal.assetLabel}
        </span>
        <span className="mt-0.5 text-[8.5px] font-light opacity-65 leading-tight px-1">
          .svg / .png
        </span>
      </div>
    );
  }

  // Special print finishes rendered strictly through CSS mask of the original asset file
  if (tone === 'foil-gold' || tone === 'uv-gloss' || tone === 'deboss') {
    const maskCommon = {
      WebkitMaskImage: encodedMaskUrl,
      maskImage: encodedMaskUrl,
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
    };

    if (tone === 'foil-gold') {
      return (
        <div
          className={`relative flex items-center justify-center shrink-0 ${className}`}
          aria-label={`Isotipo SIMA ${proposal.name} en estampado metalizado`}
        >
          <div
            className="w-full h-full"
            style={{
              ...maskCommon,
              background:
                'linear-gradient(132deg, #8F641D 0%, #DFB35C 24%, #FFF1B8 44%, #C69337 64%, #FCE59B 82%, #8A5E18 100%)',
              filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.35))',
              ...imgStyle,
            }}
          />
        </div>
      );
    }

    if (tone === 'uv-gloss') {
      return (
        <div
          className={`relative flex items-center justify-center shrink-0 ${className}`}
          aria-label={`Isotipo SIMA ${proposal.name} en barniz UV sectorizado`}
        >
          <div
            className="w-full h-full"
            style={{
              ...maskCommon,
              background:
                'linear-gradient(128deg, rgba(16,20,58,0.95) 0%, rgba(44,53,128,0.92) 38%, rgba(255,255,255,0.42) 50%, rgba(30,36,96,0.94) 60%, rgba(255,255,255,0.18) 85%, rgba(18,22,61,0.95) 100%)',
              filter:
                'drop-shadow(0 1px 0 rgba(255,255,255,0.22)) drop-shadow(0 6px 12px rgba(5,8,28,0.55))',
              ...imgStyle,
            }}
          />
        </div>
      );
    }

    // Deboss / blind impression on cotton paper
    return (
      <div
        className={`relative flex items-center justify-center shrink-0 ${className}`}
        aria-label={`Isotipo SIMA ${proposal.name} en bajo relieve golpe seco`}
      >
        <div
          className="w-full h-full"
          style={{
            ...maskCommon,
            background: 'linear-gradient(145deg, #CFC9BC 0%, #E5E0D5 55%, #F2EFE7 100%)',
            filter:
              'drop-shadow(1.5px 1.5px 0px rgba(255,255,255,0.95)) drop-shadow(-1px -1px 1.5px rgba(105,96,82,0.42))',
            ...imgStyle,
          }}
        />
      </div>
    );
  }

  let toneFilter;
  if (tone === 'mono-black') {
    toneFilter = 'brightness(0)';
  } else if (tone === 'mono-white') {
    toneFilter = 'brightness(0) invert(1)';
  }

  const combinedStyle = toneFilter
    ? { filter: toneFilter, ...imgStyle }
    : imgStyle;

  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <img
        src={currentSrc}
        alt={`Isotipo oficial SIMA — ${proposal.name} (${proposal.fileName})`}
        onError={handleError}
        onLoad={handleLoad}
        draggable={false}
        style={combinedStyle}
        className={`w-full h-full object-contain select-none ${imgClassName}`}
      />
      {showFormatBadge && (
        <span
          className={`absolute -bottom-1 -right-1 rounded px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider border ${
            isDark
              ? 'bg-seniat-blueDark/90 text-white/80 border-white/15'
              : 'bg-white text-seniat-muted border-seniat-grid'
          }`}
        >
          {stage}
        </span>
      )}
    </div>
  );
}
