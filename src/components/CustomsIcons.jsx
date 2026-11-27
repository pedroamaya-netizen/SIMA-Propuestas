import React from 'react';

/**
 * Complete Linear Customs Iconography — 10-icon official digital set
 * Specs: 1.5px uniform stroke, 24x24 optical grid, rounded caps & joins.
 * Colors: #272F6E on light / #FFFFFF on dark.
 * Strictly domain iconography for Section 04 — NEVER replaces the SIMA isotipo.
 */
export const CUSTOMS_ICONS = [
  {
    id: 'importacion',
    name: 'Importación',
    code: 'ADU-01',
    description: 'Ingreso y nacionalización de mercancías en territorio aduanero.',
    render: (className = 'w-7 h-7') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <path d="M12 3v10" />
        <path d="m8.5 9.5 3.5 3.5 3.5-3.5" />
        <path d="M4 13.5V19a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-5.5" />
        <path d="M4 16.5h16" />
      </svg>
    ),
  },
  {
    id: 'exportacion',
    name: 'Exportación',
    code: 'ADU-02',
    description: 'Despacho y salida de carga hacia mercados internacionales.',
    render: (className = 'w-7 h-7') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <path d="M12 13V3" />
        <path d="m8.5 6.5 3.5-3.5 3.5 3.5" />
        <path d="M4 13.5V19a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-5.5" />
        <path d="M4 16.5h16" />
      </svg>
    ),
  },
  {
    id: 'puerto',
    name: 'Puerto',
    code: 'ADU-03',
    description: 'Aduana marítima, muelles, buques y terminales portuarias.',
    render: (className = 'w-7 h-7') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <path d="M4 14.5 6 19h12l2-4.5H4Z" />
        <path d="M6.5 14.5v-4h11v4" />
        <path d="M9.5 10.5V7h5v3.5" />
        <path d="M12 7V4.5" />
        <path d="M2.5 21.5c1.5 0 2-.8 3.2-.8s1.7.8 3.1.8 1.9-.8 3.2-.8 1.9.8 3.2.8 1.7-.8 3.1-.8 1.7.8 3.2.8" />
      </svg>
    ),
  },
  {
    id: 'aeropuerto',
    name: 'Aeropuerto',
    code: 'ADU-04',
    description: 'Aduana aérea, logística expresa y terminales de carga aérea.',
    render: (className = 'w-7 h-7') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z" />
      </svg>
    ),
  },
  {
    id: 'carga',
    name: 'Carga',
    code: 'ADU-05',
    description: 'Contenedores intermodales, precintos y trazabilidad logística.',
    render: (className = 'w-7 h-7') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <rect x="2.5" y="6" width="19" height="12" rx="1.5" />
        <path d="M7.5 6v12" />
        <path d="M12 6v12" />
        <path d="M16.5 6v12" />
        <path d="M2.5 18v2" />
        <path d="M21.5 18v2" />
        <path d="M9.5 6V4h5v2" />
      </svg>
    ),
  },
  {
    id: 'courier',
    name: 'Courier',
    code: 'ADU-06',
    description: 'Paquetería expresa y envíos rápidos internacionales.',
    render: (className = 'w-7 h-7') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <path d="M12.5 3.5 20 7.5v8.5l-7.5 4-7.5-4V7.5l7.5-4Z" />
        <path d="M12.5 11.5 20 7.5" />
        <path d="M12.5 11.5v8.5" />
        <path d="M12.5 11.5 5 7.5" />
        <path d="M2.5 10.5h2" />
        <path d="M1.5 13.5h3" />
      </svg>
    ),
  },
  {
    id: 'documentacion',
    name: 'Documentación',
    code: 'ADU-07',
    description: 'Declaraciones, manifiestos y expedientes digitales.',
    render: (className = 'w-7 h-7') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <path d="M6.5 3.5h7.5L19 8.5V19a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19V5A1.5 1.5 0 0 1 6.5 3.5Z" />
        <path d="M14 3.5V8.5h5" />
        <path d="M8.5 12h7" />
        <path d="M8.5 15.2h7" />
        <path d="M8.5 18h4" />
      </svg>
    ),
  },
  {
    id: 'terrestre',
    name: 'Terrestre',
    code: 'ADU-08',
    description: 'Transporte por carretera, aduanas fronterizas y pasos terrestres.',
    render: (className = 'w-7 h-7') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <path d="M2.5 6.5h11.5v9.5H2.5z" />
        <path d="M14 9.5h4.2l3.3 3.3V16H14" />
        <circle cx="7" cy="17.5" r="2" />
        <circle cx="17.5" cy="17.5" r="2" />
        <path d="M9 17.5h6.5" />
      </svg>
    ),
  },
  {
    id: 'reportes',
    name: 'Reportes',
    code: 'ADU-09',
    description: 'Estadísticas, tableros de gestión y reportes aduaneros.',
    render: (className = 'w-7 h-7') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <path d="M3.5 19.5h17" />
        <rect x="5.5" y="12.5" width="3" height="7" rx="0.75" />
        <rect x="10.5" y="8.5" width="3" height="11" rx="0.75" />
        <rect x="15.5" y="4.5" width="3" height="15" rx="0.75" />
      </svg>
    ),
  },
  {
    id: 'alertas',
    name: 'Alertas',
    code: 'ADU-10',
    description: 'Notificaciones críticas, inspecciones y control de riesgo.',
    render: (className = 'w-7 h-7') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
        <path d="M10.7 4.2 3.1 17.4a1.5 1.5 0 0 0 1.3 2.25h15.2a1.5 1.5 0 0 0 1.3-2.25L13.3 4.2a1.5 1.5 0 0 0-2.6 0Z" />
        <path d="M12 9.5v4" />
        <path d="M12 16.5h.01" />
      </svg>
    ),
  },
];

export function IconCopy({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function IconCheck({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function IconClose({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function IconLink({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

export function IconMenu({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function IconArrowUp({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  );
}

export function IconFolder({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.8l2 2h8.2A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5v-11Z" />
    </svg>
  );
}

export function IconFile({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M6 3.5h8L19 8.5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z" />
      <path d="M14 3.5v5h5" />
    </svg>
  );
}

export function IconGlobe({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8" />
      <path d="M3.6 15h16.8" />
      <path d="M12 3a13.5 13.5 0 0 1 0 18" />
      <path d="M12 3a13.5 13.5 0 0 0 0 18" />
    </svg>
  );
}

export function IconMail({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function IconPhone({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M5.5 4h3l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5L16 14l4 1.5v3a1.5 1.5 0 0 1-1.5 1.5C10.5 20 4 13.5 4 5.5A1.5 1.5 0 0 1 5.5 4Z" />
    </svg>
  );
}

export function IconMonitor({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8" />
      <path d="M12 16v4" />
    </svg>
  );
}

export function IconTablet({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M11 17.5h2" />
    </svg>
  );
}

export function IconSmartphone({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M11 17.5h2" />
    </svg>
  );
}
