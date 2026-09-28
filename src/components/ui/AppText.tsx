import { Text, type TextProps } from 'react-native';

import { cx } from '@/utils/cx';

type Variant = 'display' | 'title' | 'heading' | 'body' | 'caption' | 'label' | 'handwritten';

type AppTextProps = TextProps & {
  variant?: Variant;
  muted?: boolean;
};

const variantClass: Record<Variant, string> = {
  display: 'font-display-bold text-[34px] leading-10 text-ink',
  title: 'font-display-bold text-[28px] leading-8 text-ink',
  heading: 'font-display-bold text-[22px] leading-7 text-ink',
  body: 'font-sans text-base leading-[22px] text-ink',
  caption: 'font-sans text-[13px] leading-[18px] text-ink-muted',
  label: 'font-sans-semibold text-sm leading-[18px] text-ink',
  handwritten: 'font-handwritten text-[22px] leading-6 text-ink',
};

export function AppText({
  variant = 'body',
  muted = false,
  className,
  ...props
}: AppTextProps) {
  return (
    <Text
      className={cx(variantClass[variant], muted && 'text-ink-muted', className)}
      {...props}
    />
  );
}
