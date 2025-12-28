"use client";

import { useEffect } from "react";

/**
 * Small guard component to ensure the top header remains visible while scrolling,
 * especially on mobile where some browsers or scripts may hide the header on
 * downward scroll. This component does not change layout or styles — it simply
 * ensures the header element has no transform/translate or inline style that
 * would hide it, and re-applies position/fixed if something altered it.
 */
export default function KeepHeaderVisible() {
  useEffect(() => {
    const header = document.querySelector('.th-header') as HTMLElement | null;
    if (!header) return;

    // Ensure header has fixed positioning and high z-index at all times
    header.style.position = 'fixed';
    header.style.left = header.style.left || '0';
    header.style.right = header.style.right || '0';
    // Use visualViewport offsetTop when available (some Android browsers)
    const setHeaderTopFromViewport = () => {
      // visualViewport may exist and have an offsetTop that accounts for
      // the browser chrome / status bar on some devices. Fallback to
      // env(safe-area-inset-top) via CSS if not available.
      const v = typeof window.visualViewport !== 'undefined' ? window.visualViewport as VisualViewport : undefined;
      if (v && typeof v.offsetTop === 'number') {
        header.style.top = Math.max(0, Math.round(v.offsetTop)) + 'px';
        return;
      }
      if (!header.style.top) header.style.top = '0';
    };
    setHeaderTopFromViewport();

    // On scroll, make sure no inline transform/translate is hiding the header.
  let scrollTimer: number | null = null;
    function onScroll() {
      if (!header) return;
      if (header.style.transform && header.style.transform !== 'none') header.style.transform = 'none';
      // maintain top from viewport if available
      try {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        const v = window.visualViewport;
        if (v && typeof v.offsetTop === 'number') {
          header.style.top = Math.max(0, Math.round(v.offsetTop)) + 'px';
        } else {
          if (!header.style.top) header.style.top = '0';
        }
      } catch {
        if (!header.style.top) header.style.top = '0';
      }
      if (!header.style.zIndex || Number(header.style.zIndex) < 1000) header.style.zIndex = String(2147483646);
      // debounce clear any transient transforms applied by other scripts
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        if (!header) return;
        if (header.style.transform && header.style.transform !== 'none') header.style.transform = 'none';
      }, 120);
    }

    // Many hide-on-scroll implementations toggle classes or inline styles on
    // the header itself or on the document/body. Use MutationObservers to
    // detect these changes and revert them immediately.
    const headerObserver = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'attributes' && (r.attributeName === 'class' || r.attributeName === 'style')) {
          if (!header) continue;
          if (header.style.transform && header.style.transform !== 'none') header.style.transform = 'none';
          if (header.style.top && header.style.top !== '0px' && header.style.top !== '0') header.style.top = '0';
          if (!header.style.zIndex || Number(header.style.zIndex) < 1000) header.style.zIndex = String(2147483646);
        }
      }
    });
    headerObserver.observe(header, { attributes: true, attributeFilter: ['class', 'style'] });

    // Observe documentElement and body for inline transform/style changes which
    // create stacking contexts and can convert fixed -> positioned-in-ancestor.
    const docTargets: Array<HTMLElement> = [];
    if (document.documentElement) docTargets.push(document.documentElement as unknown as HTMLElement);
    if (document.body) docTargets.push(document.body as unknown as HTMLElement);

    const rootObserver = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'attributes' && r.attributeName === 'style') {
          const target = r.target as HTMLElement;
          if (!target) continue;
          const st = target.style as CSSStyleDeclaration;
          if (st.transform && st.transform !== 'none') {
            // revert transform to avoid creating a new containing block for fixed
            st.transform = 'none';
          }
          if (st.webkitTransform && st.webkitTransform !== 'none') {
            st.webkitTransform = 'none';
          }
        }
      }
      // also ensure header remains fixed after root changes
      onScroll();
    });
    for (const t of docTargets) {
      try { rootObserver.observe(t, { attributes: true, attributeFilter: ['style'] }); } catch {}
    }

    // On touchmove we also proactively ensure header is visible. This helps on
    // mobile where touch-driven hide-on-scroll scripts apply transforms quickly.
    function onTouchMove() { onScroll(); }
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    // listen to visualViewport resize/scroll for devices that report offsetTop
    const vv = typeof window.visualViewport !== 'undefined' ? window.visualViewport as VisualViewport : undefined;
    if (vv) {
      try {
        vv.addEventListener('resize', setHeaderTopFromViewport);
        vv.addEventListener('scroll', setHeaderTopFromViewport);
      } catch {}
    }

    // initial safety run
    onScroll();

    return () => {
      try { headerObserver.disconnect(); } catch {}
      try { rootObserver.disconnect(); } catch {}
      window.removeEventListener('touchmove', onTouchMove);
      try {
        if (vv) {
          vv.removeEventListener('resize', setHeaderTopFromViewport);
          vv.removeEventListener('scroll', setHeaderTopFromViewport);
        }
      } catch {}
    };
  }, []);

  return null;
}
