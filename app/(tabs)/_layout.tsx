import { Redirect, Tabs } from 'expo-router';
import { View } from 'react-native';

import { TabBar } from '@/components/layout/TabBar';
import { CreateSheet } from '@/features/activities/components/CreateSheet';
import { useT } from '@/i18n';
import { useAuthStore } from '@/store/auth-store';
import { useUiStore } from '@/store/ui-store';
import { useThemeColors } from '@/theme/colors';

export default function TabsLayout() {
  const t = useT();
  const colors = useThemeColors();
  const createSheetOpen = useUiStore((state) => state.createSheetOpen);
  const setCreateSheetOpen = useUiStore((state) => state.setCreateSheetOpen);
  const user = useAuthStore((state) => state.user);
  const initializing = useAuthStore((state) => state.initializing);

  if (!initializing && !user) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <View className="flex-1 bg-background">
      <Tabs
        tabBar={(props) => (
          <TabBar
            {...props}
            plusLabel={t('home.addSomething')}
            onPlus={() => setCreateSheetOpen(true)}
          />
        )}
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: colors.background },
        }}
      >
        <Tabs.Screen name="index" options={{ title: t('tabs.home') }} />
        <Tabs.Screen name="calendar" options={{ title: t('tabs.calendar') }} />
        <Tabs.Screen name="profile" options={{ title: t('tabs.me') }} />
      </Tabs>
      <CreateSheet visible={createSheetOpen} onClose={() => setCreateSheetOpen(false)} />
    </View>
  );
}
