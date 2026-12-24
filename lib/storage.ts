import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const web = Platform.OS === 'web';

export async function getItem(key: string) {
  return web ? localStorage.getItem(key) : SecureStore.getItemAsync(key);
}

export async function setItem(key: string, value: string | null) {
  if (web) {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  } else if (value) await SecureStore.setItemAsync(key, value);
  else await SecureStore.deleteItemAsync(key);
}
