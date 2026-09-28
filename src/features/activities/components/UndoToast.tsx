import { Pressable, View } from 'react-native';
import Animated, { Easing, FadeInUp, FadeOutDown } from 'react-native-reanimated';
import { useTabBarClearance } from '@/components/layout/TabBar';
import { CloudMascot } from '@/components/mascot/CloudMascot';
import { AppText } from '@/components/ui/AppText';
import type { MascotPose } from '@/constants/assets';
import { useT } from '@/i18n';
import { useShadows } from '@/theme/shadows';

type UndoToastProps = {
  message: string;
  timestamp: string;
  pose: MascotPose;
  onUndo: () => void;
  /** Offered right after a completion; details are always optional. */
  onAddDetails?: () => void;
};

export function UndoToast({ message, timestamp, pose, onUndo, onAddDetails }: UndoToastProps) {
  const clearance = useTabBarClearance();
  const shadows = useShadows();
  const t = useT();

  return (
    <Animated.View
      entering={FadeInUp.duration(280).easing(Easing.out(Easing.quad))}
      exiting={FadeOutDown.duration(200).easing(Easing.in(Easing.quad))}
      className="absolute left-5 right-5 flex-row items-center rounded-full bg-ink py-2 pl-2 pr-3.5"
      // Sits clear of the tab bar and the plus button rather than under them.
      style={[{ bottom: clearance + 12 }, shadows.floating]}
    >
      <View className="mr-2 h-10 w-10 items-center justify-center rounded-full bg-ink-veil">
        <CloudMascot pose={pose} size="xs" decorative />
      </View>
      <View className="min-w-0 flex-1 flex-row items-center">
        <AppText numberOfLines={1} className="shrink font-sans-semibold text-[13px] text-on-ink">
          {message}
        </AppText>
        {/* On an ink surface the only step down available is opacity. */}
        <AppText numberOfLines={1} className="ml-2 text-[12px] text-on-ink opacity-70">
          {timestamp}
        </AppText>
      </View>
      {onAddDetails ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('activity.addDetails')}
          onPress={onAddDetails}
          className="ml-2 h-10 justify-center rounded-full bg-ink-veil px-3"
        >
          <AppText className="font-sans-semibold text-[12px] text-on-ink">
            {t('activity.addDetails')}
          </AppText>
        </Pressable>
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('common.undo')}
        onPress={onUndo}
        className="ml-2 h-10 justify-center px-1.5"
      >
        <AppText className="font-sans-semibold text-[13px] text-on-ink">{t('common.undo')}</AppText>
      </Pressable>
    </Animated.View>
  );
}
