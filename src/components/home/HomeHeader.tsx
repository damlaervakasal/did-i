import { View } from 'react-native';

import { CloudMascot } from '@/components/mascot/CloudMascot';
import { SunMark } from '@/components/home/SunMark';
import { AppText } from '@/components/ui/AppText';
import { useT } from '@/i18n';
import { useAuthStore } from '@/store/auth-store';
import { getGreeting } from '@/utils/dates';

export function HomeHeader() {
  const t = useT();
  const displayName = useAuthStore((state) => state.user?.displayName?.trim() ?? '');
  const firstName = displayName.split(/\s+/)[0] ?? '';

  return (
    <View className="flex-row items-start justify-between pt-1">
      <View className="min-w-0 flex-1 pr-2">
        {firstName ? (
          <>
            <AppText className="font-display text-[22px] leading-7 text-ink">{getGreeting()}</AppText>
            <View className="mt-0.5 flex-row items-center">
              <AppText variant="display">{firstName}</AppText>
              <View className="ml-2">
                <SunMark size={26} />
              </View>
            </View>
          </>
        ) : (
          <View className="flex-row items-center">
            <AppText variant="display">{getGreeting().replace(/,\s*$/, '')}</AppText>
            <View className="ml-2">
              <SunMark size={26} />
            </View>
          </View>
        )}
      </View>
      <View className="flex-row items-center pt-1">
        <CloudMascot pose="happy" size="header" />
        <AppText
          variant="handwritten"
          className="ml-1 w-[70px] text-[16px] leading-[18px] text-ink"
        >
          {t('home.youGotThis')}
        </AppText>
      </View>
    </View>
  );
}
