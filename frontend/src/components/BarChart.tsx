import React from 'react';
import { RevenueData } from '../types';
import styles from './BarChart.module.css';

interface Props { data: RevenueData | null; }

export default function BarChart({ data }: Props) {
  if (!data) return <div className={styles.loading}>Loading…</div>;
  const maxVal = Math.max(...data.revenue, ...data.expenses);

  return (
    <div>
      <div className={styles.chart}>
        {data.labels.map((label, i) => (
          <div key={label} className={styles.group}>
            <div
              className={styles.barRevenue}
              style={{ height: `${(data.revenue[i] / maxVal) * 100}%` }}
              title={`Revenue: $${data.revenue[i].toLocaleString()}`}
            />
            <div
              className={styles.barExpense}
              style={{ height: `${(data.expenses[i] / maxVal) * 100}%` }}
              title={`Expenses: $${data.expenses[i].toLocaleString()}`}
            />
          </div>
        ))}
      </div>
      <div className={styles.xLabels}>
        {data.labels.map(l => <div key={l} className={styles.xLabel}>{l}</div>)}
      </div>
    </div>
  );
}
