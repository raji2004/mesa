import { FoodImage } from '@/components/layout/FoodImage';
import { IconButton } from '@/components/layout/IconButton';
import { RatingBadge } from '@/components/layout/RatingBadge';
import { UserAvatar } from '@/components/layout/UserAvatar';
import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useMe } from '@/hooks/use-profile';
import { useFollow, useLike, useSave } from '@/hooks/use-social';
import { plural } from '@/lib/plural';
import { coverUrl } from '@/lib/images';
import { cn } from '@/lib/utils';
import type { RecipeCardProps } from '@/types/recipe-types';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

export function RecipeCard({ recipe }: RecipeCardProps) {
  const { id, author } = recipe;
  const like = useLike(recipe);
  const save = useSave(recipe);
  const follow = useFollow(author);
  const { data: me } = useMe();
  const likes = recipe.like_count + Number(like.on) - Number(!!recipe.liked_by_me);
  const open = () => router.push({ pathname: '/recipe/[id]', params: { id } });

  return (
    <View className="border-y border-outline-variant/10 bg-background">
      <View className="flex-row items-center justify-between px-4 py-3">
        <View className="flex-row items-center gap-3">
          <UserAvatar
            name={author.display_name}
            source={author.avatar_url ?? undefined}
            size="sm"
          />
          <View>
            <Text className="font-sans-bold text-sm">{author.display_name}</Text>
            <Text className="text-[10px] uppercase tracking-wider text-outline">{author.rank}</Text>
          </View>
        </View>
        {me && me.id !== author.id ? (
          <Button
            variant="ghost"
            onPress={follow.toggle}
            hitSlop={8}
            className={cn(
              'h-auto border border-primary/20 px-3 py-1',
              follow.on && 'bg-primary/10'
            )}>
            <Text className="text-xs text-primary">{follow.on ? 'Following' : 'Follow'}</Text>
          </Button>
        ) : null}
      </View>

      <View>
        <FoodImage
          alt={recipe.title}
          source={coverUrl(recipe.cover)}
          className="aspect-[4/5] w-full"
        />
        {recipe.review_count ? (
          <RatingBadge rating={Number(recipe.mesa_score)} className="absolute right-4 top-4" />
        ) : null}
      </View>

      {/* Right padding keeps "View Recipe" clear of the floating button. */}
      <View className="flex-row items-center justify-between pb-2 pl-2 pr-24 pt-3">
        <View className="flex-row items-center gap-1">
          <IconButton
            name="cooking"
            label="Like"
            size={28}
            fill={like.on}
            iconClassName={like.on ? 'text-primary' : undefined}
            onPress={like.toggle}
          />
          {likes ? <Text className="font-sans-bold text-xs">{likes}</Text> : null}
          <IconButton
            name="bookmark"
            label="Bookmark"
            size={28}
            fill={save.on}
            onPress={save.toggle}
          />
          <IconButton
            name="calendar_add_on"
            label="Add to meal plan"
            size={28}
            onPress={() => router.push('/plan')}
          />
        </View>
        <Button onPress={open} className="h-auto px-5 py-2.5 shadow-black/20 active:scale-95">
          <Text variant="eyebrow" className="text-[10px]">
            View Recipe
          </Text>
        </Button>
      </View>

      <View className="gap-2 px-4 pb-6">
        <FieldError message={like.error ?? save.error ?? follow.error} />
        <Text className="font-serif-bold text-2xl">{recipe.title}</Text>
        <Pressable
          role="button"
          hitSlop={8}
          onPress={() => router.push({ pathname: '/comments/[id]', params: { id } })}>
          <Text className="font-sans-medium text-xs text-outline">
            View all {plural(recipe.comment_count, 'comment')}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
