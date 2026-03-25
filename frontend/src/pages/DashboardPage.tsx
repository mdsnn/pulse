import React, { useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import KpiCard from '../components/KpiCard';
import BarChart from '../components/BarChart';
import DonutChart from '../components/DonutChart';
import LineChart from '../components/LineChart';
import ProductsTable from '../components/ProductsTable';
import { useDashboard } from '../hooks/useDashboard';
import { useClock } from '../hooks/useClock';
import { NavId } from '../types';
import styles from './DashboardPage.module.css';
import { useState } from 'react';

const KPI_META = {
  revenue:    { label: 'Revenue',     icon: '💰', color: '#2d1fff', bg: 'rgba(45,31,255,0.08)',  fmt: (v: number) => '$' + v.toLocaleString() },
  users:      { label: 'Total Users', icon: '👥', color: '#00c896', bg: 'rgba(0,200,150,0.08)',  fmt: (v: number) => v.toLocaleString() },
  orders:     { label: 'Orders',      icon: '📦', color: '#ff9f1c', bg: 'rgba(255,159,28,0.08)', fmt: (v: number) => v.toLocaleString() },
  conversion: { label: 'Conversion',  icon: '📈', color: '#ff3d6e', bg: 'rgba(255,61,110,0.08)', fmt: (v: number) => v + '%' },
} as const;

export default function DashboardPage() {
  const { overview, revenue, users, products, traffic, load } = useDashboard();
  const [activeNav, setActiveNav] = useState<NavId>('dashboard');
  const time = useClock();

  useEffect(() => { load(); }, [load]);

  return (
    <div className={styles.layout}>
      <Sidebar activeNav={activeNav} onNavChange={setActiveNav} />

      <main className={styles.main}>
        {/* Topbar */}
        <div className={styles.topbar}>
          <div>
            <div className={styles.pageTitle}>Dashboard Overview</div>
            <div className={styles.pageSub}>All metrics · Last 12 months</div>
          </div>
          <div className={styles.topbarRight}>
            <div className={styles.timeBadge}>
              {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
            <button className={styles.refreshBtn} onClick={load}>↻ Refresh</button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className={styles.kpiGrid}>
          {overview
            ? (Object.keys(KPI_META) as Array<keyof typeof KPI_META>).map((key) => (
                <KpiCard
                  key={key}
                  metricKey={key}
                  meta={KPI_META[key]}
                  data={overview[key]}
                />
              ))
            : [1, 2, 3, 4].map(i => <div key={i} className={styles.kpiSkeleton} />)
          }
        </div>

        {/* Revenue + Traffic */}
        <div className={styles.chartsGrid}>
          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <div>
                <div className={styles.chartTitle}>Revenue vs Expenses</div>
                <div className={styles.chartSub}>Monthly comparison · 2025</div>
              </div>
              <div className={styles.legend}>
                <div className={styles.legendItem}>
                  <div className={styles.legendDot} style={{ background: '#2d1fff' }} /> Revenue
                </div>
                <div className={styles.legendItem}>
                  <div className={styles.legendDot} style={{ background: 'rgba(45,31,255,0.25)' }} /> Expenses
                </div>
              </div>
            </div>
            <BarChart data={revenue} />
          </div>

          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <div>
                <div className={styles.chartTitle}>Traffic Sources</div>
                <div className={styles.chartSub}>Channel breakdown</div>
              </div>
            </div>
            <DonutChart data={traffic} />
          </div>
        </div>

        {/* Users + Products */}
        <div className={styles.bottomGrid}>
          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <div>
                <div className={styles.chartTitle}>User Activity</div>
                <div className={styles.chartSub}>Last 30 days · new vs active</div>
              </div>
              <div className={styles.legend}>
                <div className={styles.legendItem}>
                  <div className={styles.legendDot} style={{ background: '#2d1fff' }} /> Active
                </div>
                <div className={styles.legendItem}>
                  <div className={styles.legendDot} style={{ background: '#00c896' }} /> New
                </div>
              </div>
            </div>
            <div className={styles.lineWrap}>
              <LineChart data={users} />
            </div>
          </div>

          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <div>
                <div className={styles.chartTitle}>Top Products</div>
                <div className={styles.chartSub}>By sales volume</div>
              </div>
            </div>
            <ProductsTable data={products} />
          </div>
        </div>
      </main>
    </div>
  );
}
