import React, { useEffect, useState } from 'react';

/**
 * Strictly renders the original isotipo assets from:
 * - Primary: /logos/SVG/Asset {1|2|3}.svg
 * - Fallback: /logos/PNG/Asset {1|2|3}.png
 *
 * NEVER redraws or synthesizes an SVG isotipo.
 * Always preserves 100% original aspect ratio, strokes, and colors via `object-contain`.
 */
export default function IsotipoAsset({
  proposal,
  className = 'w-16 h-16',
  imgClassName = '',
  imgStyle,
  surface = 'light',
  eager = false,
}) {
  const [stage, setStage] = useState('svg');

  useEffect(() => {
    setStage('svg');
  }, [proposal.id, proposal.svgPath, proposal.pngPath]);

  const handleError = () => {
    if (stage === 'svg') {
      setStage('png');
    } else if (stage === 'png') {
      setStage('missing');
    }
  };

  const currentSrc = stage === 'svg' ? proposal.svgPath : proposal.pngPath;
  const isDark = surface === 'dark';

  if (stage === 'missing') {
    return (
      <div
        role="img"
        aria-label={`Isotipo SIMA ${proposal.name} no disponible`}
        className={`flex flex-col items-center justify-center rounded-2xl border border-dashed text-center select-none ${
          isDark
            ? 'border-white/30 bg-white/5 text-white/80'
            : 'border-gallery-hairline bg-gallery-mist text-seniat-blue'
        } ${className}`}
        style={imgStyle}
      >
        <span className="text-[11px] font-semibold leading-tight px-1">{proposal.assetLabel}</span>
        <span className="mt-0.5 text-[9px] font-light opacity-75">.svg / .png</span>
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <img
        src={currentSrc}
        alt={`Isotipo oficial SIMA — ${proposal.name} (${proposal.fileName})`}
        onError={handleError}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        style={imgStyle}
        className={`w-full h-full object-contain select-none ${imgClassName}`}
      />
    </div>
  );
}
