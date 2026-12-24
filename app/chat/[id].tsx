import { ChatComposer } from '@/components/chat/ChatComposer';
import { MessageGroupView } from '@/components/chat/MessageGroupView';
import { ThreadHeader } from '@/components/chat/ThreadHeader';
import { KeyboardAvoider } from '@/components/layout/KeyboardAvoider';
import { QueryState } from '@/components/layout/QueryState';
import { Text } from '@/components/ui/text';
import { useThread } from '@/hooks/use-chat';
import { useLocalSearchParams } from 'expo-router';
import * as React from 'react';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Thread() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, error, isPending } = useThread(id);
  const list = React.useRef<FlatList>(null);

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ThreadHeader conversation={data?.conversation} />
      <KeyboardAvoider>
        <FlatList
          ref={list}
          data={data?.messages}
          keyExtractor={(group) => group.id}
          onContentSizeChange={() => list.current?.scrollToEnd()}
          contentContainerClassName="gap-6 px-4 py-4"
          ListHeaderComponent={
            <View className="self-center rounded-full bg-surface-container-low px-4 py-1">
              <Text variant="eyebrow" className="font-sans-semibold text-stone-500">
                Today
              </Text>
            </View>
          }
          renderItem={({ item }) =>
            data ? <MessageGroupView group={item} conversation={data.conversation} /> : null
          }
          ListEmptyComponent={
            <QueryState error={error} isPending={isPending} empty="No messages yet." />
          }
        />
        <ChatComposer chatId={id} />
      </KeyboardAvoider>
    </SafeAreaView>
  );
}
