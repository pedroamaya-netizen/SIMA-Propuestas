import React, { useState } from 'react';
import { PHOTOS } from '../../data/brandData.js';
import { ChapterBanner, SubSectionHeader } from '../ChapterHeader.jsx';
import IsotipoAsset from '../IsotipoAsset.jsx';
import SimaLockup from '../SimaLockup.jsx';

const STATIONERY_TABS = [
  { id: 'flatlay', label: 'Vista General' },
  { id: 'membrete', label: 'Hoja Membretada' },
  { id: 'tarjeta', label: 'Tarjeta 90×55mm' },
  { id: 'sobre', label: 'Sobre Carta' },
  { id: 'carpeta', label: 'Carpeta Corporativa' },
  { id: 'firma', label: 'Firma de Correo' },
];

const APP_GALLERY_TABS = [
  { id: 'corporeo', label: 'Corpóreo 3D' },
  { id: 'folletos', label: 'Folletos' },
  { id: 'afiches', label: 'Afiches (2)' },
  { id: 'revista', label: 'Anuncio Revista' },
  { id: 'valla', label: 'Valla Exterior' },
];

function MiniQrSvg() {
  return (
    <svg viewBox="0 0 36 36" className="w-11 h-11 text-seniat-blue" fill="currentColor" aria-label="Código QR de verificación">
      <rect x="2" y="2" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <rect x="5" y="5" width="4" height="4" />
      <rect x="24" y="2" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <rect x="27" y="5" width="4" height="4" />
      <rect x="2" y="24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <rect x="5" y="27" width="4" height="4" />
      <rect x="15" y="4" width="3" height="3" />
      <rect x="19" y="8" width="3" height="3" />
      <rect x="15" y="15" width="4" height="4" />
      <rect x="21" y="15" width="3" height="3" />
      <rect x="27" y="16" width="5" height="3" />
      <rect x="15" y="22" width="3" height="5" />
      <rect x="21" y="22" width="4" height="3" />
      <rect x="28" y="22" width="4" height="4" />
      <rect x="20" y="29" width="5" height="3" />
      <rect x="28" y="29" width="4" height="3" />
    </svg>
  );
}

