import { View, type ViewProps } from 'react-native';

import { useShadows } from '@/theme/shadows';
import { cx } from '@/utils/cx';

type CardVariant = 'surface' | 'lavender' | 'sage' | 'pink' | 'butter';

type CardProps = ViewProps & {
  variant?: CardVariant;
  padded?: boolean;
  elevated?: boolean;
};

const variantClass: Record<CardVariant, string> = {
  surface: 'bg-card',
  sage: 'bg-sage',
  lavender: 'bg-lavender',
  pink: 'bg-pink',
  butter: 'bg-butter',
};

export function Card({
  variant = 'surface',
  padded = true,
  elevated = true,
  className,
  style,
  ...props
}: CardProps) {
  const shadows = useShadows();
  return (
    <View
      className={cx('rounded-2xl', padded && 'p-4', variantClass[variant], className)}
      style={[elevated ? shadows.card : null, style]}
      {...props}
    />
  );
}
