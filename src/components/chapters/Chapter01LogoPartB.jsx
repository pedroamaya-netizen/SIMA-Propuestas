import React, { useState } from 'react';
import { PHOTOS } from '../../data/brandData.js';
import { SubSectionHeader } from '../ChapterHeader.jsx';
import IsotipoAsset from '../IsotipoAsset.jsx';
import SimaLockup from '../SimaLockup.jsx';
import {
  IconCheck,
  IconChevron,
  IconClose,
  IconFile,
  IconFolder,
} from '../CustomsIcons.jsx';

const EXECUTION_MATRIX_COLUMNS = [
  { key: 'white', label: 'Blanco #FFFFFF', hex: '#FFFFFF', textDark: true },
  { key: 'blue', label: 'Azul #1A1F53', hex: '#1A1F53', textDark: false },
  { key: 'red', label: 'Rojo #C12037', hex: '#C12037', textDark: false },
  { key: 'yellow', label: 'Amarillo #FFC60A', hex: '#FFC60A', textDark: true },
  { key: 'photo', label: 'Fotografía', hex: null, textDark: true },
  { key: 'monoPrint', label: 'Impresión 1 Tinta', hex: null, textDark: true },
];

const EXECUTION_MATRIX_ROWS = [
  {
    variant: 'Principal Horizontal (Full Color)',
    values: { white: true, blue: true, red: false, yellow: false, photo: true, monoPrint: false },
    note: 'Texto #1A1F53 en claro / #FFFFFF en azul',
  },
  {
    variant: 'Principal Vertical (Full Color)',
    values: { white: true, blue: true, red: false, yellow: false, photo: true, monoPrint: false },
    note: 'Solo sobre espacio negativo limpio',
  },
  {
    variant: 'Versión Síntesis (Full Color)',
    values: { white: true, blue: true, red: false, yellow: false, photo: true, monoPrint: false },
    note: 'Escalas medianas y encabezados UI',
  },
  {
    variant: 'Isotipo Aislado (Full Color)',
    values: { white: true, blue: true, red: false, yellow: false, photo: true, monoPrint: false },
    note: 'Prohibido en rojo/amarillo (pierde capas)',
  },
  {
    variant: 'Monocromático (Negro / Blanco 100%)',
    values: { white: true, blue: true, red: true, yellow: true, photo: true, monoPrint: true },
    note: 'Blanco puro en rojo/azul · Negro en amarillo/claro',
  },
];

const FILE_TREE = [
  {
    folder: '01_Principal_Horizontal',
    files: [
      'SIMA_Horizontal_Tricolor_Digital.svg',
      'SIMA_Horizontal_Tricolor_Impreso.ai',
      'SIMA_Horizontal_Tricolor_Impreso.eps',
      'SIMA_Horizontal_Tricolor_Web.png',
      'SIMA_Horizontal_InversoAzul_Digital.svg',
    ],
  },
  {
    folder: '02_Principal_Vertical',
    files: [
      'SIMA_Vertical_Tricolor_Digital.svg',
      'SIMA_Vertical_Tricolor_Impreso.ai',
      'SIMA_Vertical_InversoAzul_Digital.svg',
    ],
  },
  {
    folder: '03_Sintesis_e_Isotipo',
    files: [
      'SIMA_Sintesis_Tricolor_Digital.svg',
      'SIMA_Isotipo_Tricolor_Digital.svg',
      'SIMA_Isotipo_Tricolor_Favicon.png',
    ],
  },
  {
    folder: '04_Monocromatico_y_Especiales',
    files: [
      'SIMA_Horizontal_Negro_1Tinta.eps',
      'SIMA_Horizontal_Blanco_Negativo.svg',
      'SIMA_Isotipo_Troquel_Acabados.ai',
    ],
  },
];

