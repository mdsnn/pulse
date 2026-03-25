import React from 'react';
import { NavId } from '../types';
import styles from './Sidebar.module.css';

interface Props {
  activeNav: NavId;
  onNavChange: (id: NavId) => void;
}

const NAV_ITEMS: { id: NavId; icon: string; label: string }[] = [
  { id: 'dashboard', icon: '▦',  label: 'Dashboard' },
  { id: 'revenue',   icon: '💳', label: 'Revenue'   },
  { id: 'users',     icon: '👤', label: 'Users'      },
  { id: 'products',  icon: '📦', label: 'Products'  },
  { id: 'reports',   icon: '📄', label: 'Reports'   },
];

export default function Sidebar({ activeNav, onNavChange }: Props) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoDot} />
        Pulse
      </div>

      <div className={styles.navLabel}>Menu</div>
      {NAV_ITEMS.map(({ id, icon, label }) => (
        <button
          key={id}
          className={`${styles.navItem} ${activeNav === id ? styles.active : ''}`}
          onClick={() => onNavChange(id)}
        >
          <span className={styles.navIcon}>{icon}</span>
          {label}
        </button>
      ))}

      <div className={styles.spacer} />

      <div className={styles.footer}>
        <strong>Pulse Analytics</strong>
        v1.0 · FastAPI + React
      </div>
    </aside>
  );
}
