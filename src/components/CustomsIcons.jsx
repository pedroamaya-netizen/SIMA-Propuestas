import React from 'react';

/**
 * Official Linear Customs Iconography (1.5px stroke, 24x24 optical grid)
 * Domain icons: Importación, Exportación, Puerto, Aeropuerto, Carga.
 * Strictly domain iconography for Section 04 — NEVER replaces the SIMA isotipo.
 */
export const CUSTOMS_ICONS = [
  {
    id: 'importacion',
    name: 'Importación',
    code: 'ADU-01',
    description: 'Ingreso y nacionalización de mercancías en territorio aduanero.',
    render: (className = 'w-8 h-8') => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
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
    description: 'Despacho y salida de carga hacia destinos internacionales.',
    render: (className = 'w-8 h-8') => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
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
    render: (className = 'w-8 h-8') => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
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
    description: 'Aduana aérea, logística expresa y control de carga aérea.',
    render: (className = 'w-8 h-8') => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z" />
      </svg>
    ),
  },
  {
    id: 'carga',
    name: 'Carga',
    code: 'ADU-05',
    description: 'Contenedores intermodales, precintos y trazabilidad logística.',
    render: (className = 'w-8 h-8') => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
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
];

export function IconCopy({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function IconCheck({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function IconClose({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function IconLink({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

export function IconMenu({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function IconArrowUp({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  );
}
