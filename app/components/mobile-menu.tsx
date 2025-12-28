"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!ref.current) return;
      if (!(e.target instanceof Node)) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  return (
    <div ref={ref} style={{position:'relative'}}>
      <button className="th-hamburger" aria-label="Open menu" onClick={()=>setOpen(v=>!v)}>
        <span></span>
        <span></span>
        <span></span>
      </button>
      {open && (
        <div className="mobile-menu-dropdown" role="menu">
          <Link href="/" className="mobile-menu-link" onClick={()=>setOpen(false)}>Home</Link>
          <Link href="/trending-hashtags" className="mobile-menu-link" onClick={()=>setOpen(false)}>Trending Hashtags</Link>
        </div>
      )}
    </div>
  );
}
