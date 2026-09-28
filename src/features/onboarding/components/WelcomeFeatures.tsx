import { View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { AppText } from '@/components/ui/AppText';
import { useT, type TranslationKey } from '@/i18n';
import { useThemeColors, useTints, type TintName } from '@/theme/colors';

type FeatureIconName = 'heart' | 'star-four-points' | 'clock-check';

const FEATURES: Array<{
  icon: FeatureIconName;
  tint: TintName;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
}> = [
  {
    icon: 'heart',
    tint: 'pink',
    titleKey: 'welcome.features.calm.title',
    descriptionKey: 'welcome.features.calm.description',
  },
  {
    icon: 'star-four-points',
    tint: 'lavender',
    titleKey: 'welcome.features.memory.title',
    descriptionKey: 'welcome.features.memory.description',
  },
  {
    icon: 'clock-check',
    tint: 'sage',
    titleKey: 'welcome.features.everyday.title',
    descriptionKey: 'welcome.features.everyday.description',
  },
];

export function WelcomeFeatures() {
  const t = useT();
  const colors = useThemeColors();
  const tints = useTints();

  return (
    <View className="flex-row" style={{ gap: 10 }}>
      {FEATURES.map((feature) => {
        const tint = tints[feature.tint];
        return (
          <View key={feature.titleKey} className="min-w-0 flex-1 items-center">
            <View
              className="h-11 w-11 items-center justify-center rounded-2xl"
              style={{ backgroundColor: tint.background }}
            >
              <MaterialCommunityIcons name={feature.icon} size={20} color={colors.ink} />
            </View>
            <AppText className="mt-2 text-center font-sans-semibold text-[13px] leading-[16px]">
              {t(feature.titleKey)}
            </AppText>
            <AppText muted className="mt-0.5 text-center font-sans text-[11px] leading-[15px]">
              {t(feature.descriptionKey)}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}
