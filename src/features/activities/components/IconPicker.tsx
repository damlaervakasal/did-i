import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
  type ListRenderItem,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SearchBar } from '@/components/ui/SearchBar';
import { AppText } from '@/components/ui/AppText';
import { Chip } from '@/components/ui/Chip';
import { IconButton } from '@/components/ui/IconButton';
import { IconTile } from '@/features/activities/components/IconTile';
import {
  FALLBACK_ICON_NAMES,
  ICON_BY_NAME,
  ICON_PICKER_CATEGORIES,
  ILLUSTRATION_NAMES,
  getIconLabel,
  getIconsByCategory,
  getDefaultIconColor,
  getSuggestedIcons,
  isIllustrationName,
  searchAllIcons,
  searchIcons,
  searchIllustrations,
  type IconPickerCategory,
} from '@/features/activities/icons';
import { useT, type TranslationKey } from '@/i18n';
import { useIconHistoryStore } from '@/store/icon-history-store';
import type { TintName } from '@/theme/colors';

const COLUMNS = 4;
const GAP = 12;
const CATEGORY_LABELS: Record<IconPickerCategory, TranslationKey> = {
  suggested: 'newActivity.iconCategories.suggested',
  home: 'newActivity.iconCategories.home',
  health: 'newActivity.iconCategories.health',
  'self-care': 'newActivity.iconCategories.selfCare',
  fitness: 'newActivity.iconCategories.fitness',
  food: 'newActivity.iconCategories.food',
  work: 'newActivity.iconCategories.work',
  shopping: 'newActivity.iconCategories.shopping',
  social: 'newActivity.iconCategories.social',
  travel: 'newActivity.iconCategories.travel',
  nature: 'newActivity.iconCategories.nature',
  reminders: 'newActivity.iconCategories.reminders',
  other: 'newActivity.iconCategories.other',
};

type IconPickerProps = {
  visible: boolean;
  activityTitle: string;
  selectedName: string;
  color: TintName;
  onSelect: (name: string) => void;
  onClose: () => void;
};

/**
 * Tiles are coloured by what the icon means, not by the activity, so the grid stops
 * reading as one flat wall. The selected tile is the exception: it previews the
 * colour the activity will actually use.
 */
function tileColor(name: string, selected: boolean, activityColor: TintName): TintName {
  return selected ? activityColor : getDefaultIconColor(name);
}

const ListIconTile = memo(function ListIconTile({
  name,
  selected,
  color,
  tileSize,
  onPress,
  accessibilityLabel,
}: {
  name: string;
  selected: boolean;
  color: TintName;
  tileSize: number;
  onPress: (name: string) => void;
  accessibilityLabel: string;
}) {
  return (
    <View style={{ width: tileSize, marginBottom: GAP, alignItems: 'center' }}>
      <IconTile
        name={name}
        color={tileColor(name, selected, color)}
        selected={selected}
        onPress={onPress}
        accessibilityLabel={accessibilityLabel}
      />
    </View>
  );
});

function IconRow({
  names,
  selectedName,
  color,
  onPress,
  label,
}: {
  names: string[];
  selectedName: string;
  color: TintName;
  onPress: (name: string) => void;
  label: (name: string) => string;
}) {
  return (
    <View className="flex-row flex-wrap" style={{ gap: GAP }}>
      {names.map((name) => (
        <IconTile
          key={name}
          name={name}
          color={tileColor(name, name === selectedName, color)}
          selected={name === selectedName}
          onPress={onPress}
          accessibilityLabel={label(name)}
        />
      ))}
    </View>
  );
}

