import React, { useEffect, useRef } from 'react';
import { IconCheck, IconClose } from './CustomsIcons.jsx';

/**
 * Discreet Pill Toast Notification (Apple Editorial / modern-web-guidance)
 * - Uses native popover="manual" top-layer promotion when available
 * - Accessible region + live announcement fallback (with VoiceOver dedup handled by caller)
 * - Interruptible CSS transitions (no keyframes), explicit close control, pauses on focus/hover
 */
export default function ToastPill({ toast, onDismiss, onPause, onResume }) {
  const popoverRef = useRef(null);
  const supportsPopover =
    typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');

  useEffect(() => {
    const el = popoverRef.current;
    if (!el || !supportsPopover) return;

    if (toast) {
      try {
        if (!el.matches(':popover-open')) {
          el.showPopover();
        }
      } catch {
        // ignore if already open
      }
    } else {
      try {
        if (el.matches(':popover-open')) {
          el.hidePopover();
        }
      } catch {
        // ignore
      }
    }
  }, [toast, supportsPopover]);

  return (
    <div role="region" aria-label="Notificaciones">
      {/* Persistent polite live region for screen readers without native ariaNotify */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {toast ? toast.announcement : ''}
      </div>

      <div
        ref={popoverRef}
        id="sima-toast-pill"
        popover={supportsPopover ? 'manual' : undefined}
        data-visible={toast ? 'true' : 'false'}
        onMouseEnter={onPause}
        onMouseLeave={onResume}
        onFocus={onPause}
        onBlur={onResume}
        className={`toast-pill z-50 ${!supportsPopover && !toast ? 'pointer-events-none' : ''}`}
      >
        {toast && (
          <div className="inline-flex items-center gap-2.5 pl-3.5 pr-2 py-2 rounded-pill bg-seniat-blue text-white border border-white/15 max-w-[calc(100vw-2rem)]">
            {toast.swatchHex ? (
              <span
                aria-hidden="true"
                className="w-4 h-4 rounded-pill border border-white/35 shrink-0"
                style={{ backgroundColor: toast.swatchHex }}
              />
            ) : (
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-4 h-4 rounded-pill bg-seniat-yellow text-seniat-blue shrink-0"
              >
                <IconCheck className="w-3 h-3" />
              </span>
            )}
            <span className="text-[13px] font-medium tracking-ui leading-snug truncate">
              {toast.message}
            </span>
            <button
              type="button"
              popoverTarget={supportsPopover ? 'sima-toast-pill' : undefined}
              popoverTargetAction={supportsPopover ? 'hide' : undefined}
              onClick={onDismiss}
              aria-label="Cerrar notificación"
              className="inline-flex items-center justify-center min-w-[30px] min-h-[30px] rounded-pill text-white/80 hover:text-white hover:bg-white/10 ui-press shrink-0"
            >
              <IconClose className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
