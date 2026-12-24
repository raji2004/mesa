import { QueryState } from '@/components/layout/QueryState';
import { ProfileCard } from '@/components/profile/ProfileCard';
import { RecipeTile } from '@/components/recipes/RecipeTile';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Text } from '@/components/ui/text';
import { useProfileTiles } from '@/hooks/use-profile-tiles';
import { profileTabOptions } from '@/lib/options/profile.options';
import { searchParams } from '@/lib/search-params';
import type { ProfileRecipesProps } from '@/types/profile-types';
import { useQueryState } from 'nuqs';
import { FlatList, View } from 'react-native';

export function ProfileRecipes({ profile }: ProfileRecipesProps) {
  const [tab, setTab] = useQueryState('tab', searchParams.tab);
  const { tiles, error, isPending, loadMore } = useProfileTiles(profile.id, tab);

  return (
    <Tabs value={tab} onValueChange={(value) => setTab(value as typeof tab)} className="flex-1">
      <FlatList
        data={tiles}
        numColumns={2}
        keyExtractor={(tile) => tile.id}
        onEndReached={loadMore}
        contentContainerClassName="gap-8 px-4 pb-8 pt-4"
        columnWrapperClassName="gap-4"
        ListHeaderComponent={
          <View>
            <ProfileCard profile={profile} />
            <TabsList>
              {profileTabOptions.map(({ label, value }) => (
                <TabsTrigger key={value} value={value}>
                  <Text>{label}</Text>
                </TabsTrigger>
              ))}
            </TabsList>
          </View>
        }
        renderItem={({ item }) => (
          // The cap keeps a lone tile in the last row from stretching.
          <View className="max-w-[48%] flex-1">
            <RecipeTile {...item} />
          </View>
        )}
        ListEmptyComponent={
          <QueryState error={error} isPending={isPending} empty="Nothing here yet." />
        }
      />
    </Tabs>
  );
}
