import React from 'react';
import { KpiMetric } from '../types';
import Sparkline from './Sparkline';
import styles from './KpiCard.module.css';

interface KpiMeta {
  label: string;
  icon: string;
  color: string;
  bg: string;
  fmt: (v: number) => string;
}

interface Props {
  metricKey: string;
  meta: KpiMeta;
  data: KpiMetric;
}

export default function KpiCard({ meta, data }: Props) {
  return (
    <div className={styles.card} style={{ '--card-color': meta.color, '--card-bg': meta.bg } as React.CSSProperties}>
      <div className={styles.icon}>{meta.icon}</div>
      <div className={styles.label}>{meta.label}</div>
      <div className={styles.value}>{meta.fmt(data.value)}</div>
      <div className={`${styles.change} ${data.change >= 0 ? styles.up : styles.down}`}>
        {data.change >= 0 ? '↑' : '↓'} {Math.abs(data.change)}%
      </div>
      <Sparkline data={data.trend} color={meta.color} />
    </div>
  );
}
