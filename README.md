# SIMA — Guía Rápida de Identidad Visual (SENIAT)

Aplicación web editorial e interactiva de **Brand Guidelines** para **SIMA (Sistema Integrado de Manejo Aduanero)**, submarca oficial del **SENIAT** (Manual Septiembre 2026).

## Activos Originales (Regla Estricta)

Coloca los archivos originales sin alterar dentro de `public/logos/`:

- `public/logos/SVG/Asset 1.svg` (fallback: `public/logos/PNG/Asset 1.png`)
- `public/logos/SVG/Asset 2.svg` (fallback: `public/logos/PNG/Asset 2.png`)
- `public/logos/SVG/Asset 3.svg` (fallback: `public/logos/PNG/Asset 3.png`)

## Ejecución local

```bash
npm install
npm run dev
```

## Enlaces directos por propuesta

- `/?opcion=1` → Propuesta 1 (`Asset 1.svg`)
- `/?opcion=2` → Propuesta 2 (`Asset 2.svg`)
- `/?opcion=3` → Propuesta 3 (`Asset 3.svg`)
