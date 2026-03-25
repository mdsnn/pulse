import { client } from './client';
import { Overview, RevenueData, UsersData, Product, TrafficChannel } from '../types';

export const getOverview   = () => client.get<Overview>('/analytics/overview').then(r => r.data);
export const getRevenue    = () => client.get<RevenueData>('/analytics/revenue').then(r => r.data);
export const getUsers      = () => client.get<UsersData>('/analytics/users').then(r => r.data);
export const getTopProducts = () => client.get<Product[]>('/analytics/top-products').then(r => r.data);
export const getTraffic    = () =>
  client.get<{ channels: TrafficChannel[] }>('/analytics/traffic').then(r => r.data.channels);
