'use client';

import dynamic from 'next/dynamic';
import { Component, useEffect, useRef, useState, type ReactNode } from 'react';

function Fallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <svg width="120" height="120" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="11" stroke="#2DD4BF" strokeWidth="1.6" />
        <ellipse cx="18" cy="18" rx="5" ry="11" stroke="#2DD4BF" strokeWidth="1.2" />
        <ellipse cx="18" cy="18" rx="15" ry="5" stroke="#F5A524" strokeWidth="1.6" />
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
      className={`relative bg-[radial-gradient(ellipse_at_50%_45%,#10285a_0%,#0B1030_72%)] ${className}`}
      role="img"
      aria-label="3D glowing globe network encircled by gold and teal fabric ribbons and rolls of fabric"
    >
      <Boundary>
        <HeroScene active={active} />
      </Boundary>
    </div>
  );
}
