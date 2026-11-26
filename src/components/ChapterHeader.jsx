import React from 'react';

export function ChapterBanner({ id, number, title, subtitle, accentColor = '#1A1F53' }) {
  return (
    <div
      id={id}
      className="scroll-mt-16 border-b border-seniat-grid bg-seniat-surface/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-seniat-blue mb-2">
            <span
              className="w-2.5 h-2.5 inline-block"
              style={{ backgroundColor: accentColor }}
            />
            <span>Capítulo {number}</span>
          </div>
          <h2 className="text-[32px] sm:text-[40px] font-bold tracking-[-0.025em] text-seniat-black leading-[1.08]">
            {title}
          </h2>
        </div>
        <p className="text-[13.5px] text-seniat-muted max-w-md sm:text-right leading-relaxed">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

export function SubSectionHeader({ id, code, title, description, rightSlot = null }) {
  return (
    <div
      id={id}
      className="scroll-mt-24 flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8"
    >
      <div>
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue mb-2">
          <span className="px-2 py-0.5 bg-seniat-blue text-white font-mono text-[11px] rounded-sm">
            {code}
          </span>
          <span className="text-seniat-muted">Normativa Oficial SIMA</span>
        </div>
        <h3 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-seniat-black leading-[1.18]">
          {title}
        </h3>
        {description && (
          <p className="mt-2 text-[14px] text-seniat-muted max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
