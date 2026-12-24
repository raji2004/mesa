import { Input, type InputProps } from '@/components/ui/input';
import { Symbol } from '@/components/ui/symbol';
import { View } from 'react-native';

function SearchBar(props: InputProps) {
  return (
    <View className="justify-center">
      <Input
        role="searchbox"
        aria-label={props.placeholder}
        returnKeyType="search"
        {...props}
        className="pl-12"
      />
      <View pointerEvents="none" className="absolute left-4">
        <Symbol name="search" className="text-outline" />
      </View>
    </View>
  );
}

export { SearchBar };
