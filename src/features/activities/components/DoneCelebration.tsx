import { Image, View } from 'react-native';
import Animated, { Easing, FadeIn, FadeOut, withTiming } from 'react-native-reanimated';

import { CloudMascot } from '@/components/mascot/CloudMascot';
import { AppText } from '@/components/ui/AppText';
import { shapes, type MascotPose } from '@/constants/assets';

/**
 * Settles in from a near-final size instead of springing up from nothing, so the
 * confirmation reads as calm rather than bouncy.
 */
function settleIn() {
  'worklet';
  return {
    initialValues: { opacity: 0, transform: [{ scale: 0.96 }] },
    animations: {
      opacity: withTiming(1, { duration: 160 }),
      transform: [{ scale: withTiming(1, { duration: 240, easing: Easing.out(Easing.quad) }) }],
    },
  };
}

type DoneCelebrationProps = {
  visible: boolean;
  title: string;
  subtitle: string;
  pose: MascotPose;
  onClose: () => void;
};

export function DoneCelebration({ visible, title, subtitle, pose }: DoneCelebrationProps) {
  if (!visible) {
    return null;
  }

  return (
    <View pointerEvents="none" className="absolute inset-0 items-center justify-center px-10">
      <Animated.View
        entering={settleIn}
        exiting={FadeOut.duration(200)}
        className="w-full max-w-[280px] items-center rounded-[28px] bg-surface px-6 py-8"
      >
        <View className="mb-3 h-32 w-32 items-center justify-center">
          {/* The excited pose brings its own confetti. */}
          {pose !== 'excited' ? (
            <Image
              source={shapes.sparkles}
              resizeMode="contain"
              style={{ position: 'absolute', width: 148, height: 148 }}
            />
          ) : null}
          <Animated.View entering={FadeIn.delay(60).duration(200)}>
            <CloudMascot pose={pose} size="md" decorative />
          </Animated.View>
        </View>
        <AppText variant="title" className="text-center">
          {title}
        </AppText>
        <AppText muted className="mt-2 text-center">
          {subtitle}
        </AppText>
      </Animated.View>
    </View>
  );
}
