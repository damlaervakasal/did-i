import { memo } from 'react';
import { Image, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { SvgXml } from 'react-native-svg';

import {
  getCustomGlyph,
  getIllustrationSource,
  resolveActivityIconName,
  type MaterialCommunityIconName,
} from '@/features/activities/icons';
import { useTints, type TintName } from '@/theme/colors';

export type ActivityIconSize = 'sm' | 'md' | 'lg' | 'small' | 'medium' | 'large';

type ActivityIconProps = {
  name: string;
  color?: TintName;
  tint?: TintName;
  size?: ActivityIconSize;
};

// Illustrations carry their own padding inside the artwork, so they get a larger box
// than a glyph to read at the same visual weight.
const SIZES: Record<ActivityIconSize, { box: number; icon: number; illustration: number; radius: number }> = {
  sm: { box: 40, icon: 24, illustration: 30, radius: 16 },
  small: { box: 40, icon: 24, illustration: 30, radius: 16 },
  md: { box: 52, icon: 30, illustration: 38, radius: 16 },
  medium: { box: 52, icon: 30, illustration: 38, radius: 16 },
  lg: { box: 88, icon: 52, illustration: 64, radius: 24 },
  large: { box: 88, icon: 52, illustration: 64, radius: 24 },
};

export const ActivityIcon = memo(function ActivityIcon({
  name,
  color,
  tint,
  size = 'medium',
}: ActivityIconProps) {
  const metrics = SIZES[size];
  const palette = useTints()[color ?? tint ?? 'lavender'];
  const resolved = resolveActivityIconName(name) || 'check-circle';
  const illustration = getIllustrationSource(resolved);
  // Drawn glyphs take the tile's foreground exactly like a library glyph does.
  const custom = getCustomGlyph(resolved, palette.foreground);

  return (
    <View
      className="items-center justify-center"
      style={{
        width: metrics.box,
        height: metrics.box,
        borderRadius: metrics.radius,
        backgroundColor: palette.background,
      }}
    >
      {illustration ? (
        <Image
          source={illustration}
          resizeMode="contain"
          style={{ width: metrics.illustration, height: metrics.illustration }}
        />
      ) : custom ? (
        <SvgXml xml={custom} width={metrics.icon} height={metrics.icon} />
      ) : (
        <MaterialCommunityIcons
          name={resolved as MaterialCommunityIconName}
          size={metrics.icon}
          color={palette.foreground}
        />
      )}
    </View>
  );
});
