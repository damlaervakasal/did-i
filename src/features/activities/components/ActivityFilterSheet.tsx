import { Modal, Pressable, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { IconButton } from '@/components/ui/IconButton';
import { OptionSegment } from '@/components/ui/OptionSegment';
import { useT } from '@/i18n';
import type { HomeFilter } from '@/store/ui-store';
import { useThemeColors } from '@/theme/colors';

type ActivityFilterSheetProps = {
  visible: boolean;
  filter: HomeFilter;
  showCompleted: boolean;
  onChangeFilter: (filter: HomeFilter) => void;
  onChangeShowCompleted: (show: boolean) => void;
  onClose: () => void;
};

export function ActivityFilterSheet({
  visible,
  filter,
  showCompleted,
  onChangeFilter,
  onChangeShowCompleted,
  onClose,
}: ActivityFilterSheetProps) {
  const t = useT();
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end bg-overlay" onPress={onClose}>
        <Pressable
          className="overflow-hidden rounded-t-[28px] bg-surface px-5 pt-3"
          style={{ paddingBottom: Math.max(insets.bottom, 20) }}
          onPress={(event) => event.stopPropagation()}
        >
          <View className="mb-3 items-center">
            <View className="h-1.5 w-12 rounded-full bg-border" />
          </View>
          <View className="mb-5 flex-row items-center justify-between">
            <AppText variant="heading">{t('home.filters')}</AppText>
            <IconButton icon="close" label={t('common.close')} onPress={onClose} />
          </View>

          <AppText variant="label" className="mb-3">
            {t('home.filterType')}
          </AppText>
          <OptionSegment<HomeFilter>
            value={filter}
            onChange={onChangeFilter}
            options={[
              { id: 'all', label: t('common.all') },
              { id: 'did-i', label: t('filters.didI') },
              { id: 'last-time', label: t('filters.lastTime') },
            ]}
          />

          <View className="mt-6 flex-row items-center justify-between">
            <AppText className="flex-1 pr-4 font-sans-semibold">
              {t('home.filterShowCompleted')}
            </AppText>
            <Switch
              value={showCompleted}
              onValueChange={onChangeShowCompleted}
              accessibilityLabel={t('home.filterShowCompleted')}
              trackColor={{ true: colors.accent, false: colors.border }}
              thumbColor={colors.surface}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
