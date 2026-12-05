'use client';

import dynamic from 'next/dynamic';
import { Component, useEffect, useRef, useState, type ReactNode } from 'react';

function Fallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <svg width="120" height="120" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="14" cy="18" r="9" stroke="#4452C4" strokeWidth="2.4" />
        <circle cx="22" cy="18" r="9" stroke="#F5A524" strokeWidth="2.4" />
      </svg>
    </div>
  );
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false, loading: () => <Fallback /> });

/** Loads the WebGL scene on the client only and pauses it when it scrolls off screen. */
export default function HeroVisual({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative bg-[radial-gradient(ellipse_at_60%_40%,#2A1A5E_0%,#0B1030_70%)] ${className}`}
      role="img"
      aria-label="3D woven gold and indigo fabric with two interlocking rings"
    >
      <Boundary>
        <HeroScene active={active} />
      </Boundary>
    </div>
  );
}
