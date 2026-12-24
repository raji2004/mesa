import { CommentForm } from '@/components/recipes/CommentForm';
import { CommentRow } from '@/components/recipes/CommentRow';
import { QueryState } from '@/components/layout/QueryState';
import { KeyboardAvoider } from '@/components/layout/KeyboardAvoider';
import { TopBar } from '@/components/layout/TopBar';
import { useComments } from '@/hooks/use-recipes';
import { useLocalSearchParams } from 'expo-router';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/** Draft layout: the design has no comments screen. */
export default function Comments() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { items, error, isPending, loadMore } = useComments(id);

  return (
    <SafeAreaView className="flex-1 bg-background">
      <TopBar title="Comments" />
      <KeyboardAvoider>
        <FlatList
          data={items}
          onEndReached={loadMore}
          keyExtractor={(c) => c.id}
          contentContainerClassName="gap-5 px-5 py-3"
          renderItem={({ item }) => <CommentRow comment={item} />}
          ListEmptyComponent={
            <QueryState error={error} isPending={isPending} empty="No comments yet." />
          }
        />
        <CommentForm recipeId={id} />
      </KeyboardAvoider>
    </SafeAreaView>
  );
}
