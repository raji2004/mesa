import { ActiveTags } from '@/components/create/ActiveTags';
import { FieldLabel } from '@/components/create/FieldLabel';
import { IconInput } from '@/components/create/IconInput';
import { QuickTag } from '@/components/create/QuickTag';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useSuggestTags } from '@/hooks/use-recipes';
import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import type { TagsFieldProps } from '@/types/create-types';
import * as React from 'react';
import { View } from 'react-native';

export function CustomTagsField({ value, onChange, context }: TagsFieldProps) {
  const suggest = useSuggestTags();
  const suggestions = suggest.data?.tags ?? [];
  const [draft, setDraft] = React.useState('');
  const add = (tag: string) => {
    const next = tag.trim();
    if (next && !value.includes(next)) onChange([...value, next]);
  };

  return (
    <View className="gap-6">
      <View className="gap-4">
        <FieldLabel>Identity & Tags</FieldLabel>
        <IconInput
          icon="label"
          placeholder="Add custom tag..."
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={() => {
            add(draft);
            setDraft('');
          }}
          returnKeyType="done"
        />
      </View>
      <View className="gap-4">
        <View className="flex-row items-center justify-between">
          <Text variant="eyebrowLg" className="text-muted-foreground">
            AI Suggested Tags
          </Text>
          <Symbol name="wand_stars" size={18} className="text-brown" />
        </View>
        <View className="flex-row flex-wrap gap-2">
          {suggestions
            .filter((tag) => !value.includes(tag))
            .map((tag) => (
              <QuickTag key={tag} label={tag} onPress={() => add(tag)} />
            ))}
          <Button
            variant="tonal"
            size="sm"
            disabled={!context.title.trim() || suggest.isPending}
            onPress={() => suggest.submit({ ...context, existing_tags: value })}>
            <Text>{suggest.isPending ? 'Thinking…' : 'Suggest tags'}</Text>
          </Button>
        </View>
        <FieldError message={suggest.error} />
      </View>
      <ActiveTags
        title="Active Tags"
        tags={value}
        icon="check_circle"
        summary={`Tags: ${value.length} (5 to publish)`}
        onRemove={(tag) => onChange(value.filter((x) => x !== tag))}
      />
    </View>
  );
}
