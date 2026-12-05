'use client';

import { useRef } from 'react';
import Icon from './Icon';
import { useApp } from './AppProvider';

type Props = { icon: string; iconColor: string; title: string; desc: string; deal: string; className?: string };

/** Tilting card; clicking it pre-selects a product chip in the hero form. */
export default function RoleCard({ icon, iconColor, title, desc, deal, className = '' }: Props) {
  const { selectDeal } = useApp();
  const ref = useRef<HTMLAnchorElement>(null);

  function move(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${(x * 6).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(2)}deg)`;
  }
  function leave() {
    if (ref.current) ref.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
  }

  return (
    <a
      ref={ref}
      href="#hero-form"
      onClick={() => selectDeal(deal)}
      onMouseMove={move}
      onMouseLeave={leave}
      className={`tilt-card rounded-lg bg-midnight-indigo border border-outline p-5 flex flex-col gap-2 hover:border-saffron-gold transition-colors ${className}`}
    >
      <Icon name={icon} className={`${iconColor} text-2xl`} />
      <h3 className="font-headline text-title-md text-soft-white">{title}</h3>
      <p className="font-body text-body-sm text-slate-mist">{desc}</p>
    </a>
  );
}
