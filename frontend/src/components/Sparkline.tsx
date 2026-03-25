import React from 'react';

interface Props {
  data: number[];
  color: string;
}

export default function Sparkline({ data, color }: Props) {
  if (!data?.length) return null;

  const W = 120, H = 40, PAD = 2;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const pts = data.map((v, i) => {
    const x = PAD + (i / (data.length - 1)) * (W - PAD * 2);
    const y = PAD + ((max - v) / range) * (H - PAD * 2);
    return `${x},${y}`;
  });

  const linePath = `M ${pts.join(' L ')}`;
  const last = pts[pts.length - 1].split(',');
  const first = pts[0].split(',');
  const fillPath = `M ${pts[0]} L ${pts.join(' L ')} L ${last[0]},${H} L ${first[0]},${H} Z`;
  const gradId = `sg-${color.replace('#', '')}`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      style={{ height: 40, marginTop: 12, width: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0"   />
        </linearGradient>
      </defs>
      <path d={fillPath} fill={`url(#${gradId})`} />
      <path d={linePath} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
