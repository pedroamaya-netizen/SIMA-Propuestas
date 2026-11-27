import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NAV_LINKS, PROPOSALS } from './data/brandData.js';
import Navbar from './components/Navbar.jsx';
import Section00Proposals from './components/Section00Proposals.jsx';
import HeroSection from './components/HeroSection.jsx';
import Section01Logo from './components/Section01Logo.jsx';
import Section02Color from './components/Section02Color.jsx';
import Section03Typography from './components/Section03Typography.jsx';
import Section04Resources from './components/Section04Resources.jsx';
import Section05Mockups from './components/Section05Mockups.jsx';
import ToastPill from './components/ToastPill.jsx';
import { IconArrowUp } from './components/CustomsIcons.jsx';

function readOptionFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = Number(params.get('opcion'));
    if (raw === 1 || raw === 2 || raw === 3) {
      return raw;
    }
  } catch {
    // default to 1
  }
  return 1;
}

function writeOptionToUrl(optionId) {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('opcion', String(optionId));
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
  } catch {
    // ignore
  }
}

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    if (previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus({ preventScroll: true });
    }
  }
}

export default function App() {
  const [selectedOption, setSelectedOption] = useState(() => readOptionFromUrl());
  const [activeSection, setActiveSection] = useState('propuestas');
  const [isSwapping, setIsSwapping] = useState(false);
  const [toast, setToast] = useState(null);

  const toastTimerRef = useRef(null);
  const swapTimerRef = useRef(null);
  const lastAnnouncementRef = useRef('');

  const activeProposal = useMemo(
    () => PROPOSALS.find((p) => p.id === selectedOption) || PROPOSALS[0],
    [selectedOption]
  );

  // Keep URL ?opcion=1|2|3 synchronized
  useEffect(() => {
    writeOptionToUrl(selectedOption);
  }, [selectedOption]);

  useEffect(() => {
    const onPopState = () => setSelectedOption(readOptionFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Deterministic scroll spy for frameless center links
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    let rafId = null;

    const updateActiveFromScroll = () => {
      rafId = null;
      if (window.scrollY < 100) {
        setActiveSection('propuestas');
        return;
      }

      const threshold = 160;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveFromScroll);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    window.addEventListener('hashchange', onScrollOrResize);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('hashchange', onScrollOrResize);
    };
  }, []);

  const clearToastTimer = useCallback(() => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
  }, []);

  const scheduleToastDismiss = useCallback(() => {
    clearToastTimer();
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  }, [clearToastTimer]);

  const showToast = useCallback(
    (message, swatchHex = null) => {
      let announcement = message;
      if (announcement === lastAnnouncementRef.current) {
        announcement += '\u00A0';
      }
      lastAnnouncementRef.current = announcement;

      if (typeof document !== 'undefined' && typeof document.ariaNotify === 'function') {
        try {
          document.ariaNotify(message);
        } catch {
          // live region handles fallback
        }
      }

      setToast({ message, announcement, swatchHex, id: Date.now() });
      scheduleToastDismiss();
    },
    [scheduleToastDismiss]
  );

  const dismissToast = useCallback(() => {
    clearToastTimer();
    setToast(null);
  }, [clearToastTimer]);

  useEffect(() => {
    return () => {
      clearToastTimer();
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    };
  }, [clearToastTimer]);

  const copyToClipboard = useCallback(async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // fallback
    }
    try {
      return legacyCopy(text);
    } catch {
      return false;
    }
  }, []);

  const handleSelectOption = useCallback(
    (optionId) => {
      if (optionId === selectedOption) return;
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);

      setIsSwapping(true);
      setSelectedOption(optionId);

      swapTimerRef.current = window.setTimeout(() => {
        setIsSwapping(false);
      }, 170);

      const chosen = PROPOSALS.find((p) => p.id === optionId);
      if (chosen) {
        showToast(`${chosen.name} activa · ${chosen.fileName} (${chosen.queryParam})`);
      }
    },
    [selectedOption, showToast]
  );

  const handleCopyColor = useCallback(
    async (color) => {
      const ok = await copyToClipboard(color.hex);
      if (ok) {
        showToast(`Copiado ${color.hex} — ${color.name}`, color.hex);
      } else {
        showToast(`No se pudo copiar ${color.hex}`);
      }
    },
    [copyToClipboard, showToast]
  );

  const handleCopyShareLink = useCallback(
    async (optionId) => {
      const url = new URL(window.location.href);
      url.searchParams.set('opcion', String(optionId));
      const ok = await copyToClipboard(url.toString());
      if (ok) {
        showToast(`Enlace copiado con ?opcion=${optionId}`);
      } else {
        showToast('No se pudo copiar el enlace');
      }
    },
    [copyToClipboard, showToast]
  );

  return (
    <div className="min-h-screen bg-gallery-white text-ink-primary flex flex-col">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-pill focus:bg-seniat-blue focus:text-white focus:text-[13px] focus:font-medium"
      >
        Ir al contenido principal
      </a>

      <Navbar
        selectedOption={selectedOption}
        activeSection={activeSection}
        onSelectOption={handleSelectOption}
        onSelectSection={setActiveSection}
      />

      <main id="contenido-principal" className="flex-1">
        {/* Sección 00 — Comparativa Previa (#f5f5f7) */}
        <Section00Proposals
          selectedOption={selectedOption}
          activeProposal={activeProposal}
          onSelectOption={handleSelectOption}
          onCopyShareLink={handleCopyShareLink}
        />

        {/* Hero Stage (#ffffff) */}
        <HeroSection
          activeProposal={activeProposal}
          isSwapping={isSwapping}
          onCopyShareLink={handleCopyShareLink}
        />

        {/* Sección 01 — Logotipo 100% Digital (#f5f5f7) */}
        <Section01Logo
          activeProposal={activeProposal}
          isSwapping={isSwapping}
        />

        {/* Sección 02 — Color Orientado a Pantallas (#ffffff) */}
        <Section02Color onCopyColor={handleCopyColor} />

        {/* Sección 03 — Tipografía Georama (#f5f5f7) */}
        <Section03Typography />

        {/* Sección 04 — Fotografía y Recursos Digitales (#ffffff) */}
        <Section04Resources
          activeProposal={activeProposal}
          isSwapping={isSwapping}
        />

        {/* Sección 05 — Aplicaciones Digitales Multiplataforma (#f5f5f7) */}
        <Section05Mockups
          activeProposal={activeProposal}
          isSwapping={isSwapping}
        />
      </main>

      {/* Minimal Editorial Footer (#ffffff alternating cleanly after #f5f5f7) */}
      <footer className="bg-gallery-white border-t border-gallery-hairline py-12">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-[16px] font-semibold tracking-sima lowercase text-seniat-blue">
              sima{' '}
              <span className="font-light text-ink-secondary">
                — sistema integrado de manejo aduanero
              </span>
            </p>
            <p className="mt-1 text-[13px] text-ink-secondary">
              SENIAT · Guía Digital de Identidad Visual · Propuesta activa:{' '}
              <span className="font-medium text-ink-primary tabular-nums-georama">
                {activeProposal.name} ({activeProposal.fileName})
              </span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-pill bg-seniat-yellow" />
              <span className="w-2.5 h-2.5 rounded-pill bg-seniat-blue" />
              <span className="w-2.5 h-2.5 rounded-pill bg-seniat-red" />
            </span>

            <a
              href="#propuestas"
              onClick={() => setActiveSection('propuestas')}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-4 py-1.5 rounded-pill bg-gallery-mist border border-gallery-hairline text-[12.5px] font-medium text-ink-primary hover:border-seniat-blue ui-press"
            >
              <IconArrowUp className="w-3.5 h-3.5 text-seniat-blue" />
              <span>Subir</span>
            </a>
          </div>
        </div>
      </footer>

      <ToastPill
        toast={toast}
        onDismiss={dismissToast}
        onPause={clearToastTimer}
        onResume={scheduleToastDismiss}
      />
    </div>
  );
}
