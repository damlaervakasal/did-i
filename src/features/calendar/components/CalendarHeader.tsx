import { View } from 'react-native';

import { IconButton } from '@/components/ui/IconButton';
import { SpaceSelector } from '@/features/spaces/components/SpaceSelector';
import { useT } from '@/i18n';
import { useThemeColors } from '@/theme/colors';

type Props = {
  onSearch?: () => void;
};

export function CalendarHeader({ onSearch }: Props) {
  const t = useT();
  const colors = useThemeColors();

  return (
    <View className="flex-row items-center justify-between pt-1">
      <SpaceSelector />
      <IconButton
        icon="search"
        label={t('calendar.search')}
        size={20}
        color={colors.ink}
        onPress={onSearch}
      />
    </View>
  );
}
