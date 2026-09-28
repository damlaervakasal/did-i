import { randomUUID } from 'expo-crypto';
import { useEffect, useMemo, useState } from 'react';
import { TextInput, useWindowDimensions, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { Header } from '@/components/layout/Header';
import { Screen } from '@/components/layout/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { IconPicker } from '@/features/activities/components/IconPicker';
import { ActivityNoteField } from '@/features/activities/components/ActivityNoteField';
import { IconSuggestions } from '@/features/activities/components/IconSuggestions';
import { ReminderRow } from '@/features/activities/components/ReminderRow';
import { ReminderSheet } from '@/features/activities/components/ReminderSheet';
import { TrackingModeCard } from '@/features/activities/components/TrackingModeCard';
import {
  DEFAULT_ILLUSTRATION_NAME,
  getDefaultIconColor,
  getSuggestedIcons,
  isCustomGlyphName,
  isIllustrationName,
  type ActivityColor,
} from '@/features/activities/icons';
import type { ActivityKind } from '@/features/activities/types';
import { useT } from '@/i18n';
import { useActivitiesStore } from '@/store/activities-store';
import { useIconHistoryStore } from '@/store/icon-history-store';
import { LOCAL_USER_ID, useSpacesStore } from '@/store/spaces-store';
import { useThemeColors } from '@/theme/colors';

const DEFAULT_ICON = DEFAULT_ILLUSTRATION_NAME;
const SUGGESTION_COUNT = 4;

type NewActivityScreenProps = {
  /** When set, the form edits this activity instead of creating a new one. */
  activityId?: string;
};

/**
 * One screen, top to bottom: name it, pick an icon, say how you want to track it, and
 * optionally set a reminder. Everything heavier than a tap — the full icon library, the
 * reminder times — lives in a sheet so the page itself stays a single short form.
 */
export function NewActivityScreen({ activityId }: NewActivityScreenProps = {}) {
  const t = useT();
  const colors = useThemeColors();
  const { height } = useWindowDimensions();
  const params = useLocalSearchParams<{ type?: string }>();
  const existing = useActivitiesStore((state) =>
    activityId ? state.items.find((item) => item.id === activityId) : undefined,
  );
  const addActivity = useActivitiesStore((state) => state.addActivity);
  const updateActivity = useActivitiesStore((state) => state.updateActivity);
  const pushRecentIcon = useIconHistoryStore((state) => state.pushRecent);
  const spaces = useSpacesStore((state) => state.items);
  const activeSpaceId = useSpacesStore((state) => state.activeSpaceId);
  const isEditing = Boolean(existing);

  // Short phones drop the supporting bullets rather than shrinking the copy that
  // actually explains the choice.
  const roomy = height >= 740;

  const [name, setName] = useState(existing?.title ?? '');
  const [kind, setKind] = useState<ActivityKind>(
    existing?.kind ?? (params.type === 'last-time' ? 'last-time' : 'did-i'),
  );
  const [spaceId, setSpaceId] = useState(existing?.spaceId ?? activeSpaceId);
  const [iconName, setIconName] = useState<string>(existing?.iconName ?? DEFAULT_ICON);
  const [iconColor, setIconColor] = useState<ActivityColor>(
    existing?.iconColor ?? getDefaultIconColor(DEFAULT_ICON),
  );
  // An existing activity already has an icon the user chose; renaming it shouldn't swap it.
  const [userPickedIcon, setUserPickedIcon] = useState(isEditing);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [reminderOpen, setReminderOpen] = useState(false);
  const [reminderTime, setReminderTime] = useState<string | null>(
    existing?.reminder?.enabled ? existing.reminder.time : null,
  );
  const [note, setNote] = useState(existing?.note ?? '');
  const [photoUri, setPhotoUri] = useState<string | null>(existing?.photoUri ?? null);

  const canSave = useMemo(() => name.trim().length > 1, [name]);
  const suggestions = useMemo(() => getSuggestedIcons(name, SUGGESTION_COUNT), [name]);

  // The chosen icon always keeps its place in the row, even once the title has moved on.
  const iconRow = useMemo(() => {
    if (suggestions.includes(iconName)) {
      return suggestions;
    }
    return [iconName, ...suggestions].slice(0, SUGGESTION_COUNT);
  }, [iconName, suggestions]);

  // The title drives the icon until the user overrides it.
  useEffect(() => {
    if (userPickedIcon) {
      return;
    }
    const next = suggestions[0];
    if (!next) {
      return;
    }
    setIconName(next);
    setIconColor(getDefaultIconColor(next));
  }, [suggestions, userPickedIcon]);

  const selectIcon = (next: string) => {
    setIconName(next);
    setIconColor(getDefaultIconColor(next));
    setUserPickedIcon(true);
  };

  const save = () => {
    const title = name.trim();
    pushRecentIcon(iconName);
    const reminder = reminderTime ? { enabled: true, time: reminderTime } : undefined;
    const trimmedNote = note.trim() || undefined;
    if (existing) {
      updateActivity(existing.id, {
        spaceId,
        title,
        kind,
        iconName,
        iconColor,
        confirmationLabel: `${title}!`,
        note: trimmedNote,
        photoUri: photoUri ?? undefined,
        reminder,
      });
      router.back();
      return;
    }
    addActivity({
      id: randomUUID(),
      spaceId,
      title,
      kind,
      iconFamily: isIllustrationName(iconName)
        ? 'illustration'
        : isCustomGlyphName(iconName)
          ? 'custom'
          : 'MaterialCommunityIcons',
      iconName,
      iconColor,
      confirmationLabel: `${title}!`,
      note: trimmedNote,
      photoUri: photoUri ?? undefined,
      reminder,
      createdBy: LOCAL_USER_ID,
      createdAt: new Date().toISOString(),
    });
    router.back();
  };

  return (
    <Screen
      scroll
      keyboard
      padded={false}
      edges={['top', 'left', 'right', 'bottom']}
      contentContainerClassName="flex-grow items-center px-5 pb-8"
    >
      <View className="w-full" style={{ maxWidth: 420 }}>
        <Header title={isEditing ? t('activity.edit') : t('newActivity.title')} showBack />

        <AppText variant="label" className={roomy ? 'mb-3 mt-4 text-[15px]' : 'mb-2 mt-2 text-[15px]'}>
          {t('newActivity.heading')}
        </AppText>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder={t('newActivity.titlePlaceholder')}
          placeholderTextColor={colors.muted}
          accessibilityLabel={t('newActivity.nameA11y')}
          returnKeyType="done"
          className="h-14 rounded-2xl border border-border bg-surface px-4 font-sans text-base text-ink"
        />

        <View className={roomy ? 'mb-3 mt-7' : 'mb-2.5 mt-5'}>
          <SectionHeader
            title={t('newActivity.chooseAnIcon')}
            actionLabel={t('newActivity.seeAll')}
            onAction={() => setPickerOpen(true)}
          />
        </View>
        <IconSuggestions
          names={iconRow}
          selectedName={iconName}
          onSelect={selectIcon}
          onSeeAll={() => setPickerOpen(true)}
          size={roomy ? 'medium' : 'sm'}
        />

        <AppText variant="label" className={roomy ? 'mb-3 mt-7 text-[15px]' : 'mb-2.5 mt-5 text-[15px]'}>
          {t('newActivity.trackingQuestion')}
        </AppText>
        <View accessibilityRole="radiogroup" style={{ gap: 12 }}>
          <TrackingModeCard
            title={t('newActivity.didIQuestion')}
            description={t('newActivity.didIBody')}
            points={
              roomy
                ? [t('newActivity.didIPointOne'), t('newActivity.didIPointTwo')]
                : undefined
            }
            icon="checkmark-circle-outline"
            tint="lavender"
            selected={kind === 'did-i'}
            onPress={() => setKind('did-i')}
          />
          <TrackingModeCard
            title={t('newActivity.lastTimeQuestion')}
            description={t('newActivity.lastTimeBody')}
            points={
              roomy
                ? [t('newActivity.lastTimePointOne'), t('newActivity.lastTimePointTwo')]
                : undefined
            }
            icon="time-outline"
            tint="butter"
            selected={kind === 'last-time'}
            onPress={() => setKind('last-time')}
          />
        </View>

        {spaces.length > 1 ? (
          <>
            <AppText variant="label" className={roomy ? 'mb-3 mt-7 text-[15px]' : 'mb-2.5 mt-5 text-[15px]'}>
              {t('spaces.activitySpace')}
            </AppText>
            <View className="flex-row flex-wrap" style={{ gap: 8 }}>
              {spaces.map((space) => (
                <Chip
                  key={space.id}
                  label={space.name}
                  selected={space.id === spaceId}
                  variant="plain"
                  onPress={() => setSpaceId(space.id)}
                />
              ))}
            </View>
          </>
        ) : null}

        <View
          className={roomy ? 'mb-3 mt-7 flex-row items-center justify-between' : 'mb-2.5 mt-5 flex-row items-center justify-between'}
        >
          <AppText variant="label" className="text-ink-muted">
            {t('newActivity.noteLabel')}
          </AppText>
          <AppText variant="caption">{t('newActivity.noteOptional')}</AppText>
        </View>
        <ActivityNoteField
          note={note}
          photoUri={photoUri}
          onChangeNote={setNote}
          onChangePhoto={setPhotoUri}
        />

        <View
          className={roomy ? 'mb-3 mt-7 flex-row items-center justify-between' : 'mb-2.5 mt-5 flex-row items-center justify-between'}
        >
          <AppText variant="label" className="text-ink-muted">
            {t('newActivity.reminderTitle')}
          </AppText>
          <AppText variant="caption">{t('newActivity.reminderOptional')}</AppText>
        </View>
        <ReminderRow time={reminderTime} onPress={() => setReminderOpen(true)} />

        <Button
          label={isEditing ? t('common.save') : t('newActivity.create')}
          variant="dark"
          className={roomy ? 'mt-8' : 'mt-6'}
          disabled={!canSave}
          onPress={save}
        />
      </View>

      <IconPicker
        visible={pickerOpen}
        activityTitle={name}
        selectedName={iconName}
        color={iconColor}
        onSelect={selectIcon}
        onClose={() => setPickerOpen(false)}
      />

      <ReminderSheet
        visible={reminderOpen}
        value={reminderTime}
        onSelect={(time) => {
          setReminderTime(time);
          setReminderOpen(false);
        }}
        onRemove={() => {
          setReminderTime(null);
          setReminderOpen(false);
        }}
        onClose={() => setReminderOpen(false)}
      />
    </Screen>
  );
}
