import { Alert, Modal, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { useT } from '@/i18n';
import { useThemeColors } from '@/theme/colors';

type ActivityOptionsSheetProps = {
  visible: boolean;
  onClose: () => void;
  onViewHistory: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export function ActivityOptionsSheet({
  visible,
  onClose,
  onViewHistory,
  onEdit,
  onDelete,
}: ActivityOptionsSheetProps) {
  const t = useT();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end bg-overlay" onPress={onClose}>
        <Pressable
          className="overflow-hidden rounded-t-[28px] bg-surface px-2 pb-8 pt-3"
          onPress={(event) => event.stopPropagation()}
        >
          <OptionRow icon="stats-chart-outline" label={t('activity.viewHistory')} onPress={onViewHistory} />
          <OptionRow icon="pencil-outline" label={t('activity.edit')} onPress={onEdit} />
          <View className="mx-4 my-1 h-px bg-border" />
          <OptionRow
            icon="trash-outline"
            label={t('activity.delete')}
            danger
            onPress={() => {
              Alert.alert(t('activity.deleteTitle'), t('activity.deleteBody'), [
                { text: t('common.cancel'), style: 'cancel' },
                {
                  text: t('activity.delete'),
                  style: 'destructive',
                  onPress: onDelete,
                },
              ]);
            }}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function OptionRow({
  icon,
  label,
  onPress,
  danger = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
  danger?: boolean;
}) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className="min-h-[56px] flex-row items-center px-4"
    >
      <Ionicons name={icon} size={18} color={danger ? colors.semantic.error : colors.ink} />
      <AppText className={`ml-3 ${danger ? 'text-error' : 'text-ink'}`}>
        {label}
      </AppText>
    </Pressable>
  );
}
