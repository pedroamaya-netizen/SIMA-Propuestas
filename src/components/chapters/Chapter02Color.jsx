import React from 'react';
import { CORPORATE_COLORS, SECONDARY_COLORS } from '../../data/brandData.js';
import { ChapterBanner, SubSectionHeader } from '../ChapterHeader.jsx';
import SimaLockup from '../SimaLockup.jsx';
import { IconCopy } from '../CustomsIcons.jsx';

export default function Chapter02Color({ activeProposal, onCopyColor }) {
  return (
    <section className="border-b border-seniat-grid bg-white">
      <ChapterBanner
        id="cap-02"
        number="02"
        title="Color"
        subtitle="Sistema cromático oficial del SENIAT, equilibrio 60-30-10 en entornos digitales y paleta técnica complementaria."
        accentColor="#FFC60A"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 divide-y divide-seniat-grid">
        {/* ============================================================
            02.1 COLORES CORPORATIVOS
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s02-1"
            code="02.1"
            title="Colores Corporativos"
            description="Los cuatro colores rectores de la identidad SENIAT y SIMA. Haz clic sobre cualquier tarjeta para copiar su código HEX al portapapeles."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-seniat-grid bg-seniat-grid gap-px">
            {CORPORATE_COLORS.map((color) => (
              <button
                key={color.id}
                type="button"
                onClick={() => onCopyColor(color)}
                className="group text-left bg-white flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-seniat-blue"
              >
                {/* Large Interactive Swatch */}
                <div
                  style={{ backgroundColor: color.hex, color: color.textColor }}
                  className={`relative h-52 sm:h-56 p-5 flex flex-col justify-between transition-all duration-200 group-hover:brightness-[1.03] ${
                    color.borderLight ? 'border-b border-seniat-grid' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className="text-[10px] font-semibold uppercase tracking-[0.12em] px-2 py-0.5 rounded-sm"
                      style={{
                        backgroundColor:
                          color.textColor === '#FFFFFF'
                            ? 'rgba(255,255,255,0.16)'
                            : 'rgba(26,31,83,0.08)',
                      }}
                    >
                      {color.role}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 text-[10.5px] font-medium px-2 py-0.5 rounded-sm opacity-80 group-hover:opacity-100"
                      style={{
                        backgroundColor:
                          color.textColor === '#FFFFFF'
                            ? 'rgba(255,255,255,0.12)'
                            : 'rgba(26,31,83,0.07)',
                      }}
                    >
                      <IconCopy className="w-3 h-3" />
                      HEX
                    </span>
                  </div>

                  <div>
                    <p className="text-[21px] font-semibold tracking-[-0.02em] leading-tight">
                      {color.name}
                    </p>
                    <p className="mt-1 text-[14px] font-mono opacity-90">{color.hex}</p>
                  </div>
                </div>

                {/* Specs */}
                <div className="p-5 bg-white flex-1 flex flex-col justify-between">
                  <div className="space-y-2 text-[12px]">
                    <div className="flex justify-between gap-2">
                      <span className="text-seniat-muted">Pantone</span>
                      <span className="font-semibold text-seniat-black">{color.pantone}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-seniat-muted">HEX</span>
                      <span className="font-mono font-semibold text-seniat-blue">{color.hex}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-seniat-muted">RGB</span>
                      <span className="font-mono text-seniat-ink">{color.rgb}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-seniat-muted">CMYK</span>
                      <span className="font-mono text-seniat-ink">{color.cmyk}</span>
                    </div>
                  </div>
                  <p className="mt-4 pt-3 border-t border-seniat-grid/80 text-[11.5px] font-light text-seniat-muted leading-relaxed">
                    {color.usage}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ============================================================
            02.2 PROPORCIÓN DE USO DE COLOR (60% - 30% - 10%)
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s02-2"
            code="02.2"
            title="Proporción de Uso de Color (Regla 60 · 30 · 10)"
            description="El equilibrio cromático asegura legibilidad sostenida y sobriedad institucional: 60% Blanco/Neutro, 30% Azul Institucional y 10% Acentos Tricolor."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-seniat-grid bg-seniat-grid gap-px">
            {/* Left: Stacked Horizontal Proportion Bars */}
            <div className="lg:col-span-6 bg-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue">
                  Distribución Normativa en Interfaces y Piezas
                </span>

                {/* Main Stacked Bar */}
                <div className="mt-6 flex h-12 w-full border border-seniat-grid overflow-hidden">
                  <div
                    className="h-full bg-white flex items-center justify-center text-[12px] font-bold text-seniat-blue border-r border-seniat-grid"
                    style={{ width: '60%' }}
                  >
                    60% Blanco / #F4F5F8
                  </div>
                  <div
                    className="h-full bg-seniat-blue flex items-center justify-center text-[12px] font-bold text-white"
                    style={{ width: '30%' }}
                  >
                    30%
                  </div>
                  <div
                    className="h-full bg-seniat-yellow flex items-center justify-center text-[11px] font-bold text-seniat-blue"
                    style={{ width: '6%' }}
                  >
                    6
                  </div>
                  <div
                    className="h-full bg-seniat-red flex items-center justify-center text-[11px] font-bold text-white"
                    style={{ width: '4%' }}
                  >
                    4
                  </div>
                </div>

                {/* Detailed Breakdown Bars */}
                <div className="mt-7 space-y-5">
                  <div>
                    <div className="flex justify-between text-[12.5px] mb-1.5">
                      <span className="font-semibold text-seniat-black">
                        60% — Base Neutra y Espacio Negativo
                      </span>
                      <span className="font-mono text-seniat-muted">#FFFFFF / #F4F5F8</span>
                    </div>
                    <div className="h-2.5 w-full bg-seniat-surface border border-seniat-grid">
                      <div className="h-full bg-seniat-grid" style={{ width: '60%' }} />
                    </div>
                    <p className="mt-1 text-[11.5px] font-light text-seniat-muted">
                      Lienzos de lectura, tablas operativas, tarjetas bento y áreas de descanso visual.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between text-[12.5px] mb-1.5">
                      <span className="font-semibold text-seniat-black">
                        30% — Estructura Azul Institucional
                      </span>
                      <span className="font-mono text-seniat-blue">#1A1F53</span>
                    </div>
                    <div className="h-2.5 w-full bg-seniat-surface border border-seniat-grid">
                      <div className="h-full bg-seniat-blue" style={{ width: '30%' }} />
                    </div>
                    <p className="mt-1 text-[11.5px] font-light text-seniat-muted">
                      Barras de navegación, cabeceras institucionales, botones primarios y portadas.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between text-[12.5px] mb-1.5">
                      <span className="font-semibold text-seniat-black">
                        10% — Acentos Tricolor (Amarillo + Rojo)
                      </span>
                      <span className="font-mono text-seniat-red">#FFC60A · #C12037</span>
                    </div>
                    <div className="h-2.5 w-full bg-seniat-surface border border-seniat-grid flex">
                      <div className="h-full bg-seniat-yellow" style={{ width: '6%' }} />
                      <div className="h-full bg-seniat-red" style={{ width: '4%' }} />
                    </div>
                    <p className="mt-1 text-[11.5px] font-light text-seniat-muted">
                      Estados activos, indicadores críticos, alertas de inspección y filetes de acento.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Live Mini-Interface of SIMA demonstrating 60-30-10 */}
            <div className="lg:col-span-6 bg-seniat-surface/70 p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue">
                  Demostración en Interfaz SIMA
                </span>
                <span className="text-[11px] font-mono text-seniat-muted">60 / 30 / 10 UI</span>
              </div>

              {/* Mini App Window */}
              <div className="border border-seniat-grid bg-white shadow-sm overflow-hidden flex flex-col">
                {/* 30% Institutional Blue Topbar */}
                <div className="bg-seniat-blue px-4 py-3 flex items-center justify-between">
                  <SimaLockup proposal={activeProposal} variant="sintesis" surface="dark" size="xs" />
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 text-[9.5px] font-semibold bg-seniat-yellow text-seniat-blue rounded-sm">
                      Aduana La Guaira
                    </span>
                    <span className="w-6 h-6 rounded-full bg-white/15 border border-white/25 text-white text-[9px] font-semibold flex items-center justify-center">
                      AG
                    </span>
                  </div>
                </div>

                {/* Body: Sidebar (30%) + White/F4F5F8 Main Canvas (60%) */}
                <div className="grid grid-cols-12 min-h-[210px]">
                  <div className="col-span-4 bg-seniat-blueDark text-white/80 p-3 space-y-1.5 text-[10.5px]">
                    <div className="px-2.5 py-1.5 bg-white/10 text-white font-semibold border-l-2 border-seniat-yellow">
                      Manifiestos
                    </div>
                    <div className="px-2.5 py-1.5 hover:bg-white/5">Declaraciones DUA</div>
                    <div className="px-2.5 py-1.5 hover:bg-white/5">Inspección Carga</div>
                    <div className="px-2.5 py-1.5 hover:bg-white/5">Reportes SENIAT</div>
                  </div>

                  <div className="col-span-8 bg-seniat-surface p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-[12px] font-semibold text-seniat-blue">
                        Despachos del Día
                      </p>
                      <span className="px-2 py-0.5 bg-seniat-blue text-white text-[9.5px] font-medium rounded-sm">
                        + Nuevo DUA
                      </span>
                    </div>

                    {/* KPI mini row */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-white border border-seniat-grid p-2.5">
                        <span className="block text-[9px] text-seniat-muted">En Tránsito</span>
                        <span className="text-[15px] font-bold text-seniat-blue">142</span>
                      </div>
                      <div className="bg-white border border-seniat-grid p-2.5 border-t-2 border-t-seniat-yellow">
                        <span className="block text-[9px] text-seniat-muted">Revisión</span>
                        <span className="text-[15px] font-bold text-seniat-black">18</span>
                      </div>
                      <div className="bg-white border border-seniat-grid p-2.5 border-t-2 border-t-seniat-red">
                        <span className="block text-[9px] text-seniat-muted">Alerta</span>
                        <span className="text-[15px] font-bold text-seniat-red">03</span>
                      </div>
                    </div>

                    {/* Mini table rows */}
                    <div className="bg-white border border-seniat-grid divide-y divide-seniat-grid text-[10px]">
                      <div className="px-3 py-2 flex items-center justify-between">
                        <span className="font-mono font-medium text-seniat-blue">DUA-2026-8841</span>
                        <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-700 font-semibold">
                          Aprobado
                        </span>
                      </div>
                      <div className="px-3 py-2 flex items-center justify-between">
                        <span className="font-mono font-medium text-seniat-blue">DUA-2026-8842</span>
                        <span className="px-1.5 py-0.5 bg-seniat-yellow/35 text-seniat-blue font-semibold">
                          Canal Amarillo
                        </span>
                      </div>
                      <div className="px-3 py-2 flex items-center justify-between">
                        <span className="font-mono font-medium text-seniat-blue">DUA-2026-8843</span>
                        <span className="px-1.5 py-0.5 bg-seniat-red/15 text-seniat-red font-semibold">
                          Canal Rojo
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-[11.5px] font-light text-seniat-muted">
                El blanco y gris neutro (#F4F5F8) dominan la lectura operativa; el azul #1A1F53
                ancla la navegación y los acentos #FFC60A / #C12037 comunican canales aduaneros.
              </p>
            </div>
          </div>
        </div>

        {/* ============================================================
            02.3 COLORES SECUNDARIOS Y UI
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s02-3"
            code="02.3"
            title="Colores Secundarios y Grises de UI"
            description="Tonos de soporte técnico para profundidad volumétrica, tipografía, divisores de 1px y superficies de interfaz. Clic para copiar HEX."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-seniat-grid bg-seniat-grid gap-px">
            {SECONDARY_COLORS.map((color) => (
              <button
                key={color.id}
                type="button"
                onClick={() => onCopyColor(color)}
                className="group text-left bg-white flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-seniat-blue"
              >
                <div
                  style={{ backgroundColor: color.hex, color: color.textColor }}
                  className={`h-28 p-4 flex flex-col justify-between ${
                    color.borderLight ? 'border-b border-seniat-grid' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] opacity-80">
                      {color.role}
                    </span>
                    <IconCopy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[15px] font-semibold">{color.name}</span>
                    <span className="text-[12px] font-mono opacity-85">{color.hex}</span>
                  </div>
                </div>

                <div className="p-4 bg-white flex-1 flex flex-col justify-between">
                  <div className="space-y-1 text-[11.5px]">
                    <div className="flex justify-between">
                      <span className="text-seniat-muted">Referencia</span>
                      <span className="font-medium text-seniat-black">{color.pantone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-seniat-muted">RGB</span>
                      <span className="font-mono text-seniat-ink">{color.rgb}</span>
                    </div>
                  </div>
                  <p className="mt-3 pt-2.5 border-t border-seniat-grid/80 text-[11.5px] font-light text-seniat-muted leading-snug">
                    {color.usage}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
