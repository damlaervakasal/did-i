import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist, type PersistOptions } from 'zustand/middleware';

/**
 * One place for how this app writes to disk, so every store agrees on the storage
 * engine, the key prefix and the version. Bumping `version` on a store lets its
 * `migrate` run instead of the app choking on data written by an older build.
 */
export const STORAGE_PREFIX = 'did-i';

export function storageKey(name: string): string {
  return `${STORAGE_PREFIX}-${name}`;
}

export function persistConfig<T>(
  name: string,
  options: Omit<PersistOptions<T, Partial<T>>, 'name' | 'storage'>,
): PersistOptions<T, Partial<T>> {
  return {
    name: storageKey(name),
    storage: createJSONStorage(() => AsyncStorage),
    ...options,
  };
}

export { persist };
