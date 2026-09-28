import { useMemo, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { Header } from '@/components/layout/Header';
import { Screen } from '@/components/layout/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { ActivityIcon } from '@/features/activities/components/ActivityIcon';
import { ACTIVITY_COLORS, getSuggestedIcons } from '@/features/activities/icons';
import type { SpaceType } from '@/features/spaces/types';
import { useT } from '@/i18n';
import { useSpacesStore } from '@/store/spaces-store';
import { useThemeColors, useTints, type TintName } from '@/theme/colors';

const FALLBACK_ICONS = ['home', 'account-group', 'heart', 'paw', 'briefcase', 'airplane'];

export function CreateSpaceScreen() {
  const t = useT();
  const colors = useThemeColors();
  const tints = useTints();
  const createSpace = useSpacesStore((state) => state.createSpace);

  const [name, setName] = useState('');
  const [visibility, setVisibility] = useState<Extract<SpaceType, 'private' | 'shared'>>('shared');
  const [icon, setIcon] = useState<string | null>(null);
  const [color, setColor] = useState<TintName>('lavender');

  // Same suggestion engine the activity form uses, so the icon follows what they type.
  const suggestions = useMemo(() => {
    const suggested = getSuggestedIcons(name, 6);
    const merged = [...suggested, ...FALLBACK_ICONS];
    return [...new Set(merged)].slice(0, 6);
  }, [name]);

  const resolvedIcon = icon ?? suggestions[0] ?? 'home';
  const canSave = name.trim().length > 1;

  return (
    <Screen scroll keyboard contentContainerClassName="px-5 pb-10">
      <Header title={t('spaces.createTitle')} showBack />

      <AppText variant="label" className="mb-2 mt-4 text-[15px]">
        {t('spaces.nameLabel')}
      </AppText>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder={t('spaces.namePlaceholder')}
        placeholderTextColor={colors.muted}
        accessibilityLabel={t('spaces.nameLabel')}
        className="h-14 rounded-2xl border border-border bg-surface px-4 font-sans text-base text-ink"
      />

      <AppText variant="label" className="mb-3 mt-7 text-[15px]">
        {t('spaces.iconLabel')}
      </AppText>
      <View className="flex-row flex-wrap" style={{ gap: 10 }}>
        {suggestions.map((item) => (
          <Pressable
            key={item}
            accessibilityRole="button"
            accessibilityState={{ selected: item === resolvedIcon }}
            accessibilityLabel={item}
            onPress={() => setIcon(item)}
            className="rounded-2xl"
            style={
              item === resolvedIcon
                ? { borderWidth: 2, borderColor: colors.ink, borderRadius: 18 }
                : undefined
            }
          >
            <ActivityIcon name={item} color={color} size="sm" />
          </Pressable>
        ))}
      </View>

      <AppText variant="label" className="mb-3 mt-7 text-[15px]">
        {t('spaces.colorLabel')}
      </AppText>
      <View className="flex-row" style={{ gap: 12 }}>
        {ACTIVITY_COLORS.map((item) => (
          <Pressable
            key={item}
            accessibilityRole="button"
            accessibilityState={{ selected: item === color }}
            accessibilityLabel={item}
            onPress={() => setColor(item)}
            className="h-11 w-11 rounded-2xl"
            style={{
              backgroundColor: tints[item].background,
              borderWidth: item === color ? 2 : 0,
              borderColor: colors.ink,
            }}
          />
        ))}
      </View>

      <AppText variant="label" className="mb-3 mt-7 text-[15px]">
        {t('spaces.visibilityLabel')}
      </AppText>
      <View style={{ gap: 10 }}>
        {(['shared', 'private'] as const).map((option) => {
          const selected = visibility === option;
          return (
            <Pressable
              key={option}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setVisibility(option)}
              className="flex-row items-center rounded-2xl border bg-surface p-4"
              style={{ borderColor: selected ? colors.ink : colors.border }}
            >
              <Ionicons
                name={option === 'shared' ? 'people-outline' : 'lock-closed-outline'}
                size={20}
                color={colors.ink}
              />
              <View className="ml-3 flex-1">
                <AppText className="font-sans-semibold">
                  {option === 'shared' ? t('spaces.shared') : t('spaces.private')}
                </AppText>
                <AppText variant="caption" className="mt-0.5">
                  {option === 'shared' ? t('spaces.sharedHint') : t('spaces.privateHint')}
                </AppText>
              </View>
              {selected ? (
                <Ionicons name="checkmark-circle" size={20} color={colors.accent} />
              ) : null}
            </Pressable>
          );
        })}
      </View>

      <Button
        label={t('spaces.createCta')}
        variant="dark"
        className="mt-8"
        disabled={!canSave}
        onPress={() => {
          const id = `space-${Date.now()}`;
          createSpace({
            id,
            name: name.trim(),
            icon: resolvedIcon,
            color,
            type: visibility,
          });
          // Shared spaces continue into the invite step; private ones are done.
          router.replace(visibility === 'shared' ? `/spaces/${id}` : '/spaces');
        }}
      />
    </Screen>
  );
}
