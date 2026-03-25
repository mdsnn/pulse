import { useState, useCallback } from 'react';
import * as api from '../api/analytics';
import { Overview, RevenueData, UsersData, Product, TrafficChannel } from '../types';

const DEMO: {
  overview: Overview;
  revenue: RevenueData;
  users: UsersData;
  products: Product[];
  traffic: TrafficChannel[];
} = {
  overview: {
    revenue:    { value: 124850, change: 12.4,  trend: [9200,9800,10100,9500,10800,11200,10500,11800,12100,11500,12800,13200] },
    users:      { value: 8342,   change: 8.1,   trend: [640,680,720,700,760,800,780,820,860,840,880,920] },
    orders:     { value: 2193,   change: -3.2,  trend: [190,175,185,180,195,188,172,182,178,190,185,176] },
    conversion: { value: 3.8,    change: 0.6,   trend: [3.5,3.6,3.7,3.5,3.8,3.9,3.7,3.8,4.0,3.9,3.8,3.9] },
  },
  revenue: {
    labels:   ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    revenue:  [9200,9800,10100,9500,10800,11200,10500,11800,12100,11500,12800,13200],
    expenses: [5800,6100,6300,5900,6700,6900,6500,7200,7400,7000,7800,8100],
  },
  users: {
    labels: Array.from({ length: 30 }, (_, i) => {
      const d = new Date(); d.setDate(d.getDate() - 29 + i);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }),
    new_users:    [65,80,75,90,85,120,110,95,105,88,115,130,98,112,108,125,140,118,135,128,145,138,152,148,160,155,142,158,165,170],
    active_users: [350,380,365,400,390,450,440,420,435,410,460,480,425,455,445,470,510,480,500,490,525,515,540,535,555,548,530,562,570,585],
  },
  products: [
    { name: "Pro Plan",     sales: 1200, revenue: 48000 },
    { name: "Starter Pack", sales: 980,  revenue: 19600 },
    { name: "API Access",   sales: 750,  revenue: 37500 },
    { name: "Enterprise",   sales: 320,  revenue: 64000 },
    { name: "Add-ons",      sales: 560,  revenue: 11200 },
  ],
  traffic: [
    { name: "Organic Search", value: 38 },
    { name: "Direct",         value: 24 },
    { name: "Social Media",   value: 18 },
    { name: "Referral",       value: 12 },
    { name: "Email",          value: 8  },
  ],
};

export function useDashboard() {
  const [overview,  setOverview]  = useState<Overview | null>(null);
  const [revenue,   setRevenue]   = useState<RevenueData | null>(null);
  const [users,     setUsers]     = useState<UsersData | null>(null);
  const [products,  setProducts]  = useState<Product[] | null>(null);
  const [traffic,   setTraffic]   = useState<TrafficChannel[] | null>(null);
  const [loading,   setLoading]   = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [ov, rv, us, pr, tr] = await Promise.all([
        api.getOverview(),
        api.getRevenue(),
        api.getUsers(),
        api.getTopProducts(),
        api.getTraffic(),
      ]);
      setOverview(ov); setRevenue(rv); setUsers(us); setProducts(pr); setTraffic(tr);
    } catch {
      // Fall back to demo data when API is not running
      setOverview(DEMO.overview);
      setRevenue(DEMO.revenue);
      setUsers(DEMO.users);
      setProducts(DEMO.products);
      setTraffic(DEMO.traffic);
    } finally {
      setLoading(false);
    }
  }, []);

  return { overview, revenue, users, products, traffic, loading, load };
}
