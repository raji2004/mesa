import { DraftRow } from '@/components/create/DraftRow';
import { FieldError } from '@/components/layout/FieldError';
import { QueryState } from '@/components/layout/QueryState';
import { TopBar } from '@/components/layout/TopBar';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useDeleteDraft, useDrafts } from '@/hooks/use-drafts';
import type { DraftSummary } from '@/types/draft-types';
import { router } from 'expo-router';
import { Alert, FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const openStudio = (draft: string) =>
  router.dismissTo({ pathname: '/create', params: { draft, step: 'details' } });

/** Draft layout: the design has no drafts screen. */
export default function Drafts() {
  const { data: drafts = [], error, isPending } = useDrafts();
  const remove = useDeleteDraft();
  const confirmDelete = ({ id, title }: DraftSummary) =>
    Alert.alert('Delete draft?', `"${title}" will be gone for good.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => remove.submit(id) },
    ]);

  return (
    <SafeAreaView className="flex-1 bg-background">
      <TopBar title="Drafts" />
      <FlatList
        data={drafts}
        keyExtractor={(draft) => draft.id}
        contentContainerClassName="gap-3 px-5 py-3"
        renderItem={({ item }) => (
          <DraftRow
            draft={item}
            onOpen={() => openStudio(item.id)}
            onDelete={() => confirmDelete(item)}
          />
        )}
        ListEmptyComponent={
          <QueryState error={error} isPending={isPending} empty="No drafts yet." />
        }
      />
      <View className="gap-2 px-6 py-3">
        <FieldError message={remove.error} />
        <Button onPress={() => openStudio(`new-${Date.now()}`)}>
          <Text>Start a New Recipe</Text>
        </Button>
      </View>
    </SafeAreaView>
  );
}
