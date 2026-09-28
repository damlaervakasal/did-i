import { useMemo } from 'react';

import { usePreferencesStore, type Locale } from '@/store/preferences-store';

import { en } from './en';
import { tr } from './tr';

export type { Locale };

export type Messages = typeof en;
const dictionaries: Record<Locale, Messages> = { en, tr: tr as unknown as Messages };
export type TranslationKey = Leaves<Messages>;

type Leaves<T> = T extends readonly string[]
  ? never
  : T extends object
    ? {
        [K in keyof T]: K extends string
          ? T[K] extends object
            ? T[K] extends readonly string[]
              ? never
              : `${K}.${Leaves<T[K]>}`
            : K
          : never;
      }[keyof T]
    : never;

type Params = Record<string, string | number>;

function lookup(messages: Messages, key: string): unknown {
  return key.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object' && part in acc) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, messages);
}

function interpolate(template: string, params?: Params): string {
  if (!params) {
    return template;
  }
  return template.replace(/\{\{(\w+)\}\}/g, (_, name: string) => String(params[name] ?? ''));
}

export function translate(locale: Locale, key: TranslationKey, params?: Params): string {
  const value = lookup(dictionaries[locale], key) ?? lookup(en, key);
  if (typeof value !== 'string') {
    return key;
  }
  return interpolate(value, params);
}

export function getMessages(locale: Locale = usePreferencesStore.getState().locale): Messages {
  return dictionaries[locale];
}

export function useLocale(): Locale {
  return usePreferencesStore((state) => state.locale);
}

export type TranslateFn = (key: TranslationKey, params?: Params) => string;

export function useT(): TranslateFn {
  const locale = useLocale();
  return useMemo(() => {
    return (key: TranslationKey, params?: Params) => translate(locale, key, params);
  }, [locale]);
}
