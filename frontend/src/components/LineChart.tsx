import React from 'react';
import { UsersData } from '../types';

interface Props { data: UsersData | null; }

export default function LineChart({ data }: Props) {
  if (!data) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 160, color: 'var(--muted)', fontSize: 14 }}>
        Loading…
      </div>
    );
  }

  const W = 600, H = 160;
  const max = Math.max(...data.active_users);

  const pts = (arr: number[]) =>
    arr.map((v, i) => {
      const x = (i / (arr.length - 1)) * W;
      const y = H - (v / max) * (H - 16) - 8;
      return `${x},${y}`;
    });

  const line1 = `M ${pts(data.new_users).join(' L ')}`;
  const line2 = `M ${pts(data.active_users).join(' L ')}`;
  const fillPath = `${line2} L ${W},${H} L 0,${H} Z`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ width: '100%', height: '100%' }}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="lg-active" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#2d1fff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2d1fff" stopOpacity="0"   />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map(t => (
        <line key={t} x1="0" y1={H - t * (H - 24)} x2={W} y2={H - t * (H - 24)}
          stroke="var(--border)" strokeWidth="1" />
      ))}
      <path d={fillPath} fill="url(#lg-active)" />
      <path d={line2} fill="none" stroke="#2d1fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={line1} fill="none" stroke="#00c896" strokeWidth="2"   strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 3" />
    </svg>
  );
}
