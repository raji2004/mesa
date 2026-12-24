export type MarketItem = { id: string; item_name: string; is_checked: boolean };

export type MarketList = { items: MarketItem[]; suggestions: MarketItem[] };

export type ChecklistItemProps = {
  label: string;
  checked: boolean;
  onToggle: () => void;
  onRemove: () => void;
};

export type SuggestionChipsProps = { suggestions: MarketItem[] };
