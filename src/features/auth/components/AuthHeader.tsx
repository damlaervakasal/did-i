import { View } from 'react-native';

import { CloudMascot } from '@/components/mascot/CloudMascot';
import { AppText } from '@/components/ui/AppText';
import type { MascotPose } from '@/constants/assets';

type AuthHeaderProps = {
  title: string;
  subtitle: string;
  pose?: MascotPose;
};

export function AuthHeader({ title, subtitle, pose = 'wave' }: AuthHeaderProps) {
  return (
    <View className="items-center pb-8 pt-6">
      <CloudMascot pose={pose} size="md" />
      <AppText variant="title" className="mt-4 text-center">
        {title}
      </AppText>
      <AppText muted className="mt-2 max-w-[260px] text-center">
        {subtitle}
      </AppText>
    </View>
  );
}
