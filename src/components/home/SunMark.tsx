import Svg, { Circle, Path } from 'react-native-svg';

import { useThemeColors } from '@/theme/colors';

type SunMarkProps = {
  size?: number;
};

export function SunMark({ size = 28 }: SunMarkProps) {
  const colors = useThemeColors();

  return (
    // `accessible` is a React Native prop: react-native-svg forwards unknown props
    // straight to the DOM <svg> on web, so use the role instead to keep it decorative.
    <Svg width={size} height={size} viewBox="0 0 32 32" accessibilityRole="none">
      <Path
        d="M16 3v3.2M16 25.8V29M3 16h3.2M25.8 16H29M6.6 6.6l2.3 2.3M23.1 23.1l2.3 2.3M6.6 25.4l2.3-2.3M23.1 8.9l2.3-2.3"
        stroke={colors.ink}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Circle cx="16" cy="16" r="6.2" fill={colors.brand.butter} stroke={colors.ink} strokeWidth={1.8} />
    </Svg>
  );
}
