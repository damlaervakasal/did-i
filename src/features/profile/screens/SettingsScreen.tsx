import { Ionicons } from '@expo/vector-icons';
import { Pressable, Switch, View } from 'react-native';
import { useState } from 'react';

import { Header } from '@/components/layout/Header';
import { Screen } from '@/components/layout/Screen';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { OptionSegment } from '@/components/ui/OptionSegment';
import { useT } from '@/i18n';
import { usePreferencesStore, type Appearance, type Locale } from '@/store/preferences-store';
import { useThemeColors } from '@/theme/colors';

type RowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  onPress?: () => void;
};

function SettingsRow({ icon, label, value, onPress }: RowProps) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className="min-h-[56px] flex-row items-center px-4"
    >
      <Ionicons name={icon} size={18} color={colors.ink} />
      <AppText className="ml-3 flex-1">{label}</AppText>
      {value ? <AppText variant="caption">{value}</AppText> : null}
      <Ionicons name="chevron-forward" size={16} color={colors.inkSubtle} />
    </Pressable>
  );
}

export function SettingsScreen() {
  const t = useT();
  const colors = useThemeColors();
  const locale = usePreferencesStore((state) => state.locale);
  const appearance = usePreferencesStore((state) => state.appearance);
  const setLocale = usePreferencesStore((state) => state.setLocale);
  const setAppearance = usePreferencesStore((state) => state.setAppearance);
  const [iCloudVisual, setICloudVisual] = useState(false);

  return (
    <Screen scroll>
      <Header title={t('settings.title')} showBack />
      <Card padded={false} className="overflow-hidden">
        <View className="px-4 py-4">
          <View className="mb-3 flex-row items-center">
            <Ionicons name="language-outline" size={18} color={colors.ink} />
            <AppText className="ml-3 font-sans-semibold">{t('settings.language')}</AppText>
          </View>
          <OptionSegment<Locale>
            value={locale}
            onChange={setLocale}
            options={[
              { id: 'en', label: t('settings.english') },
              { id: 'tr', label: t('settings.turkish') },
            ]}
          />
        </View>
        <View className="px-4 pb-4">
          <View className="mb-3 flex-row items-center">
            <Ionicons
              name={appearance === 'dark' ? 'moon-outline' : 'sunny-outline'}
              size={18}
              color={colors.ink}
            />
            <AppText className="ml-3 font-sans-semibold">{t('settings.appearance')}</AppText>
          </View>
          <OptionSegment<Appearance>
            value={appearance}
            onChange={setAppearance}
            options={[
              { id: 'light', label: t('settings.light') },
              { id: 'dark', label: t('settings.dark') },
            ]}
          />
        </View>
        <SettingsRow icon="notifications-outline" label={t('settings.notifications')} value={t('common.later')} />
        <SettingsRow icon="phone-portrait-outline" label={t('settings.widgets')} value={t('common.later')} />
        <View className="min-h-[56px] flex-row items-center px-4">
          <Ionicons name="cloud-outline" size={18} color={colors.ink} />
          <View className="ml-3 flex-1">
            <AppText>{t('settings.iCloud')}</AppText>
            <AppText variant="caption">{t('settings.iCloudCaption')}</AppText>
          </View>
          <Switch
            value={iCloudVisual}
            onValueChange={setICloudVisual}
            accessibilityLabel={t('settings.iCloudA11y')}
            trackColor={{ true: colors.accent, false: colors.border }}
          />
        </View>
        <SettingsRow icon="download-outline" label={t('settings.export')} value={t('common.later')} />
      </Card>

      <AppText variant="label" className="mb-3 mt-8">
        {t('settings.appIcon')}
      </AppText>
      <View className="flex-row" style={{ gap: 12 }}>
        {[colors.brand.lavender, colors.brand.sage, colors.brand.pink, colors.brand.butter].map((color, index) => (
          <View
            key={color}
            className="h-14 w-14 items-center justify-center rounded-2xl"
            style={{ backgroundColor: color, borderWidth: index === 0 ? 2 : 0, borderColor: colors.ink }}
            accessibilityLabel={t('settings.appIconOption', { index: index + 1 })}
          >
            <AppText>☁</AppText>
          </View>
        ))}
      </View>
    </Screen>
  );
}
