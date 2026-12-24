import { request } from '@/lib/api/client';
import type { MarketItem, MarketList } from '@/types/market-types';

export function getMarketList() {
  return request<MarketList>('/shopping-items');
}

export function addItem(name: string) {
  return request<MarketItem>('/shopping-items', { method: 'POST', body: { item_name: name } });
}

export function setItemChecked(id: string, checked: boolean) {
  return request<MarketItem>(`/shopping-items/${id}`, {
    method: 'PATCH',
    body: { is_checked: checked },
  });
}

export function removeItem(id: string) {
  return request<null>(`/shopping-items/${id}`, { method: 'DELETE' });
}

export function acceptSuggestion(id: string) {
  return request<MarketItem>(`/shopping-items/${id}/accept`, { method: 'POST' });
}

export function suggestFromPlan(week: string) {
  return request<MarketList>('/shopping-items/from-plan', { method: 'POST', query: { week } });
}
