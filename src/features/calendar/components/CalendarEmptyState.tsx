import { View } from 'react-native';

import { CloudMascot } from '@/components/mascot/CloudMascot';
import { AppText } from '@/components/ui/AppText';
import { useT } from '@/i18n';

/** Quiet by design: a day without completions is not a failure state. */
export function CalendarEmptyState() {
  const t = useT();
  return (
    <View className="items-center py-10">
      <CloudMascot pose="calm" size="sm" />
      <AppText className="mt-3 font-sans-semibold">{t('calendar.emptyDayTitle')}</AppText>
      <AppText variant="handwritten" muted className="mt-1 text-center text-[17px]">
        {t('calendar.emptyDayBody')}
      </AppText>
    </View>
  );
}
