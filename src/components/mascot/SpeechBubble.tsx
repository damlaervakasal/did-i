import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { cx } from '@/utils/cx';

type SpeechBubbleTone = 'surface' | 'sage' | 'pink';
type SpeechBubbleTail = 'br' | 'bl' | 'left';

type SpeechBubbleProps = {
  text: string;
  className?: string;
  tone?: SpeechBubbleTone;
  tail?: SpeechBubbleTail;
};

const toneClass: Record<SpeechBubbleTone, string> = {
  sage: 'bg-sage',
  pink: 'bg-pink',
  surface: 'bg-surface',
};

export function SpeechBubble({
  text,
  className,
  tone = 'surface',
  tail = 'br',
}: SpeechBubbleProps) {
  return (
    <View className={cx('max-w-[176px]', className)}>
      <View className={cx('rounded-[22px] px-3.5 py-2.5', toneClass[tone])}>
        <AppText variant="handwritten" className="text-center text-[18px] leading-[22px] text-ink">
          {text}
        </AppText>
      </View>
      <View
        className={cx(
          'absolute h-3 w-3 rotate-45',
          toneClass[tone],
          tail === 'br' && '-bottom-1 right-7',
          tail === 'bl' && '-bottom-1 left-7',
          tail === 'left' && 'left-[-5px] top-7',
        )}
      />
    </View>
  );
}
