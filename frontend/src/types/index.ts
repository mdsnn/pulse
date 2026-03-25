export interface KpiMetric {
  value: number;
  change: number;
  trend: number[];
}

export interface Overview {
  revenue: KpiMetric;
  users: KpiMetric;
  orders: KpiMetric;
  conversion: KpiMetric;
}

export interface RevenueData {
  labels: string[];
  revenue: number[];
  expenses: number[];
}

export interface UsersData {
  labels: string[];
  new_users: number[];
  active_users: number[];
}

export interface Product {
  name: string;
  sales: number;
  revenue: number;
}

export interface TrafficChannel {
  name: string;
  value: number;
}

export type NavId = 'dashboard' | 'revenue' | 'users' | 'products' | 'reports';
