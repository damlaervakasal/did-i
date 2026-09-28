import { View } from 'react-native';

import { CloudMascot } from '@/components/mascot/CloudMascot';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { useT } from '@/i18n';

type EmptyHomeStateProps = {
  onAdd: () => void;
};

export function EmptyHomeState({ onAdd }: EmptyHomeStateProps) {
  const t = useT();

  return (
    <View className="flex-1 items-center justify-center px-4 pb-24">
      <CloudMascot pose="calm" size="lg" />
      <AppText variant="title" className="mt-7 text-center">
        {t('home.emptyTitle')}
      </AppText>
      <AppText muted className="mt-2 max-w-[260px] text-center">
        {t('home.emptyMessage')}
      </AppText>
      <Button
        label={t('home.addFirst')}
        icon="plus"
        onPress={onAdd}
        className="mt-8 w-full max-w-[320px]"
      />
    </View>
  );
}
