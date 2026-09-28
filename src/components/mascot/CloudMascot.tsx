import { Image } from 'react-native';

import { mascot, type MascotPose } from '@/constants/assets';

type CloudMascotProps = {
  pose?: MascotPose | 'sit' | 'write';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'header';
  /** Hide from screen readers when the surrounding text already carries the meaning. */
  decorative?: boolean;
};

const ALIASES: Record<'sit' | 'write', MascotPose> = {
  sit: 'calm',
  write: 'thinking',
};

const SIZE = {
  xs: 36,
  sm: 76,
  md: 128,
  lg: 196,
  xl: 236,
  header: 92,
} as const;

export function CloudMascot({ pose = 'wave', size = 'md', decorative = false }: CloudMascotProps) {
  const resolved: MascotPose = pose === 'sit' || pose === 'write' ? ALIASES[pose] : pose;
  const dimension = SIZE[size];

  return (
    <Image
      accessible={!decorative}
      accessibilityElementsHidden={decorative}
      importantForAccessibility={decorative ? 'no-hide-descendants' : 'auto'}
      accessibilityLabel={decorative ? undefined : 'Friendly cloud mascot'}
      source={mascot[resolved]}
      resizeMode="contain"
      style={{ width: dimension, height: dimension }}
    />
  );
}
