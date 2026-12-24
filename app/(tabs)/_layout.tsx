import { BottomNav } from '@/components/layout/BottomNav';
import type { NavVariant, TabName } from '@/types/layout-types';
import { Tabs } from 'expo-router';

const VARIANT: Record<TabName, NavVariant> = {
  explore: 'pill',
  plan: 'pill',
  create: 'create',
  chat: 'chat',
  profile: 'profile',
};

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigateToTab }) => {
        const active = state.routes[state.index].name as TabName;
        const select = (tab: TabName) => {
          const route = state.routes.find((r) => r.name === tab);
          if (route) navigateToTab(route.key);
        };
        return <BottomNav variant={VARIANT[active]} active={active} onSelect={select} />;
      }}>
      {Object.keys(VARIANT).map((name) => (
        <Tabs.Screen key={name} name={name} />
      ))}
    </Tabs>
  );
}
