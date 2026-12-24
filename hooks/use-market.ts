import {
  acceptSuggestion,
  addItem,
  getMarketList,
  removeItem,
  setItemChecked,
  suggestFromPlan,
} from '@/api/market/market-api';
import { useApiMutation, useApiQuery } from '@/hooks/use-api';
import type { MarketItem } from '@/types/market-types';

const invalidates = ['market'];

export const useMarketList = () => useApiQuery(invalidates, getMarketList);

export const useAddItem = (onDone?: () => void) => useApiMutation(addItem, { invalidates, onDone });

export const useCheckItem = () =>
  useApiMutation((item: MarketItem) => setItemChecked(item.id, !item.is_checked), { invalidates });

export const useRemoveItem = () => useApiMutation(removeItem, { invalidates });

export const useAcceptSuggestion = () => useApiMutation(acceptSuggestion, { invalidates });

export const useGenerateList = (onDone: () => void) =>
  useApiMutation(suggestFromPlan, { invalidates, onDone });
