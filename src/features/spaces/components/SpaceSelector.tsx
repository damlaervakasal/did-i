import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { SpaceSwitcherSheet } from '@/features/spaces/components/SpaceSwitcherSheet';
import { useT } from '@/i18n';
import { useActiveSpace } from '@/store/spaces-store';
import { useThemeColors, useTints } from '@/theme/colors';

/** Compact context switcher that lives in the Home header, not a screen of its own. */
export function SpaceSelector() {
  const t = useT();
  const colors = useThemeColors();
  const tints = useTints();
  const space = useActiveSpace();
  const [open, setOpen] = useState(false);

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('spaces.switchA11y', { name: space.name })}
        onPress={() => setOpen(true)}
        className="h-10 flex-row items-center self-start rounded-full pl-1.5 pr-3"
        style={{ backgroundColor: tints[space.color].background }}
      >
        <View className="h-7 w-7 items-center justify-center rounded-full bg-surface">
          <Ionicons name="albums-outline" size={14} color={colors.ink} />
        </View>
        <AppText className="ml-2 font-sans-semibold text-[14px]">{space.name}</AppText>
        <Ionicons name="chevron-down" size={15} color={colors.ink} style={{ marginLeft: 6 }} />
      </Pressable>

      <SpaceSwitcherSheet visible={open} onClose={() => setOpen(false)} />
    </View>
  );
}
