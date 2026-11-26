import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS, PROPOSALS } from './data/brandData.js';
import HeroSection from './components/sections/HeroSection.jsx';
import Chapter01LogoPartA from './components/chapters/Chapter01LogoPartA.jsx';
import Chapter01LogoPartB from './components/chapters/Chapter01LogoPartB.jsx';
import Chapter02Color from './components/chapters/Chapter02Color.jsx';
import Chapter03Typography from './components/chapters/Chapter03Typography.jsx';
import Chapter04Photography from './components/chapters/Chapter04Photography.jsx';
import Chapter05Applications from './components/chapters/Chapter05Applications.jsx';
import { IconCheck, IconChevron, IconLink } from './components/CustomsIcons.jsx';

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

export default function App() {
  const [selectedOption, setSelectedOption] = useState(() => readOptionFromUrl());
  const [activeAnchor, setActiveAnchor] = useState('s01-1');
  const [openChapters, setOpenChapters] = useState({
    'cap-01': true,
    'cap-02': true,
    'cap-03': false,
    'cap-04': false,
    'cap-05': false,
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const activeProposal = useMemo(
    () => PROPOSALS.find((p) => p.id === selectedOption) || PROPOSALS[0],
    [selectedOption]
  );

  // Sync URL ?opcion=1|2|3
  useEffect(() => {
    writeOptionToUrl(selectedOption);
  }, [selectedOption]);

  useEffect(() => {
    const handlePopState = () => setSelectedOption(readOptionFromUrl());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll spy across all chapter sub-anchors
  useEffect(() => {
    const allIds = CHAPTERS.flatMap((c) => c.items.map((i) => i.id));
    const elements = allIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          const id = visible[0].target.id;
          setActiveAnchor(id);
          const parent = CHAPTERS.find((c) => c.items.some((i) => i.id === id));
          if (parent) {
            setOpenChapters((prev) => (prev[parent.id] ? prev : { ...prev, [parent.id]: true }));
          }
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: [0.05, 0.25] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((message, swatchHex = null) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ message, swatchHex, key: Date.now() });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const copyText = useCallback(async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // fallback
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      return true;
    } catch {
      return false;
    }
  }, []);

  const handleSelectOption = useCallback(
    (optionId) => {
      setSelectedOption(optionId);
      const chosen = PROPOSALS.find((p) => p.id === optionId);
      if (chosen) {
        showToast(`${chosen.name} activa (${chosen.fileName}) · ?opcion=${optionId}`);
      }
    },
    [showToast]
  );

  const handleCopyColor = useCallback(
    async (color) => {
      await copyText(color.hex);
      showToast(`Copiado ${color.hex} — ${color.name}`, color.hex);
    },
    [copyText, showToast]
  );

  const handleCopyShareLink = useCallback(
    async (optionId) => {
      const url = new URL(window.location.href);
      url.searchParams.set('opcion', String(optionId));
      await copyText(url.toString());
      showToast(`Enlace copiado con ?opcion=${optionId}`);
    },
    [copyText, showToast]
  );

  const toggleChapter = (chapterId) => {
    setOpenChapters((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  return (
    <div className="min-h-screen bg-white text-seniat-black flex flex-col">
      {/* Persistent Top Bar (Dropbox Brand + Canva Brand Clean Header) */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-seniat-grid">
        <div className="h-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Brand Title + Mobile Index Trigger */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden px-2.5 py-1.5 text-[12px] font-medium border border-seniat-grid rounded-sm text-seniat-blue hover:bg-seniat-surface"
              aria-expanded={mobileMenuOpen}
            >
              Índice
            </button>

            <a href="#portada" className="flex items-center gap-2.5 shrink-0 focus:outline-none">
              <div className="w-7 h-7 bg-seniat-blue text-white flex items-center justify-center text-[11px] font-bold">
                S
              </div>
              <div className="leading-tight">
                <span className="block text-[15px] font-semibold tracking-sima lowercase text-seniat-blue">
                  sima{' '}
                  <span className="font-light text-seniat-muted text-[12px]">
                    · BrandBook
                  </span>
                </span>
                <span className="hidden sm:block text-[10px] uppercase tracking-[0.14em] text-seniat-muted">
                  SENIAT · Manual Septiembre 2026
                </span>
              </div>
            </a>
          </div>

          {/* Persistent Proposal Switcher: Propuesta 01 | Propuesta 02 | Propuesta 03 */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Selector global de propuesta SIMA"
              className="inline-flex items-center p-0.5 bg-seniat-surface border border-seniat-grid rounded-sm"
            >
              {PROPOSALS.map((proposal) => {
                const isActive = selectedOption === proposal.id;
                return (
                  <button
                    key={proposal.id}
                    type="button"
                    onClick={() => handleSelectOption(proposal.id)}
                    aria-pressed={isActive}
                    className={`px-2.5 sm:px-3.5 py-1.5 text-[11.5px] sm:text-[12px] rounded-sm transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-seniat-blue text-white font-semibold shadow-sm'
                        : 'text-seniat-muted hover:text-seniat-black font-medium'
                    }`}
                  >
                    <span className="hidden sm:inline">{proposal.shortLabel}</span>
                    <span className="sm:hidden">P{proposal.code}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleCopyShareLink(selectedOption)}
              title={`Copiar enlace directo (?opcion=${selectedOption})`}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-[12px] font-medium text-seniat-blue border border-seniat-grid hover:border-seniat-blue bg-white rounded-sm transition-colors"
            >
              <IconLink className="w-3.5 h-3.5" />
              <span>?opcion={selectedOption}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Collapsible Mobile / Tablet 5-Chapter Index Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden sticky top-16 z-30 bg-white border-b border-seniat-grid shadow-lg max-h-[70vh] overflow-y-auto px-5 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CHAPTERS.map((chapter) => (
              <div key={chapter.id} className="border border-seniat-grid p-3.5 bg-seniat-surface/40">
                <a
                  href={`#${chapter.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[12.5px] font-semibold text-seniat-blue flex items-center gap-2 mb-2"
                >
                  <span className="font-mono text-[11px]">{chapter.number}</span>
                  <span>{chapter.title}</span>
                </a>
                <div className="flex flex-wrap gap-1.5">
                  {chapter.items.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-[11px] px-2 py-1 border rounded-sm ${
                        activeAnchor === item.id
                          ? 'bg-seniat-blue text-white border-seniat-blue'
                          : 'bg-white text-seniat-muted border-seniat-grid'
                      }`}
                    >
                      {item.code} {item.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Two-Column BrandBook Layout */}
      <div className="flex-1 max-w-[1520px] w-full mx-auto flex">
        {/* Fixed Left Editorial Sidebar (5 Chapters + Smooth Sub-Anchors) */}
        <aside className="hidden xl:flex flex-col justify-between w-72 shrink-0 border-r border-seniat-grid sticky top-16 h-[calc(100vh-4rem)] bg-white overflow-y-auto">
          <div className="p-5">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-seniat-muted mb-4 px-2">
              Capítulos del BrandBook
            </p>

            <nav aria-label="Navegación de capítulos" className="space-y-1.5">
              {CHAPTERS.map((chapter) => {
                const isOpen = !!openChapters[chapter.id];
                const hasActiveChild = chapter.items.some((i) => i.id === activeAnchor);

                return (
                  <div key={chapter.id} className="border border-transparent">
                    <button
                      type="button"
                      onClick={() => toggleChapter(chapter.id)}
                      className={`w-full flex items-center justify-between px-2.5 py-2 text-left rounded-sm transition-colors ${
                        hasActiveChild
                          ? 'bg-seniat-surface text-seniat-blue font-semibold'
                          : 'text-seniat-black hover:bg-seniat-surface/60 font-medium'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-[13px] min-w-0">
                        <span className="font-mono text-[11px] text-seniat-blue/75 shrink-0">
                          {chapter.number}
                        </span>
                        <span className="truncate">{chapter.title}</span>
                      </span>
                      <IconChevron
                        className={`w-3.5 h-3.5 text-seniat-muted shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <ul className="mt-1 ml-3 pl-3 border-l border-seniat-grid space-y-0.5">
                        {chapter.items.map((item) => {
                          const isCurrent = activeAnchor === item.id;
                          return (
                            <li key={item.id}>
                              <a
                                href={`#${item.id}`}
                                className={`flex items-center gap-2 px-2 py-1.5 text-[12px] rounded-sm transition-colors ${
                                  isCurrent
                                    ? 'text-seniat-blue font-semibold bg-seniat-surface'
                                    : 'text-seniat-muted hover:text-seniat-black hover:bg-seniat-surface/40'
                                }`}
                              >
                                <span className="font-mono text-[10.5px] opacity-70 w-8 shrink-0">
                                  {item.code}
                                </span>
                                <span className="truncate">{item.label}</span>
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer Status */}
          <div className="p-5 border-t border-seniat-grid bg-seniat-surface/50">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-seniat-muted">
              Activo Global
            </p>
            <p className="mt-1 text-[13.5px] font-semibold text-seniat-blue">
              {activeProposal.name} · {activeProposal.fileName}
            </p>
            <button
              type="button"
              onClick={() => handleCopyShareLink(selectedOption)}
              className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-[11.5px] font-medium bg-white border border-seniat-grid text-seniat-blue hover:border-seniat-blue transition-colors rounded-sm"
            >
              <IconLink className="w-3.5 h-3.5" />
              Copiar enlace ({activeProposal.queryParam})
            </button>
          </div>
        </aside>

        {/* Main Content Canvas */}
        <main className="flex-1 min-w-0">
          <HeroSection
            activeProposal={activeProposal}
            onCopyShareLink={handleCopyShareLink}
          />

          <Chapter01LogoPartA
            activeProposal={activeProposal}
            selectedOption={selectedOption}
            onSelectOption={handleSelectOption}
            onCopyShareLink={handleCopyShareLink}
          />

          <Chapter01LogoPartB activeProposal={activeProposal} />

          <Chapter02Color
            activeProposal={activeProposal}
            onCopyColor={handleCopyColor}
          />

          <Chapter03Typography />

          <Chapter04Photography activeProposal={activeProposal} />

          <Chapter05Applications activeProposal={activeProposal} />

          {/* Official BrandBook Footer */}
          <footer className="border-t border-seniat-grid bg-seniat-surface/70">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-[14px] font-semibold tracking-sima lowercase text-seniat-blue">
                  sima{' '}
                  <span className="font-light text-seniat-muted">
                    — sistema integrado de manejo aduanero
                  </span>
                </p>
                <p className="mt-1 text-[12px] text-seniat-muted">
                  Submarca oficial del SENIAT · BrandBook Digital · Manual Septiembre 2026
                </p>
              </div>
              <div className="flex items-center gap-3 text-[12px] text-seniat-muted">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-seniat-yellow" />
                  <span className="w-2.5 h-2.5 bg-seniat-blue" />
                  <span className="w-2.5 h-2.5 bg-seniat-red" />
                </span>
                <span>Propuesta activa: {activeProposal.fileName}</span>
              </div>
            </div>
          </footer>
        </main>
      </div>

      {/* Editorial Toast Notification */}
      {toast && (
        <div
          key={toast.key}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-toast-in"
        >
          <div className="flex items-center gap-3 px-4 py-2.5 bg-seniat-blue text-white shadow-xl border border-white/15 rounded-sm text-[13px] font-medium whitespace-nowrap">
            {toast.swatchHex ? (
              <span
                className="w-4 h-4 rounded-sm border border-white/30 shrink-0"
                style={{ backgroundColor: toast.swatchHex }}
              />
            ) : (
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-seniat-yellow text-seniat-blue shrink-0">
                <IconCheck className="w-3 h-3" />
              </span>
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}