export function IconPicker({
  visible,
  activityTitle,
  selectedName,
  color,
  onSelect,
  onClose,
}: IconPickerProps) {
  const t = useT();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const recent = useIconHistoryStore((state) => state.recent);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<IconPickerCategory>('suggested');
  const [searchingAll, setSearchingAll] = useState(false);
  const [rowWidth, setRowWidth] = useState(0);

  useEffect(() => {
    if (!visible) {
      return;
    }
    setQuery('');
    setCategory('suggested');
    setSearchingAll(false);
  }, [visible]);

  const computedTile =
    rowWidth > 0 ? Math.floor((rowWidth - GAP * (COLUMNS - 1)) / COLUMNS) : 76;
  const tileSize = Math.min(84, Math.max(64, computedTile));
  const trimmed = query.trim();
  const browsingSuggested = !trimmed && category === 'suggested';

  const suggested = useMemo(() => {
    const names = getSuggestedIcons(activityTitle, 5);
    const usable = names.filter((name) => ICON_BY_NAME.has(name) || isIllustrationName(name));
    return usable.length > 0 ? usable : [...FALLBACK_ICON_NAMES].slice(0, 5);
  }, [activityTitle]);

  /** Illustrations, then the curated catalog; the whole library only when asked for. */
  const gridNames = useMemo(() => {
    if (trimmed) {
      return searchingAll
        ? searchAllIcons(trimmed)
        : [...searchIllustrations(trimmed), ...searchIcons(trimmed).map((item) => item.name)];
    }
    if (category === 'suggested') {
      return [];
    }
    return getIconsByCategory(category).map((item) => item.name);
  }, [category, searchingAll, trimmed]);

  const handleSelect = useCallback(
    (name: string) => {
      onSelect(name);
      onClose();
    },
    [onClose, onSelect],
  );

  const label = useCallback(
    (name: string) => t('newActivity.iconA11y', { name: getIconLabel(name) }),
    [t],
  );

  const renderItem: ListRenderItem<string> = useCallback(
    ({ item }) => (
      <ListIconTile
        name={item}
        selected={item === selectedName}
        color={color}
        tileSize={tileSize}
        onPress={handleSelect}
        accessibilityLabel={label(item)}
      />
    ),
    [color, handleSelect, label, selectedName, tileSize],
  );

  const sections = browsingSuggested ? (
    <View className="pb-2">
      <AppText variant="label" className="mb-3 text-ink-muted">
        {t('newActivity.iconCategories.suggested')}
      </AppText>
      <IconRow
        names={suggested}
        selectedName={selectedName}
        color={color}
        onPress={handleSelect}
        label={label}
      />

      <AppText variant="label" className="mb-3 mt-7 text-ink-muted">
        {t('newActivity.illustrations')}
      </AppText>
      <IconRow
        names={[...ILLUSTRATION_NAMES]}
        selectedName={selectedName}
        color={color}
        onPress={handleSelect}
        label={label}
      />

      {recent.length > 0 ? (
        <View className="mt-7">
          <AppText variant="label" className="mb-3 text-ink-muted">
            {t('newActivity.recentlyUsed')}
          </AppText>
          <IconRow
            names={recent}
            selectedName={selectedName}
            color={color}
            onPress={handleSelect}
            label={label}
          />
        </View>
      ) : null}

      <AppText variant="label" className="mb-1 mt-7 text-ink-muted">
        {t('newActivity.categories')}
      </AppText>
    </View>
  ) : null;

  const noCuratedMatch = Boolean(trimmed) && !searchingAll && gridNames.length === 0;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end bg-overlay" onPress={onClose}>
        <Pressable
          className="overflow-hidden rounded-t-[28px] bg-surface px-5 pt-3"
          style={{ height: Math.round(height * 0.88), paddingBottom: Math.max(insets.bottom, 16) }}
          onPress={(event) => event.stopPropagation()}
        >
          <View className="mb-3 items-center">
            <View className="h-1.5 w-12 rounded-full bg-border" />
          </View>
          <View className="mb-3 flex-row items-center justify-between">
            <AppText variant="heading">{t('newActivity.chooseIcon')}</AppText>
            <IconButton icon="close" label={t('common.close')} onPress={onClose} />
          </View>
          <SearchBar
            value={query}
            onChangeText={(next) => {
              setQuery(next);
              setSearchingAll(false);
            }}
            placeholder={t('newActivity.searchIcons')}
            accessibilityLabel={t('newActivity.searchIcons')}
            autoCorrect={false}
            autoCapitalize="none"
            containerClassName="mb-3"
          />

          {!trimmed ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              // A horizontal ScrollView in a column parent stretches to fill it, which
              // pushed the grid to the bottom of the sheet behind a band of empty space.
              style={{ flexGrow: 0 }}
              contentContainerStyle={{ gap: 8, paddingBottom: 12 }}
            >
              {ICON_PICKER_CATEGORIES.map((item) => (
                <Chip
                  key={item}
                  label={t(CATEGORY_LABELS[item])}
                  selected={category === item}
                  variant="plain"
                  onPress={() => setCategory(item)}
                />
              ))}
            </ScrollView>
          ) : null}

          <View
            className="flex-1"
            onLayout={(event) => setRowWidth(event.nativeEvent.layout.width)}
          >
            {noCuratedMatch ? (
              <View className="mt-8 items-center">
                <AppText muted className="text-center">
                  {t('newActivity.noPerfectMatch')}
                </AppText>
                <Pressable
                  accessibilityRole="button"
                  className="mt-3"
                  onPress={() => setSearchingAll(true)}
                >
                  <AppText className="font-sans-semibold">
                    {t('newActivity.searchAllIcons')}
                  </AppText>
                </Pressable>
              </View>
            ) : (
              <FlatList
                data={gridNames}
                keyExtractor={(item) => item}
                numColumns={COLUMNS}
                renderItem={renderItem}
                ListHeaderComponent={sections}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                showsVerticalScrollIndicator={false}
                columnWrapperStyle={{ gap: GAP, justifyContent: 'flex-start' }}
                extraData={`${selectedName}:${color}:${tileSize}`}
                initialNumToRender={16}
                maxToRenderPerBatch={12}
                updateCellsBatchingPeriod={50}
                windowSize={5}
                removeClippedSubviews
              />
            )}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
