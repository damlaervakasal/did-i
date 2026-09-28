import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { ActivityIcon } from '@/features/activities/components/ActivityIcon';
import { useThemeColors, type TintName } from '@/theme/colors';

type Props = {
  /** What the example is meant to teach, which decides what gets emphasis. */
  variant: 'did-i' | 'last-time' | 'details';
  iconName: string;
  iconColor: TintName;
  title: string;
  /** The line that carries the point: a status, an elapsed time, or a timestamp. */
  primary: string;
  secondary?: string;
  text?: string;
  audioLabel?: string;
};

/** A miniature of a real card, so onboarding shows the app rather than describing it. */
export function OnboardingExampleCard({
  variant,
  iconName,
  iconColor,
  title,
  primary,
  secondary,
  text,
  audioLabel,
}: Props) {
  const colors = useThemeColors();

  return (
    <Card className="w-full">
      <View className="flex-row items-center">
        <ActivityIcon name={iconName} color={iconColor} size="sm" />
        <View className="ml-3 min-w-0 flex-1">
          <AppText className="font-sans-semibold" numberOfLines={1}>
            {title}
          </AppText>
          <AppText
            variant={variant === 'last-time' ? 'body' : 'caption'}
            className={variant === 'last-time' ? 'mt-0.5 font-sans-semibold text-[15px]' : 'mt-0.5'}
            numberOfLines={1}
          >
            {primary}
          </AppText>
          {secondary ? (
            <AppText variant="caption" className="mt-0.5" numberOfLines={1}>
              {secondary}
            </AppText>
          ) : null}
        </View>
        {variant === 'did-i' ? (
          <View
            className="ml-2 h-7 w-7 items-center justify-center rounded-full"
            style={{ backgroundColor: colors.semantic.success }}
          >
            <Ionicons name="checkmark" size={15} color={colors.surface} />
          </View>
        ) : null}
      </View>

      {text ? (
        <AppText variant="caption" className="mt-3" numberOfLines={2}>
          {text}
        </AppText>
      ) : null}

      {variant === 'details' ? (
        <View className="mt-3 flex-row items-center" style={{ gap: 8 }}>
          <View className="h-11 w-11 items-center justify-center rounded-xl bg-pink">
            <Ionicons name="image-outline" size={17} color={colors.ink} />
          </View>
          {audioLabel ? (
            <View className="h-9 flex-row items-center rounded-full bg-lavender px-3">
              <Ionicons name="play" size={12} color={colors.ink} />
              <AppText className="ml-1.5 text-[12px] font-sans-semibold">{audioLabel}</AppText>
            </View>
          ) : null}
        </View>
      ) : null}
    </Card>
  );
}
