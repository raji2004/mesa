import type { BottomNavProps, NavVariant, TabGroup, TabName } from '@/types/layout-types';
import { Symbol, type SymbolName } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { SHADOWS } from '@/lib/shadows';
import { cn } from '@/lib/utils';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ORDER: TabName[] = ['explore', 'plan', 'create', 'chat', 'profile'];
// Both sides of Create get equal width, which keeps it in the middle of the screen.
// Messaging is deferred to V2, so its tab is left out; it belongs beside Profile.
const GROUPS: TabGroup[] = [
  { tabs: ['explore', 'plan'], className: 'flex-1' },
  { tabs: ['create'] },
  { tabs: ['profile'], className: 'flex-1' },
];
const LABELS: Record<TabName, string> = {
  explore: 'Explore',
  plan: 'Plan',
  create: 'Create',
  chat: 'Chat',
  profile: 'Profile',
};
const ICONS: Record<NavVariant, SymbolName[]> = {
  pill: ['local_dining', 'calendar_today', 'add_circle', 'forum', 'person'],
  market: ['local_dining', 'calendar_today', 'add_circle', 'forum', 'person'],
  chat: ['explore', 'restaurant_menu', 'add_circle', 'chat_bubble', 'account_circle'],
  profile: ['explore', 'event_note', 'add_circle', 'chat_bubble', 'person'],
  create: ['explore', 'calendar_month', 'add_circle', 'chat_bubble', 'person'],
};

export function BottomNav({ variant, active, onSelect }: BottomNavProps) {
  const { bottom } = useSafeAreaInsets();
  const rounded = variant === 'chat' || variant === 'profile' || variant === 'create';

  return (
    <View
      role="tablist"
      style={[{ paddingBottom: Math.max(bottom, 12) }, rounded && SHADOWS.bar]}
      className={cn(
        'flex-row items-center bg-background px-2 pt-3',
        rounded ? 'rounded-t-[48px] pt-4' : 'border-t border-outline-variant/20'
      )}>
      {GROUPS.map(({ tabs, className }) => (
        <View key={tabs[0]} className={cn('flex-row items-center justify-around', className)}>
          {tabs.map((tab) => {
            const on = tab === active;
            const icon = ICONS[variant][ORDER.indexOf(tab)];
            return (
              <Pressable
                key={tab}
                role="tab"
                aria-label={LABELS[tab]}
                aria-selected={on}
                onPress={() => onSelect(tab)}
                className="items-center justify-center gap-1">
                {variant === 'pill' || variant === 'market' ? (
                  <>
                    <View
                      className={cn(
                        // The background is always set: Android drops the rounding of one added later.
                        'overflow-hidden rounded-full bg-transparent px-5 py-1',
                        on && 'bg-primary-fixed',
                        on && variant === 'market' && 'px-7 py-2'
                      )}>
                      <Symbol
                        name={icon}
                        fill={on}
                        size={on && variant === 'market' ? 28 : 24}
                        className={on ? 'text-primary' : 'text-outline'}
                      />
                    </View>
                    {variant === 'pill' ? (
                      <Text variant="eyebrow" className={cn(on ? 'text-primary' : 'text-outline')}>
                        {LABELS[tab]}
                      </Text>
                    ) : null}
                  </>
                ) : variant === 'chat' ? (
                  <View
                    style={{ transform: [{ scale: on ? 1.1 : 1 }] }}
                    className="w-16 items-center gap-1">
                    <Symbol
                      name={icon}
                      fill={on}
                      className={on ? 'text-primary' : 'text-stone-400'}
                    />
                    <Text
                      variant="eyebrow"
                      className={cn('font-sans-semibold', on ? 'text-primary' : 'text-stone-400')}>
                      {LABELS[tab]}
                    </Text>
                  </View>
                ) : variant === 'profile' ? (
                  <View
                    style={on && SHADOWS.lg}
                    className={cn(
                      'size-12 items-center justify-center rounded-full',
                      on && 'size-14 bg-emerald-100'
                    )}>
                    <Symbol
                      name={icon}
                      fill={on}
                      size={tab === 'create' ? 30 : 24}
                      className={on ? 'text-emerald-900' : 'text-stone-400'}
                    />
                  </View>
                ) : (
                  <View
                    style={on && SHADOWS.lg}
                    className={cn(
                      'size-14 items-center justify-center rounded-full',
                      on && '-mt-4 size-16 border-4 border-background bg-primary'
                    )}>
                    <Symbol
                      name={icon}
                      fill={on}
                      className={on ? 'text-primary-foreground' : 'text-stone-400'}
                    />
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}
