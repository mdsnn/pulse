import React from 'react';
import { Product } from '../types';
import styles from './ProductsTable.module.css';

const COLORS = ['#2d1fff', '#ff3d6e', '#00c896', '#ff9f1c', '#a78bfa'];

interface Props { data: Product[] | null; }

export default function ProductsTable({ data }: Props) {
  if (!data) return <div className={styles.loading}>Loading…</div>;
  const maxSales = Math.max(...data.map(d => d.sales));

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Product</th>
          <th>Sales</th>
          <th style={{ textAlign: 'right' }}>Revenue</th>
        </tr>
      </thead>
      <tbody>
        {data.map((p, i) => (
          <tr key={p.name}>
            <td>
              <div className={styles.nameCell}>
                <div className={styles.dot} style={{ background: COLORS[i] }} />
                {p.name}
              </div>
            </td>
            <td>
              <div className={styles.barWrap}>
                <div className={styles.barBg}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${(p.sales / maxSales) * 100}%`, background: COLORS[i] }}
                  />
                </div>
                <span className={styles.salesNum}>{p.sales}</span>
              </div>
            </td>
            <td style={{ textAlign: 'right' }}>
              <span className={styles.chip}>${(p.revenue / 1000).toFixed(1)}k</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