export default function Chapter05Applications({ activeProposal }) {
  const [stationeryTab, setStationeryTab] = useState('flatlay');
  const [appTab, setAppTab] = useState('corporeo');

  return (
    <section className="bg-white">
      <ChapterBanner
        id="cap-05"
        number="05"
        title="Papelería y Aplicaciones"
        subtitle="Despliegue integral de la marca SIMA en papelería oficial, entornos digitales, señalética corpórea 3D y medios de gran formato."
        accentColor="#1A1F53"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 divide-y divide-seniat-grid">
        {/* ============================================================
            05.1 PAPELERÍA CORPORATIVA (VISTA GENERAL + 5 PIEZAS)
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s05-1"
            code="05.1"
            title="Papelería Corporativa"
            description="Mockup cenital (flat-lay) y desglose técnico interactivo de cada pieza con cotas reales, aplicando exclusivamente fondos #FFFFFF y #1A1F53."
          />

          {/* Interactive Tabs */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {STATIONERY_TABS.map((tab) => {
              const active = stationeryTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStationeryTab(tab.id)}
                  className={`px-3.5 py-2 text-[12.5px] font-medium border rounded-sm transition-colors ${
                    active
                      ? 'bg-seniat-blue text-white border-seniat-blue'
                      : 'bg-white text-seniat-muted border-seniat-grid hover:border-seniat-blue hover:text-seniat-black'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panels */}
          <div className="border border-seniat-grid bg-seniat-surface/60">
            {/* TAB 0: FLAT-LAY OVERVIEW */}
            {stationeryTab === 'flatlay' && (
              <div className="p-6 sm:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left: Corporate Folder + Business Cards */}
                  <div className="lg:col-span-5 space-y-6">
                    {/* Folder Cover in #1A1F53 */}
                    <div className="relative bg-seniat-blue text-white p-7 aspect-[3/4] shadow-xl flex flex-col justify-between overflow-hidden border border-seniat-blueDark">
                      <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.16em] text-white/60">
                        <span>SENIAT · REPÚBLICA BOLIVARIANA</span>
                        <span>2026</span>
                      </div>
                      <div className="my-auto flex flex-col items-center">
                        <SimaLockup proposal={activeProposal} variant="vertical" surface="dark" size="sm" />
                      </div>
                      <div className="relative z-10 text-[9.5px] font-light text-white/70 text-center">
                        Modernización, automatización y digitalización
                      </div>
                      <svg viewBox="0 0 300 28" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-6" aria-hidden="true">
                        <path d="M0,8 Q150,30 300,6 L300,28 L0,28 Z" fill="#12163D" />
                        <path d="M0,6 Q150,28 300,4" fill="none" stroke="#FFC60A" strokeWidth="2" />
                      </svg>
                    </div>

                    {/* Stacked Front + Back Business Cards */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-seniat-blue p-4 aspect-[90/55] shadow-md flex items-center justify-center border border-seniat-blueDark">
                        <SimaLockup proposal={activeProposal} variant="sintesis" surface="dark" size="xs" />
                      </div>
                      <div className="bg-white p-3.5 aspect-[90/55] shadow-md border border-seniat-grid flex flex-col justify-between">
                        <div>
                          <p className="text-[9.5px] font-semibold text-seniat-blue">Lcdo. Carlos Mendoza</p>
                          <p className="text-[7.5px] text-seniat-muted">Intendencia Nacional de Aduanas</p>
                        </div>
                        <div className="flex items-end justify-between">
                          <div className="text-[7px] text-seniat-muted leading-tight">
                            <p>cmendoza@sima.gob.ve</p>
                            <p>+58 (212) 709-2000</p>
                          </div>
                          <div className="w-6 h-6 text-seniat-blue opacity-80">
                            <MiniQrSvg />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Letterhead + Envelope */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Letterhead Paper */}
                    <div className="bg-white shadow-xl border border-seniat-grid p-6 sm:p-8 aspect-[8.5/10] flex flex-col justify-between relative">
                      <div className="flex items-start justify-between border-b border-seniat-grid pb-4">
                        <SimaLockup proposal={activeProposal} variant="horizontal" surface="light" size="xs" />
                        <div className="text-right">
                          <p className="text-[11px] font-bold tracking-[0.06em] lowercase text-seniat-blue">
                            seniat
                          </p>
                          <p className="text-[8px] text-seniat-muted uppercase tracking-wider">
                            Intendencia Nacional de Aduanas
                          </p>
                        </div>
                      </div>

                      <div className="my-6 space-y-3 text-[10px] text-seniat-muted">
                        <div className="flex justify-between text-[9px]">
                          <span className="font-mono text-seniat-blue">OFICIO N.° INA-SIMA-2026-0412</span>
                          <span>Caracas, 26 de septiembre de 2026</span>
                        </div>
                        <div className="pt-2 space-y-2">
                          <div className="h-2 bg-seniat-blue/20 w-44" />
                          <div className="h-1.5 bg-seniat-grid w-full" />
                          <div className="h-1.5 bg-seniat-grid w-11/12" />
                          <div className="h-1.5 bg-seniat-grid w-4/5" />
                        </div>
                        <div className="pt-2 space-y-2">
                          <div className="h-1.5 bg-seniat-grid w-full" />
                          <div className="h-1.5 bg-seniat-grid w-10/12" />
                          <div className="h-1.5 bg-seniat-grid w-3/4" />
                        </div>
                      </div>

                      <div className="pt-3 border-t border-seniat-blue/20 flex items-center justify-between text-[8px] text-seniat-muted">
                        <span>www.sima.seniat.gob.ve · Torre SENIAT, Plaza Venezuela, Caracas</span>
                        <span className="flex items-center gap-1">
                          <span className="w-4 h-1 bg-seniat-yellow inline-block" />
                          <span className="w-4 h-1 bg-seniat-blue inline-block" />
                          <span className="w-4 h-1 bg-seniat-red inline-block" />
                        </span>
                      </div>
                    </div>

                    {/* Envelope Preview */}
                    <div className="bg-white shadow-lg border border-seniat-grid p-5 flex items-center justify-between">
                      <SimaLockup proposal={activeProposal} variant="sintesis" surface="light" size="xs" />
                      <div className="text-right text-[9px] text-seniat-muted leading-snug">
                        <p className="font-semibold text-seniat-blue">SENIAT · SIMA</p>
                        <p>Sobre Americano 220 × 110 mm</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 1: HOJA MEMBRETADA */}
            {stationeryTab === 'membrete' && (
              <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 flex justify-center">
                  <div className="relative bg-white border border-seniat-grid shadow-lg w-full max-w-[430px] aspect-[210/297] p-8 flex flex-col justify-between">
                    {/* Red technical margin frame 20mm */}
                    <div className="pointer-events-none absolute inset-6 border border-dashed border-seniat-red/40" />
                    <span className="absolute top-1.5 left-1/2 -translate-x-1/2 text-[9px] font-mono text-seniat-red">
                      Margen superior 20 mm · Formato Carta / A4
                    </span>

                    <div className="relative z-10 flex items-center justify-between border-b border-seniat-grid pb-4 pt-2">
                      <SimaLockup proposal={activeProposal} variant="horizontal" surface="light" size="xs" />
                      <div className="text-right">
                        <span className="block text-[12px] font-bold lowercase text-seniat-blue">seniat</span>
                        <span className="block text-[7.5px] text-seniat-muted uppercase tracking-wider">
                          Endoso Oficial
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10 space-y-3 my-auto py-6">
                      <p className="text-[10px] font-mono text-seniat-blue">
                        REF: SENIAT/SIMA/2026-089
                      </p>
                      <p className="text-[12px] font-semibold text-seniat-black">
                        Asunto: Notificación de Despacho Aduanero Automatizado
                      </p>
                      <p className="text-[10px] font-light text-seniat-muted leading-relaxed">
                        El Sistema Integrado de Manejo Aduanero (SIMA) certifica la recepción electrónica
                        de los documentos de carga y manifiestos correspondientes bajo los lineamientos
                        del Manual Institucional Septiembre 2026.
                      </p>
                      <div className="space-y-1.5 pt-2">
                        <div className="h-1.5 bg-seniat-grid w-full" />
                        <div className="h-1.5 bg-seniat-grid w-5/6" />
                        <div className="h-1.5 bg-seniat-grid w-4/6" />
                      </div>
                    </div>

                    <div className="relative z-10 pt-3 border-t border-seniat-blue/25 flex items-center justify-between text-[8px] text-seniat-muted">
                      <span>SENIAT · SIMA · Caracas, Venezuela</span>
                      <span className="font-mono text-seniat-blue">sima.seniat.gob.ve</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-seniat-grid p-6 space-y-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-seniat-blue">
                    Especificaciones · Hoja Membretada
                  </span>
                  <div className="space-y-2.5 text-[12.5px]">
                    {[
                      ['Formatos', 'Carta (215.9×279.4 mm) / A4 (210×297 mm)'],
                      ['Márgenes técnicos', '20 mm perimetral · Caja de texto 170 mm'],
                      ['Papel sugerido', 'Bond blanco 90 g/m² · Acabado mate'],
                      ['Encabezado', 'SIMA Principal Horizontal (izq.) + Endoso SENIAT (der.)'],
                      ['Tipografía', 'Georama Regular 10 pt · Interlineado 14 pt'],
                    ].map(([k, v]) => (
                      <div key={k} className="pb-2 border-b border-seniat-grid/80">
                        <span className="block text-[10.5px] uppercase tracking-wider text-seniat-muted">
                          {k}
                        </span>
                        <span className="font-medium text-seniat-black">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: TARJETA DE PRESENTACIÓN (90x55 mm) */}
            {stationeryTab === 'tarjeta' && (
              <div className="p-6 sm:p-10 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  {/* Tiro (#1A1F53) */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-seniat-muted mb-2">
                      <span>TIRO (ANVERSO) · #1A1F53</span>
                      <span className="text-seniat-red font-semibold">90 × 55 mm</span>
                    </div>
                    <div className="relative bg-seniat-blue aspect-[90/55] p-8 shadow-xl flex flex-col items-center justify-center overflow-hidden">
                      <SimaLockup proposal={activeProposal} variant="horizontal" surface="dark" size="sm" />
                      <div className="absolute bottom-0 left-0 right-0 h-1.5 grid grid-cols-12">
                        <div className="col-span-6 bg-seniat-yellow" />
                        <div className="col-span-4 bg-seniat-red" />
                        <div className="col-span-2 bg-seniat-ochre" />
                      </div>
                    </div>
                  </div>

                  {/* Retiro (#FFFFFF + Datos + QR) */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-seniat-muted mb-2">
                      <span>RETIRO (REVERSO) · #FFFFFF</span>
                      <span className="text-seniat-red font-semibold">Margen 6 mm</span>
                    </div>
                    <div className="relative bg-white border border-seniat-grid aspect-[90/55] p-7 shadow-xl flex flex-col justify-between">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-[16px] font-semibold text-seniat-blue tracking-[-0.015em]">
                            Lcdo. Carlos Mendoza
                          </p>
                          <p className="text-[11.5px] font-medium text-seniat-muted">
                            Coordinador de Operaciones Aduaneras
                          </p>
                        </div>
                        <IsotipoAsset proposal={activeProposal} className="w-7 h-7" />
                      </div>

                      <div className="flex items-end justify-between gap-4 pt-3 border-t border-seniat-grid">
                        <div className="space-y-0.5 text-[10.5px] text-seniat-ink leading-snug">
                          <p className="font-medium text-seniat-blue">cmendoza@sima.seniat.gob.ve</p>
                          <p>+58 (212) 709-2000 · Ext. 4108</p>
                          <p className="text-seniat-muted">Torre SENIAT, Plaza Venezuela · Caracas</p>
                        </div>
                        <div className="p-1.5 border border-seniat-grid bg-white shrink-0">
                          <MiniQrSvg />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-[12px] text-seniat-muted">
                  Acabado recomendado: cartulina sulfatada o opalina 350 g/m² con laminado mate al tiro y barniz UV selectivo en el isotipo.
                </p>
              </div>
            )}

            {/* TAB 3: SOBRE CARTA (TROQUEL + CERRADO) */}
            {stationeryTab === 'sobre' && (
              <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Closed Front View */}
                <div>
                  <span className="block text-[11px] font-mono text-seniat-blue font-semibold mb-2">
                    VISTA CERRADA FRONTAL · 220 × 110 mm (DL)
                  </span>
                  <div className="bg-white border border-seniat-grid shadow-lg aspect-[220/110] p-6 flex flex-col justify-between relative">
                    <div className="flex items-start justify-between">
                      <SimaLockup proposal={activeProposal} variant="horizontal" surface="light" size="xs" />
                      <div className="w-12 h-14 border border-dashed border-seniat-grid flex items-center justify-center text-[8.5px] text-seniat-muted">
                        Franqueo
                      </div>
                    </div>
                    <div className="flex items-end justify-between">
                      <p className="text-[9px] text-seniat-muted">
                        SENIAT · Intendencia Nacional de Aduanas · Caracas
                      </p>
                      <div className="w-36 space-y-1.5">
                        <div className="h-1.5 bg-seniat-grid w-full" />
                        <div className="h-1.5 bg-seniat-grid w-4/5" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-seniat-blue" />
                  </div>
                </div>

                {/* Unfolded Die-Line Technical Blueprint */}
                <div>
                  <span className="block text-[11px] font-mono text-seniat-red font-semibold mb-2">
                    TROQUEL TÉCNICO DESPLEGADO (LÍNEA DE CORTE Y DOBLEZ)
                  </span>
                  <div className="bg-white border border-seniat-grid p-6 flex flex-col items-center">
                    <svg viewBox="0 0 360 210" className="w-full max-w-[360px]" fill="none">
                      {/* Top flap */}
                      <path d="M55 58 L95 16 L265 16 L305 58" stroke="#C12037" strokeWidth="1.2" fill="#1A1F53" fillOpacity="0.06" />
                      {/* Left & right flaps */}
                      <path d="M55 58 L20 75 L20 145 L55 160" stroke="#C12037" strokeWidth="1.2" />
                      <path d="M305 58 L340 75 L340 145 L305 160" stroke="#C12037" strokeWidth="1.2" />
                      {/* Bottom flap */}
                      <path d="M55 160 L80 198 L280 198 L305 160" stroke="#C12037" strokeWidth="1.2" />
                      {/* Center fold box */}
                      <rect x="55" y="58" width="250" height="102" stroke="#1A1F53" strokeWidth="1.2" strokeDasharray="4 3" fill="#FFFFFF" />
                      {/* Cotas */}
                      <text x="150" y="112" fill="#1A1F53" fontSize="10" fontFamily="monospace" fontWeight="600">
                        220 × 110 mm
                      </text>
                      <text x="148" y="42" fill="#C12037" fontSize="8.5" fontFamily="monospace">
                        Solapa 38 mm
                      </text>
                    </svg>
                    <div className="mt-2 flex items-center gap-5 text-[10.5px] text-seniat-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-4 h-px bg-seniat-red inline-block" /> Corte de troquel
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-4 border-t border-dashed border-seniat-blue inline-block" /> Hendido / Doblez
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: CARPETA CORPORATIVA */}
            {stationeryTab === 'carpeta' && (
              <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Portada #1A1F53 */}
                <div>
                  <span className="block text-[11px] font-mono text-seniat-blue font-semibold mb-2">
                    PORTADA EXTERIOR · 225 × 310 mm · #1A1F53
                  </span>
                  <div className="relative bg-seniat-blue text-white aspect-[225/310] max-w-[340px] mx-auto shadow-xl p-8 flex flex-col justify-between overflow-hidden">
                    <span className="text-[9.5px] uppercase tracking-[0.16em] text-white/60">
                      SENIAT · SUBMARCA OFICIAL
                    </span>
                    <div className="my-auto flex flex-col items-center">
                      <SimaLockup proposal={activeProposal} variant="vertical" surface="dark" size="md" />
                    </div>
                    <p className="relative z-10 text-[10px] font-light text-white/75 text-center">
                      Modernización, automatización y digitalización
                    </p>
                    <svg viewBox="0 0 300 32" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-7" aria-hidden="true">
                      <path d="M0,10 Q150,32 300,8 L300,32 L0,32 Z" fill="#12163D" />
                      <path d="M0,8 Q150,30 300,6" fill="none" stroke="#FFC60A" strokeWidth="2.5" />
                    </svg>
                  </div>
                </div>

                {/* Interior con Solapa y Ranuras */}
                <div>
                  <span className="block text-[11px] font-mono text-seniat-blue font-semibold mb-2">
                    INTERIOR DESPLEGADO · SOLAPA + RANURAS TARJETA
                  </span>
                  <div className="bg-white border border-seniat-grid shadow-xl aspect-[450/310] p-4 grid grid-cols-2 gap-0 relative">
                    {/* Left inner cover */}
                    <div className="border-r border-dashed border-seniat-grid p-4 flex flex-col justify-between bg-seniat-surface/35">
                      <span className="text-[9px] font-mono text-seniat-muted">RETIRO IZQUIERDO</span>
                      <div className="opacity-20 self-center">
                        <IsotipoAsset proposal={activeProposal} className="w-20 h-20" />
                      </div>
                      <span className="text-[8.5px] text-seniat-muted">sima.seniat.gob.ve</span>
                    </div>

                    {/* Right inner cover with pocket flap & card slits */}
                    <div className="relative p-4 flex flex-col justify-end bg-white overflow-hidden">
                      <span className="absolute top-4 right-4 text-[9px] font-mono text-seniat-muted">
                        SOLAPA 95 mm
                      </span>
                      {/* Pocket Flap in #1A1F53 */}
                      <div className="relative bg-seniat-blue p-4 h-36 flex flex-col items-center justify-center border-t-2 border-seniat-yellow">
                        {/* Business card die-cut slits */}
                        <div className="w-32 h-16 border border-dashed border-white/40 flex items-center justify-center relative">
                          <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-seniat-yellow" />
                          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-seniat-yellow" />
                          <span className="text-[8.5px] font-mono text-white/80 text-center">
                            Ranuras Tarjeta
                            <br />
                            90 × 55 mm
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: FIRMA DE CORREO DIGITAL */}
            {stationeryTab === 'firma' && (
              <div className="p-6 sm:p-10">
                <div className="max-w-2xl mx-auto bg-white border border-seniat-grid shadow-lg overflow-hidden">
                  {/* Mock Email Client Header */}
                  <div className="px-5 py-3 bg-seniat-surface border-b border-seniat-grid flex items-center justify-between text-[11.5px]">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-seniat-red/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-seniat-yellow" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                      <span className="ml-2 font-medium text-seniat-black">
                        Re: Validación Electrónica de Manifiesto Aduanero
                      </span>
                    </div>
                    <span className="font-mono text-[10.5px] text-seniat-muted">HTML · 600px</span>
                  </div>

                  {/* Email Body */}
                  <div className="p-6 sm:p-8 text-[13px] text-seniat-ink space-y-5">
                    <p className="text-seniat-muted leading-relaxed">
                      Estimado equipo operativo, adjunto la confirmación del manifiesto procesado
                      satisfactoriamente a través de la plataforma SIMA.
                    </p>

                    {/* Official Signature Block */}
                    <div className="pt-5 border-t border-seniat-grid">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                        <div className="sm:pr-5 sm:border-r sm:border-seniat-grid shrink-0">
                          <SimaLockup
                            proposal={activeProposal}
                            variant="horizontal"
                            surface="light"
                            size="sm"
                          />
                        </div>
                        <div className="space-y-0.5 text-[12px]">
                          <p className="text-[15px] font-semibold text-seniat-blue">
                            Ing. Mariana Valero
                          </p>
                          <p className="font-medium text-seniat-black">
                            Gerencia de Automatización Aduanera · SENIAT
                          </p>
                          <p className="text-seniat-muted pt-1">
                            mvalero@sima.seniat.gob.ve · +58 (212) 709-2000 Ext. 3120
                          </p>
                          <p className="text-seniat-blue font-medium">
                            www.sima.seniat.gob.ve
                          </p>
                        </div>
                      </div>

                      {/* Tricolor thin divider + Legal Notice */}
                      <div className="mt-4 h-0.5 w-full grid grid-cols-12">
                        <div className="col-span-5 bg-seniat-yellow" />
                        <div className="col-span-5 bg-seniat-blue" />
                        <div className="col-span-2 bg-seniat-red" />
                      </div>
                      <p className="mt-3 text-[10px] font-light text-seniat-muted leading-relaxed">
                        AVISO DE CONFIDENCIALIDAD: Este mensaje y sus archivos adjuntos contienen
                        información oficial del Servicio Nacional Integrado de Administración Aduanera
                        y Tributaria (SENIAT — SIMA). Su uso no autorizado está prohibido por la ley.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ============================================================
            05.2 APLICACIONES ARQUITECTÓNICAS Y PROMOCIONALES
            ============================================================ */}
        <div className="py-14 sm:py-16">
          <SubSectionHeader
            id="s05-2"
            code="05.2"
            title="Aplicaciones Arquitectónicas y Promocionales"
            description="Galería realista adaptada dinámicamente al activo seleccionado: corpóreo 3D, folletos, afiches, anuncio editorial y valla exterior."
          />

          {/* Interactive Application Tabs */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {APP_GALLERY_TABS.map((tab) => {
              const active = appTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAppTab(tab.id)}
                  className={`px-3.5 py-2 text-[12.5px] font-medium border rounded-sm transition-colors ${
                    active
                      ? 'bg-seniat-blue text-white border-seniat-blue'
                      : 'bg-white text-seniat-muted border-seniat-grid hover:border-seniat-blue hover:text-seniat-black'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="border border-seniat-grid bg-seniat-surface/50 overflow-hidden">
            {/* APP 1: LOGOTIPO CORPÓREO 3D EN RECEPCIÓN */}
            {appTab === 'corporeo' && (
              <div className="relative">
                <div className="relative h-[420px] sm:h-[490px] overflow-hidden bg-seniat-surface">
                  <img
                    src={PHOTOS.lobbyBright}
                    alt="Recepción institucional con muro arquitectónico"
                    className="w-full h-full object-cover"
                  />
                  {/* Soft indirect architectural ceiling wash */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(ellipse at 50% 34%, rgba(255,255,255,0.22) 0%, rgba(26,31,83,0.18) 100%)',
                    }}
                  />

                  {/* Mounted 3D Volumetric Reception Plaque */}
                  <div className="absolute inset-0 flex items-center justify-center px-6 -translate-y-6">
                    <div
                      className="relative px-10 py-8 rounded-sm bg-seniat-blue/95 border border-white/15"
                      style={{
                        boxShadow:
                          '0 22px 45px rgba(10,14,42,0.42), 0 0 38px rgba(255,198,10,0.22), inset 0 1px 0 rgba(255,255,255,0.25)',
                      }}
                    >
                      {/* Indirect LED halo behind plaque */}
                      <div
                        className="pointer-events-none absolute -inset-3 -z-10 blur-xl opacity-55"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,198,10,0.45), rgba(255,255,255,0.35), rgba(255,198,10,0.45))',
                        }}
                      />
                      {/* Extruded 3D Volume Shadow on Logo */}
                      <div
                        style={{
                          filter:
                            'drop-shadow(0 2px 0 rgba(8,11,34,0.8)) drop-shadow(0 5px 10px rgba(0,0,0,0.45))',
                        }}
                      >
                        <SimaLockup
                          proposal={activeProposal}
                          variant="horizontal"
                          surface="dark"
                          size="lg"
                        />
                      </div>
                    </div>
                  </div>

                  <span className="absolute bottom-4 left-5 px-3 py-1 bg-white/90 text-seniat-blue text-[11px] font-semibold border border-seniat-grid">
                    Corpóreo 3D en acrílico lacado 25 mm + retroiluminación LED cálida indirecta
                  </span>
                </div>
              </div>
            )}

            {/* APP 2: FOLLETOS CORPORATIVOS (TRÍPTICO) */}
            {appTab === 'folletos' && (
              <div className="p-6 sm:p-12 bg-gradient-to-b from-seniat-surface to-white">
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 shadow-2xl border border-seniat-grid">
                  {/* Panel 1: Cover #1A1F53 */}
                  <div className="bg-seniat-blue text-white p-7 flex flex-col justify-between min-h-[380px] relative overflow-hidden">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-seniat-yellow">
                      Guía del Usuario · 2026
                    </span>
                    <div className="my-8">
                      <SimaLockup proposal={activeProposal} variant="vertical" surface="dark" size="sm" />
                    </div>
                    <div className="relative z-10">
                      <p className="text-[14px] font-semibold leading-snug">
                        Aduanas digitales sin fricción
                      </p>
                      <p className="mt-1 text-[11px] font-light text-white/75">
                        Modernización, automatización y digitalización
                      </p>
                    </div>
                    <svg viewBox="0 0 300 32" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-7">
                      <path d="M0,12 Q150,34 300,6 L300,32 L0,32 Z" fill="#12163D" />
                      <path d="M0,10 Q150,32 300,4" fill="none" stroke="#FFC60A" strokeWidth="2.5" />
                    </svg>
                  </div>

                  {/* Panel 2: Inside Content White */}
                  <div className="bg-white p-7 flex flex-col justify-between min-h-[380px] border-x border-seniat-grid">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-seniat-blue">
                        01 · Trazabilidad Integral
                      </span>
                      <h4 className="mt-2 text-[19px] font-semibold text-seniat-blue leading-tight">
                        Control en tiempo real de cada operación
                      </h4>
                      <p className="mt-3 text-[12px] font-light text-seniat-muted leading-relaxed">
                        SIMA centraliza manifiestos electrónicos, declaraciones DUA e inspecciones en
                        puertos, aeropuertos y aduanas terrestres.
                      </p>
                      <div className="mt-5 aspect-[16/10] overflow-hidden border border-seniat-grid">
                        <img src={PHOTOS.portWide} alt="Puerto" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <p className="text-[10px] text-seniat-muted pt-3 border-t border-seniat-grid">
                      Intendencia Nacional de Aduanas · SENIAT
                    </p>
                  </div>

                  {/* Panel 3: Back / Benefits */}
                  <div className="bg-seniat-surface/60 p-7 flex flex-col justify-between min-h-[380px]">
                    <div className="space-y-4">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-seniat-red font-semibold">
                        02 · Beneficios Clave
                      </span>
                      {[
                        ['100% Digital', 'Reducción de tiempos de desaduanamiento.'],
                        ['Interoperabilidad', 'Conexión directa con agentes y operadores.'],
                        ['Transparencia', 'Auditoría automática y trazabilidad verificable.'],
                      ].map(([t, d]) => (
                        <div key={t} className="p-3 bg-white border border-seniat-grid">
                          <p className="text-[12.5px] font-semibold text-seniat-blue">{t}</p>
                          <p className="text-[11px] font-light text-seniat-muted mt-0.5">{d}</p>
                        </div>
                      ))}
                    </div>
                    <div className="pt-4 border-t border-seniat-grid flex items-center justify-between">
                      <IsotipoAsset proposal={activeProposal} className="w-8 h-8" />
                      <span className="text-[10.5px] font-mono text-seniat-blue">sima.seniat.gob.ve</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* APP 3: AFICHES INSTITUCIONALES (2 POSTERS: TIPOGRÁFICO + FOTOGRÁFICO) */}
            {appTab === 'afiches' && (
              <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {/* Poster 1: Typographic Swiss Poster */}
                <div className="bg-seniat-blue text-white aspect-[3/4] shadow-2xl p-8 flex flex-col justify-between relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <SimaLockup proposal={activeProposal} variant="sintesis" surface="dark" size="sm" />
                    <span className="text-[10px] font-mono text-seniat-yellow">AFICHE 01 · TIPOGRÁFICO</span>
                  </div>

                  <div className="my-auto py-6">
                    <div className="w-12 h-1 bg-seniat-yellow mb-5" />
                    <h4 className="text-[32px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.05]">
                      Modernización,
                      <br />
                      automatización y
                      <br />
                      <span className="text-seniat-yellow">digitalización.</span>
                    </h4>
                    <p className="mt-4 text-[13px] font-light text-white/80 max-w-xs leading-relaxed">
                      La nueva arquitectura digital aduanera al servicio del comercio nacional.
                    </p>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-white/15 flex items-center justify-between text-[11px]">
                    <span className="font-semibold tracking-wider lowercase">seniat</span>
                    <span className="font-mono text-white/70">sima.seniat.gob.ve</span>
                  </div>
                </div>

                {/* Poster 2: Photographic Poster */}
                <div className="relative aspect-[3/4] shadow-2xl overflow-hidden flex flex-col justify-between p-8 text-white bg-seniat-blueDark">
                  <img
                    src={PHOTOS.airportDusk}
                    alt="Terminal aérea nocturna"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(26,31,83,0.78) 0%, rgba(26,31,83,0.18) 48%, rgba(26,31,83,0.92) 100%)',
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <SimaLockup proposal={activeProposal} variant="horizontal" surface="dark" size="sm" />
                  </div>

                  <div className="relative z-10 mt-auto">
                    <span className="inline-block px-2 py-0.5 bg-seniat-yellow text-seniat-blue text-[10px] font-bold uppercase tracking-wider mb-3">
                      AFICHE 02 · FOTOGRÁFICO
                    </span>
                    <h4 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.02em] leading-[1.08]">
                      Conectando puertos y aeropuertos en tiempo real
                    </h4>
                    <p className="mt-2 text-[12px] font-light text-white/80">
                      Sistema Integrado de Manejo Aduanero · SENIAT
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* APP 4: ANUNCIO EDITORIAL / REVISTA A DOBLE PÁGINA */}
            {appTab === 'revista' && (
              <div className="p-6 sm:p-10">
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 shadow-2xl border border-seniat-grid bg-white">
                  {/* Left Page: Full-bleed Photo */}
                  <div className="relative min-h-[340px] md:min-h-[420px] overflow-hidden border-r border-seniat-grid">
                    <img
                      src={PHOTOS.customsAgents}
                      alt="Funcionarios aduanales revisando sistema digital"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/25 to-transparent pointer-events-none" />
                    <span className="absolute bottom-4 left-5 px-2.5 py-1 bg-white/90 text-seniat-blue text-[10px] font-mono">
                      14 · COMERCIO EXTERIOR 2026
                    </span>
                  </div>

                  {/* Right Page: Swiss Editorial Layout */}
                  <div className="relative p-8 sm:p-10 flex flex-col justify-between bg-white">
                    <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/[0.06] to-transparent pointer-events-none" />

                    <div className="flex items-center justify-between text-[10px] font-mono text-seniat-muted">
                      <span>ANUNCIO EDITORIAL · DOBLE PÁGINA</span>
                      <span>15</span>
                    </div>

                    <div className="my-8">
                      <SimaLockup proposal={activeProposal} variant="horizontal" surface="light" size="sm" />
                      <h4 className="mt-6 text-[26px] font-semibold text-seniat-blue tracking-[-0.02em] leading-[1.15]">
                        Precisión digital para el comercio aduanero del futuro.
                      </h4>
                      <p className="mt-4 text-[12.5px] font-light text-seniat-muted leading-relaxed">
                        Con la implementación del Sistema Integrado de Manejo Aduanero (SIMA), el
                        SENIAT consolida una plataforma unificada que agiliza las operaciones de
                        importación y exportación con total transparencia.
                      </p>
                    </div>

                    <div className="pt-4 border-t border-seniat-grid flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-seniat-blue">
                        Modernización, automatización y digitalización
                      </span>
                      <span className="w-10 h-1 bg-seniat-yellow inline-block" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* APP 5: VALLA PUBLICITARIA EXTERIOR (BILLBOARD) */}
            {appTab === 'valla' && (
              <div className="p-6 sm:p-10 bg-gradient-to-b from-[#DDE5F0] via-[#EEF2F7] to-[#E3E7EE]">
                <div className="max-w-4xl mx-auto">
                  {/* Billboard Frame */}
                  <div className="relative bg-seniat-blue text-white border-[6px] border-[#1F2433] shadow-2xl overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-12 min-h-[250px] sm:min-h-[280px]">
                      <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                        <SimaLockup
                          proposal={activeProposal}
                          variant="horizontal"
                          surface="dark"
                          size="md"
                        />
                        <div className="mt-6">
                          <h4 className="text-[24px] sm:text-[32px] font-bold tracking-[-0.025em] leading-[1.08] text-white">
                            Aduanas inteligentes en tiempo real.
                          </h4>
                          <p className="mt-2 text-[13px] font-light text-seniat-yellow">
                            Modernización, automatización y digitalización · SENIAT
                          </p>
                        </div>
                      </div>

                      <div className="md:col-span-5 relative min-h-[170px]">
                        <img
                          src={PHOTOS.portWide}
                          alt="Puerto marítimo moderno"
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(90deg, #1A1F53 0%, rgba(26,31,83,0.2) 38%, transparent 100%)',
                          }}
                        />
                      </div>
                    </div>

                    {/* High-visibility institutional bottom accent */}
                    <div className="h-2 w-full grid grid-cols-12">
                      <div className="col-span-7 bg-seniat-yellow" />
                      <div className="col-span-5 bg-seniat-red" />
                    </div>
                  </div>

                  {/* Billboard Steel Support Pillar */}
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-12 bg-gradient-to-r from-[#2D3342] via-[#4C556A] to-[#262B38] shadow-inner" />
                    <div className="w-40 h-2 bg-[#262B38]/30 rounded-full blur-[1px]" />
                  </div>
                  <p className="mt-3 text-center text-[11.5px] font-mono text-seniat-muted">
                    VALLA EXTERIOR 12 × 4 m · LECTURA A 80 KM/H · CONTRASTE #1A1F53 + #FFFFFF
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
