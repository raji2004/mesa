import { searchParams } from '@/lib/search-params';
import { useQueryState } from 'nuqs';
import { BrandHeader } from '@/components/layout/BrandHeader';
import { ConversationRow } from '@/components/chat/ConversationRow';
import { IconButton } from '@/components/layout/IconButton';
import { SearchBar } from '@/components/ui/search-bar';
import { Text } from '@/components/ui/text';
import { QueryState } from '@/components/layout/QueryState';
import { useConversations } from '@/hooks/use-chat';
import { router } from 'expo-router';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Chat() {
  const [query, setQuery] = useQueryState('q', searchParams.q);
  const { data, error, isPending } = useConversations(query.trim());

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <BrandHeader
        icon="menu_book"
        iconClassName="text-primary-container"
        right={
          <IconButton
            name="settings"
            label="Settings"
            iconClassName="text-primary-container"
            onPress={() => router.push('/settings')}
          />
        }
      />
      <View className="gap-8 px-6 pb-6 pt-6">
        <View className="flex-row items-end justify-between">
          <Text className="font-serif-bold text-4xl leading-[44px] text-primary">Messages</Text>
          <IconButton
            name="edit_square"
            label="New message"
            className="h-12 w-12 bg-primary-container shadow-lg shadow-black/15"
            iconClassName="text-on-primary-container"
          />
        </View>
        <SearchBar placeholder="Search conversations..." value={query} onChangeText={setQuery} />
      </View>
      <FlatList
        data={data}
        keyExtractor={(c) => c.id}
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="gap-2 px-6 pb-4"
        renderItem={({ item }) => (
          <ConversationRow
            chat={item}
            onPress={() => router.push({ pathname: '/chat/[id]', params: { id: item.id } })}
          />
        )}
        ListEmptyComponent={
          <QueryState error={error} isPending={isPending} empty="No conversations found." />
        }
      />
    </SafeAreaView>
  );
}