export default function Chapter01LogoPartB({ activeProposal }) {
  const [cobrandSurface, setCobrandSurface] = useState('light');
  const [openFolders, setOpenFolders] = useState({
    '01_Principal_Horizontal': true,
    '03_Sintesis_e_Isotipo': true,
  });

  const toggleFolder = (name) => {
    setOpenFolders((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <section className="border-b border-seniat-grid bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 divide-y divide-seniat-grid">
        {/* ============================================================
            01.7 USO FOTOGRÁFICO
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s01-7"
            code="01.7"
            title="Uso sobre Fotografía"
            description="El logotipo puede convivir con fotografía institucional únicamente en áreas limpias, de alto contraste y sin ruido visual. Nunca colocar el logo full-color sobre zonas rojas o amarillas saturadas."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 border border-seniat-grid bg-seniat-grid gap-px">
            {/* 1. Dark high-contrast photo */}
            <div className="bg-white flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={PHOTOS.airportDusk}
                  alt="Terminal aérea en hora azul con alto contraste"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-seniat-blue/45" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-600 text-white text-[11px] font-semibold uppercase tracking-wider">
                  <IconCheck className="w-3.5 h-3.5" /> Correcto · Foto Oscura
                </span>
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <SimaLockup proposal={activeProposal} variant="horizontal" surface="dark" size="md" />
                </div>
              </div>
              <div className="p-4 border-t border-seniat-grid">
                <p className="text-[13.5px] font-semibold text-seniat-black">
                  Fotografía oscura de alto contraste
                </p>
                <p className="text-[12px] font-light text-seniat-muted mt-0.5">
                  Usar tipografía en blanco puro (#FFFFFF) con ligero velo azul institucional si se requiere contraste AA.
                </p>
              </div>
            </div>

            {/* 2. Bright clean photo */}
            <div className="bg-white flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={PHOTOS.lobbyBright}
                  alt="Arquitectura luminosa minimalista"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-white/35" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-600 text-white text-[11px] font-semibold uppercase tracking-wider">
                  <IconCheck className="w-3.5 h-3.5" /> Correcto · Foto Luminosa
                </span>
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <SimaLockup proposal={activeProposal} variant="horizontal" surface="light" size="md" />
                </div>
              </div>
              <div className="p-4 border-t border-seniat-grid">
                <p className="text-[13.5px] font-semibold text-seniat-black">
                  Fotografía luminosa y limpia
                </p>
                <p className="text-[12px] font-light text-seniat-muted mt-0.5">
                  Sobre tonos claros uniformes se utiliza la versión principal con texto en Azul Institucional (#1A1F53).
                </p>
              </div>
            </div>

            {/* 3. Negative space (air) */}
            <div className="bg-white flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={PHOTOS.portWide}
                  alt="Puerto marítimo con espacio negativo en el cielo"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-600 text-white text-[11px] font-semibold uppercase tracking-wider">
                  <IconCheck className="w-3.5 h-3.5" /> Correcto · Espacio Negativo
                </span>
                {/* Positioned intentionally in clean sky negative space */}
                <div className="absolute top-6 right-6 bg-white/60 backdrop-blur-[2px] px-4 py-2.5 border border-white/60">
                  <SimaLockup proposal={activeProposal} variant="sintesis" surface="light" size="sm" />
                </div>
              </div>
              <div className="p-4 border-t border-seniat-grid">
                <p className="text-[13.5px] font-semibold text-seniat-black">
                  Ubicación sobre espacio negativo (aire)
                </p>
                <p className="text-[12px] font-light text-seniat-muted mt-0.5">
                  Aprovechar cielos limpios o zonas despejadas del encuadre respetando el margen mínimo 1X.
                </p>
              </div>
            </div>

            {/* 4. Incorrect: visual noise + saturated red/yellow */}
            <div className="bg-white flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={PHOTOS.cargoMacro}
                  alt="Superficie saturada de alto ruido visual"
                  className="w-full h-full object-cover scale-110"
                  style={{ filter: 'saturate(2.4) contrast(1.25)' }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(193,32,55,0.78) 0%, rgba(255,198,10,0.75) 100%)',
                  }}
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 bg-seniat-red text-white text-[11px] font-semibold uppercase tracking-wider shadow">
                  <IconClose className="w-3.5 h-3.5" /> Incorrecto · Ruido / Fondo Rojo-Amarillo
                </span>
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <SimaLockup proposal={activeProposal} variant="horizontal" surface="light" size="md" />
                </div>
              </div>
              <div className="p-4 border-t border-seniat-grid bg-red-50/40">
                <p className="text-[13.5px] font-semibold text-seniat-red">
                  Prohibido sobre ruido visual o fondos Rojo / Amarillo
                </p>
                <p className="text-[12px] text-seniat-muted mt-0.5">
                  Las piezas rojas y amarillas del isotipo se funden con el fondo, destruyendo su lectura morfológica.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            01.8 MATRIZ DE EJECUCIÓN
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s01-8"
            code="01.8"
            title="Matriz de Ejecución"
            description="Tabla normativa de compatibilidad entre las variantes del logotipo y los diferentes fondos o sistemas de impresión (Recurso 4)."
          />

          <div className="border border-seniat-grid overflow-x-auto bg-white">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="border-b border-seniat-grid bg-seniat-surface">
                  <th className="py-4 px-5 text-[11.5px] font-semibold uppercase tracking-wider text-seniat-blue w-64">
                    Variante de Logotipo
                  </th>
                  {EXECUTION_MATRIX_COLUMNS.map((col) => (
                    <th key={col.key} className="py-4 px-3 text-center">
                      <div className="flex flex-col items-center gap-1.5">
                        {col.hex ? (
                          <span
                            className="w-6 h-6 rounded-sm border border-seniat-grid"
                            style={{ backgroundColor: col.hex }}
                          />
                        ) : (
                          <span className="w-6 h-6 rounded-sm border border-seniat-grid bg-gradient-to-br from-seniat-blue/20 to-seniat-black/40" />
                        )}
                        <span className="text-[11px] font-semibold text-seniat-black leading-tight">
                          {col.label}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-seniat-grid">
                {EXECUTION_MATRIX_ROWS.map((row) => (
                  <tr key={row.variant} className="hover:bg-seniat-surface/40 transition-colors">
                    <td className="py-4 px-5">
                      <p className="text-[13px] font-semibold text-seniat-black">{row.variant}</p>
                      <p className="text-[11px] font-light text-seniat-muted mt-0.5">{row.note}</p>
                    </td>
                    {EXECUTION_MATRIX_COLUMNS.map((col) => {
                      const allowed = row.values[col.key];
                      return (
                        <td key={col.key} className="py-4 px-3 text-center">
                          {allowed ? (
                            <span
                              className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200"
                              title="Permitido"
                            >
                              <IconCheck className="w-4 h-4" />
                            </span>
                          ) : (
                            <span
                              className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-50 text-seniat-red border border-red-200"
                              title="Prohibido"
                            >
                              <IconClose className="w-4 h-4" />
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ============================================================
            01.9 SISTEMA RESPONSIVE
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s01-9"
            code="01.9"
            title="Sistema Responsive"
            description="Adaptación progresiva del logotipo según el ancho de pantalla y la densidad de la interfaz para preservar legibilidad instantánea."
          />

          <div className="grid grid-cols-1 md:grid-cols-12 border border-seniat-grid bg-seniat-grid gap-px">
            {/* Tier 1: Desktop */}
            <div className="md:col-span-5 bg-white flex flex-col">
              <div className="px-5 py-3 border-b border-seniat-grid bg-seniat-surface/60 flex items-center justify-between text-[11px]">
                <span className="font-semibold uppercase tracking-wider text-seniat-blue">
                  01 · Desktop (≥ 1024px)
                </span>
                <span className="font-mono text-seniat-muted">Extendida / Horizontal</span>
              </div>
              <div className="flex-1 min-h-[180px] swiss-grid-bg flex items-center justify-center p-6">
                <SimaLockup proposal={activeProposal} variant="extendida" surface="light" size="xs" />
              </div>
              <div className="px-5 py-3 border-t border-seniat-grid text-[11.5px] text-seniat-muted">
                Portales institucionales, dashboards de aduana y encabezados anchos.
              </div>
            </div>

            {/* Tier 2: Tablet */}
            <div className="md:col-span-3 bg-white flex flex-col">
              <div className="px-5 py-3 border-b border-seniat-grid bg-seniat-surface/60 flex items-center justify-between text-[11px]">
                <span className="font-semibold uppercase tracking-wider text-seniat-blue">
                  02 · Tablet
                </span>
                <span className="font-mono text-seniat-muted">640–1023px</span>
              </div>
              <div className="flex-1 min-h-[180px] swiss-grid-bg flex items-center justify-center p-6">
                <SimaLockup proposal={activeProposal} variant="sintesis" surface="light" size="sm" />
              </div>
              <div className="px-5 py-3 border-t border-seniat-grid text-[11.5px] text-seniat-muted">
                Síntesis horizontal sin descriptor.
              </div>
            </div>

            {/* Tier 3: Mobile */}
            <div className="md:col-span-2 bg-white flex flex-col">
              <div className="px-4 py-3 border-b border-seniat-grid bg-seniat-surface/60 flex items-center justify-between text-[11px]">
                <span className="font-semibold uppercase tracking-wider text-seniat-blue">
                  03 · Mobile
                </span>
                <span className="font-mono text-seniat-muted">&lt;640</span>
              </div>
              <div className="flex-1 min-h-[180px] swiss-grid-bg flex items-center justify-center p-5">
                <SimaLockup
                  proposal={activeProposal}
                  variant="sintesis-vertical"
                  surface="light"
                  size="xs"
                />
              </div>
              <div className="px-4 py-3 border-t border-seniat-grid text-[11.5px] text-seniat-muted">
                Síntesis vertical centrada.
              </div>
            </div>

            {/* Tier 4: Favicon / App Icon */}
            <div className="md:col-span-2 bg-white flex flex-col">
              <div className="px-4 py-3 border-b border-seniat-grid bg-seniat-surface/60 flex items-center justify-between text-[11px]">
                <span className="font-semibold uppercase tracking-wider text-seniat-blue">
                  04 · Icon
                </span>
                <span className="font-mono text-seniat-muted">16–64px</span>
              </div>
              <div className="flex-1 min-h-[180px] swiss-grid-bg flex flex-col items-center justify-center gap-3 p-5">
                {/* App icon tile */}
                <div className="w-14 h-14 rounded-xl bg-seniat-blue shadow-md flex items-center justify-center p-2.5 border border-white/15">
                  <IsotipoAsset proposal={activeProposal} className="w-9 h-9" />
                </div>
                {/* Browser favicon pill */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white border border-seniat-grid text-[10px] text-seniat-black shadow-sm">
                  <IsotipoAsset proposal={activeProposal} className="w-3.5 h-3.5" />
                  <span>sima.gob.ve</span>
                </div>
              </div>
              <div className="px-4 py-3 border-t border-seniat-grid text-[11.5px] text-seniat-muted">
                Isotipo aislado (mín. 24px).
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            01.10 USOS INCORRECTOS (6 TARJETAS)
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s01-10"
            code="01.10"
            title="Usos Incorrectos"
            description="Queda estrictamente prohibido alterar la geometría, cromática, orientación, proporciones o fondos autorizados de la marca SIMA."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-seniat-grid bg-seniat-grid gap-px">
            {/* 1. Stretch / deform */}
            <div className="bg-white flex flex-col border-t-2 border-t-seniat-red">
              <div className="relative h-44 bg-seniat-surface/50 flex items-center justify-center p-6 overflow-hidden">
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 bg-seniat-red text-white text-[10px] font-semibold uppercase">
                  <IconClose className="w-3 h-3" /> 01 · Prohibido
                </span>
                <div style={{ transform: 'scale(1.5, 0.58)' }}>
                  <SimaLockup proposal={activeProposal} variant="sintesis" size="sm" />
                </div>
              </div>
              <div className="p-4 border-t border-seniat-grid">
                <h4 className="text-[14px] font-semibold text-seniat-red">Deformación o estiramiento</h4>
                <p className="text-[12px] text-seniat-muted mt-1">
                  Nunca escalar de forma desproporcionada el isotipo ni el bloque tipográfico.
                </p>
              </div>
            </div>

            {/* 2. Wrong color or Red/Yellow background losing a layer */}
            <div className="bg-white flex flex-col border-t-2 border-t-seniat-red">
              <div className="relative h-44 flex items-center justify-center p-6 overflow-hidden bg-seniat-yellow">
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 bg-seniat-red text-white text-[10px] font-semibold uppercase">
                  <IconClose className="w-3 h-3" /> 02 · Prohibido
                </span>
                <SimaLockup proposal={activeProposal} variant="sintesis" size="sm" />
              </div>
              <div className="p-4 border-t border-seniat-grid">
                <h4 className="text-[14px] font-semibold text-seniat-red">
                  Fondo Rojo/Amarillo o cambio de color
                </h4>
                <p className="text-[12px] text-seniat-muted mt-1">
                  Colocar el logo full-color sobre #FFC60A o #C12037 hace desaparecer una pieza del isotipo.
                </p>
              </div>
            </div>

            {/* 3. Rotation / tilt */}
            <div className="bg-white flex flex-col border-t-2 border-t-seniat-red">
              <div className="relative h-44 bg-seniat-surface/50 flex items-center justify-center p-6 overflow-hidden">
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 bg-seniat-red text-white text-[10px] font-semibold uppercase">
                  <IconClose className="w-3 h-3" /> 03 · Prohibido
                </span>
                <div className="-rotate-12">
                  <SimaLockup proposal={activeProposal} variant="sintesis" size="sm" />
                </div>
              </div>
              <div className="p-4 border-t border-seniat-grid">
                <h4 className="text-[14px] font-semibold text-seniat-red">Rotación o inclinación</h4>
                <p className="text-[12px] text-seniat-muted mt-1">
                  El conjunto debe mantenerse siempre estrictamente alineado a 0° horizontales.
                </p>
              </div>
            </div>

            {/* 4. Drop shadows / external 3D effects */}
            <div className="bg-white flex flex-col border-t-2 border-t-seniat-red">
              <div className="relative h-44 bg-seniat-surface/50 flex items-center justify-center p-6 overflow-hidden">
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 bg-seniat-red text-white text-[10px] font-semibold uppercase">
                  <IconClose className="w-3 h-3" /> 04 · Prohibido
                </span>
                <div style={{ filter: 'drop-shadow(8px 10px 4px rgba(193,32,55,0.65))' }}>
                  <SimaLockup proposal={activeProposal} variant="sintesis" size="sm" />
                </div>
              </div>
              <div className="p-4 border-t border-seniat-grid">
                <h4 className="text-[14px] font-semibold text-seniat-red">
                  Sombras paralelas o efectos 3D externos
                </h4>
                <p className="text-[12px] text-seniat-muted mt-1">
                  No añadir resplandores, biseles, trazos externos ni sombras proyectadas artificiales.
                </p>
              </div>
            </div>

            {/* 5. Altered isotipo-text proportion */}
            <div className="bg-white flex flex-col border-t-2 border-t-seniat-red">
              <div className="relative h-44 bg-seniat-surface/50 flex items-center justify-center p-6 overflow-hidden">
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 bg-seniat-red text-white text-[10px] font-semibold uppercase">
                  <IconClose className="w-3 h-3" /> 05 · Prohibido
                </span>
                <div className="inline-flex items-end gap-1">
                  <IsotipoAsset proposal={activeProposal} className="w-20 h-20" />
                  <span className="text-[14px] font-semibold text-seniat-blue tracking-sima lowercase pb-1">
                    sima
                  </span>
                </div>
              </div>
              <div className="p-4 border-t border-seniat-grid">
                <h4 className="text-[14px] font-semibold text-seniat-red">
                  Alterar proporción isotipo-texto
                </h4>
                <p className="text-[12px] text-seniat-muted mt-1">
                  No sobredimensionar el símbolo ni desalinear la relación jerárquica con la palabra “sima”.
                </p>
              </div>
            </div>

            {/* 6. Enclosing in unapproved shapes */}
            <div className="bg-white flex flex-col border-t-2 border-t-seniat-red">
              <div className="relative h-44 bg-seniat-surface/50 flex items-center justify-center p-6 overflow-hidden">
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 bg-seniat-red text-white text-[10px] font-semibold uppercase">
                  <IconClose className="w-3 h-3" /> 06 · Prohibido
                </span>
                <div className="px-6 py-3 rounded-full border-4 border-dashed border-seniat-red bg-seniat-ochre/30">
                  <SimaLockup proposal={activeProposal} variant="sintesis" size="xs" />
                </div>
              </div>
              <div className="p-4 border-t border-seniat-grid">
                <h4 className="text-[14px] font-semibold text-seniat-red">
                  Encerrar en formas no aprobadas
                </h4>
                <p className="text-[12px] text-seniat-muted mt-1">
                  No contener el logotipo dentro de óvalos, escudos decorativos, sellos o marcos ajenos al sistema.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            01.11 CONVIVENCIA CON OTRAS MARCAS (CO-BRANDING)
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s01-11"
            code="01.11"
            title="Convivencia con Otras Marcas (Co-branding)"
            description="Relación institucional entre la marca matriz SENIAT y la submarca SIMA (o entes aliados) mediante divisoria vertical de 1px y separación equitativa 1X."
            rightSlot={
              <div className="inline-flex border border-seniat-grid bg-seniat-surface p-0.5 rounded-sm">
                <button
                  type="button"
                  onClick={() => setCobrandSurface('light')}
                  className={`px-3 py-1.5 text-[12px] font-medium rounded-sm ${
                    cobrandSurface === 'light'
                      ? 'bg-white text-seniat-blue shadow-sm'
                      : 'text-seniat-muted'
                  }`}
                >
                  Claro (#FFFFFF)
                </button>
                <button
                  type="button"
                  onClick={() => setCobrandSurface('dark')}
                  className={`px-3 py-1.5 text-[12px] font-medium rounded-sm ${
                    cobrandSurface === 'dark'
                      ? 'bg-seniat-blue text-white shadow-sm'
                      : 'text-seniat-muted'
                  }`}
                >
                  Azul (#1A1F53)
                </button>
              </div>
            }
          />

          <div className="border border-seniat-grid bg-white">
            <div
              className={`p-10 sm:p-16 flex flex-col items-center justify-center transition-colors duration-300 ${
                cobrandSurface === 'dark'
                  ? 'bg-seniat-blue swiss-grid-dark text-white'
                  : 'bg-white swiss-grid-bg text-seniat-blue'
              }`}
            >
              {/* Optical horizontal alignment diagram */}
              <div className="relative flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-0 py-6 px-4">
                {/* Horizontal optical center guide */}
                <div
                  className={`hidden sm:block absolute left-0 right-0 top-1/2 -translate-y-1/2 border-t border-dashed pointer-events-none ${
                    cobrandSurface === 'dark' ? 'border-white/20' : 'border-seniat-blue/20'
                  }`}
                />

                {/* Marca Matriz: SENIAT */}
                <div className="relative z-10 flex flex-col items-center sm:items-end px-4">
                  <div className="flex items-center gap-2">
                    <span className="flex flex-col gap-0.5">
                      <span className="w-2.5 h-1.5 bg-seniat-yellow block" />
                      <span className="w-2.5 h-1.5 bg-seniat-blue block border border-white/25" />
                      <span className="w-2.5 h-1.5 bg-seniat-red block" />
                    </span>
                    <span
                      className={`text-[30px] sm:text-[34px] font-bold tracking-[0.04em] lowercase leading-none ${
                        cobrandSurface === 'dark' ? 'text-white' : 'text-seniat-blue'
                      }`}
                    >
                      seniat
                    </span>
                  </div>
                  <span
                    className={`mt-1 text-[9.5px] uppercase tracking-[0.14em] ${
                      cobrandSurface === 'dark' ? 'text-white/65' : 'text-seniat-muted'
                    }`}
                  >
                    Marca Matriz
                  </span>
                </div>

                {/* Left 1X Red Cota */}
                <div className="hidden sm:flex flex-col items-center justify-center w-12 h-14 clearspace-hatch-red border-y border-dashed border-seniat-red/60">
                  <span className="text-[10px] font-mono font-bold text-seniat-red">1X</span>
                </div>

                {/* 1px Vertical Divider */}
                <div
                  className={`w-16 h-px sm:w-px sm:h-16 shrink-0 ${
                    cobrandSurface === 'dark' ? 'bg-white/45' : 'bg-seniat-blue/35'
                  }`}
                />

                {/* Right 1X Red Cota */}
                <div className="hidden sm:flex flex-col items-center justify-center w-12 h-14 clearspace-hatch-red border-y border-dashed border-seniat-red/60">
                  <span className="text-[10px] font-mono font-bold text-seniat-red">1X</span>
                </div>

                {/* Submarca Oficial: SIMA */}
                <div className="relative z-10 px-4">
                  <SimaLockup
                    proposal={activeProposal}
                    variant="horizontal"
                    surface={cobrandSurface}
                    size="sm"
                  />
                </div>
              </div>

              <div
                className={`mt-6 flex flex-wrap items-center justify-center gap-4 text-[11.5px] ${
                  cobrandSurface === 'dark' ? 'text-white/75' : 'text-seniat-muted'
                }`}
              >
                <span className="font-mono text-seniat-red font-semibold">Divisoria: 1px vertical</span>
                <span>·</span>
                <span>Margen simétrico 1X a cada lado</span>
                <span>·</span>
                <span>Alineación óptica por eje central horizontal</span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            01.12 NOMENCLATURA DE ARTES FINALES
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s01-12"
            code="01.12"
            title="Nomenclatura de Artes Finales"
            description="Estructura estandarizada de directorios y convención de nombres para garantizar control de versiones y entrega precisa a imprenta y equipos digitales."
          />

          {/* Color-coded Filename Anatomy */}
          <div className="border border-seniat-grid bg-seniat-surface/50 p-6 sm:p-8 mb-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue">
              Anatomía de Nomenclatura Oficial
            </span>

            <div className="mt-4 flex flex-wrap items-center gap-1.5 font-mono text-[15px] sm:text-[18px] font-semibold">
              <span className="px-3 py-1.5 bg-seniat-blue text-white rounded-sm">SIMA</span>
              <span className="text-seniat-muted">_</span>
              <span className="px-3 py-1.5 bg-seniat-yellow text-seniat-blue rounded-sm">Horizontal</span>
              <span className="text-seniat-muted">_</span>
              <span className="px-3 py-1.5 bg-seniat-red text-white rounded-sm">Tricolor</span>
              <span className="text-seniat-muted">_</span>
              <span className="px-3 py-1.5 bg-seniat-ochre text-seniat-blue rounded-sm">Digital</span>
              <span className="text-seniat-muted">.</span>
              <span className="px-3 py-1.5 bg-seniat-black text-white rounded-sm">svg</span>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-3 text-[11.5px]">
              {[
                { badge: 'Marca', color: 'bg-seniat-blue', desc: 'Identificador fijo SIMA' },
                { badge: 'Variante', color: 'bg-seniat-yellow', desc: 'Horizontal, Vertical, Síntesis, Isotipo' },
                { badge: 'Color', color: 'bg-seniat-red', desc: 'Tricolor, InversoAzul, Negro, Blanco' },
                { badge: 'Formato', color: 'bg-seniat-ochre', desc: 'Digital (RGB) o Impreso (CMYK)' },
                { badge: 'Extensión', color: 'bg-seniat-black', desc: '.ai · .svg · .png · .eps' },
              ].map((part) => (
                <div key={part.badge} className="bg-white p-3 border border-seniat-grid">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 ${part.color}`} />
                    <span className="font-semibold text-seniat-black">{part.badge}</span>
                  </div>
                  <p className="mt-1 font-light text-seniat-muted leading-snug">{part.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Folder Tree + Format Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-seniat-grid bg-seniat-grid gap-px">
            {/* Folder Tree */}
            <div className="lg:col-span-7 bg-white p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-muted mb-4">
                Árbol Interactivo del Paquete de Marca (SIMA_ArtesFinales_2026/)
              </p>

              <div className="space-y-2 font-mono text-[12.5px]">
                {FILE_TREE.map((dir) => {
                  const isOpen = !!openFolders[dir.folder];
                  return (
                    <div key={dir.folder} className="border border-seniat-grid">
                      <button
                        type="button"
                        onClick={() => toggleFolder(dir.folder)}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 bg-seniat-surface/60 hover:bg-seniat-surface text-left transition-colors"
                      >
                        <span className="inline-flex items-center gap-2 font-semibold text-seniat-blue">
                          <IconFolder className="w-4 h-4 text-seniat-ochre" />
                          {dir.folder}/
                        </span>
                        <IconChevron
                          className={`w-4 h-4 text-seniat-muted transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <ul className="divide-y divide-seniat-grid/70 bg-white">
                          {dir.files.map((file) => {
                            const ext = file.split('.').pop()?.toUpperCase();
                            return (
                              <li
                                key={file}
                                className="flex items-center justify-between gap-2 px-4 py-2 text-[12px] text-seniat-ink hover:bg-seniat-surface/40"
                              >
                                <span className="inline-flex items-center gap-2 truncate">
                                  <IconFile className="w-3.5 h-3.5 text-seniat-muted shrink-0" />
                                  <span className="truncate">{file}</span>
                                </span>
                                <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-seniat-surface border border-seniat-grid text-seniat-blue shrink-0">
                                  {ext}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Formats Guide (AI, SVG, PNG, EPS) */}
            <div className="lg:col-span-5 bg-white p-6 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue mb-4">
                  Formatos Incluidos en el Repositorio
                </p>
                <div className="space-y-3">
                  {[
                    {
                      ext: 'SVG',
                      type: 'Vectorial Web / UI',
                      desc: 'Escalable sin pérdida para portales web, apps y sistemas SIMA.',
                    },
                    {
                      ext: 'AI',
                      type: 'Maestro Adobe Illustrator',
                      desc: 'Archivo editable oficial CMYK / Pantone con trazados convertidos a curvas.',
                    },
                    {
                      ext: 'EPS',
                      type: 'Vectorial Imprenta / Plotter',
                      desc: 'Estándar universal para imprenta offset, corte vinilo, bordado y gran formato.',
                    },
                    {
                      ext: 'PNG',
                      type: 'Mapa de bits transparente',
                      desc: 'Exportación a 300 DPI con canal alfa para presentaciones y documentos Office.',
                    },
                  ].map((fmt) => (
                    <div
                      key={fmt.ext}
                      className="p-3.5 border border-seniat-grid bg-seniat-surface/40 flex items-start gap-3"
                    >
                      <span className="px-2 py-1 bg-seniat-blue text-white font-mono text-[11.5px] font-bold rounded-sm shrink-0">
                        .{fmt.ext}
                      </span>
                      <div>
                        <p className="text-[13px] font-semibold text-seniat-black">{fmt.type}</p>
                        <p className="text-[11.5px] font-light text-seniat-muted mt-0.5 leading-snug">
                          {fmt.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
