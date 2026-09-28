import { View } from 'react-native';

import { useT } from '@/i18n';
import { cx } from '@/utils/cx';

type Props = {
  step: number;
  total: number;
};

/** Welcome is the entry screen, so only the three teaching steps get a dot. */
export function OnboardingPagination({ step, total }: Props) {
  const t = useT();
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={t('onboarding.step', { step, total })}
      className="flex-row justify-center"
      style={{ gap: 7 }}
    >
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          className={cx(
            'h-1.5 rounded-full',
            index + 1 === step ? 'w-5 bg-accent' : 'w-1.5 bg-lavender',
          )}
        />
      ))}
    </View>
  );
}
