import React from 'react';
import { TrafficChannel } from '../types';
import styles from './DonutChart.module.css';

const COLORS = ['#2d1fff', '#ff3d6e', '#00c896', '#ff9f1c', '#a78bfa'];

interface Props { data: TrafficChannel[] | null; }

export default function DonutChart({ data }: Props) {
  if (!data) return <div className={styles.loading}>Loading…</div>;

  const total = data.reduce((s, d) => s + d.value, 0);
  const r = 60, cx = 80, cy = 80;
  let cum = 0;

  const segments = data.map((d, i) => {
    const pct = d.value / total;
    const a1 = (cum - 0.25) * Math.PI * 2;
    cum += pct;
    const a2 = (cum - 0.25) * Math.PI * 2;
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    return {
      ...d,
      color: COLORS[i],
      path: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${pct > 0.5 ? 1 : 0} 1 ${x2} ${y2} Z`,
    };
  });

  return (
    <div className={styles.wrap}>
      <svg className={styles.svg} viewBox="0 0 160 160">
        {segments.map((s, i) => (
          <path key={i} d={s.path} fill={s.color} opacity="0.9" />
        ))}
        <circle cx={cx} cy={cy} r={38} fill="var(--surface)" />
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize="20" fontWeight="800"
          fontFamily="Cabinet Grotesk" fill="var(--text)">{total}%</text>
        <text x={cx} y={cy + 14} textAnchor="middle" fontSize="10"
          fill="var(--muted)" fontFamily="Cabinet Grotesk">total</text>
      </svg>
      <div className={styles.legend}>
        {segments.map(s => (
          <div className={styles.row} key={s.name}>
            <div className={styles.name}>
              <div className={styles.swatch} style={{ background: s.color }} />
              {s.name}
            </div>
            <div className={styles.pct}>{s.value}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}
