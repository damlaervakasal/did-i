import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { Appearance, View } from 'react-native';
import { colorScheme } from 'nativewind';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';

import { usePreferencesStore } from '@/store/preferences-store';
import { palettes, themeVars } from '@/theme/colors';

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const appearance = usePreferencesStore((state) => state.appearance);
  const palette = palettes[appearance];

  useEffect(() => {
    colorScheme.set(appearance);
    Appearance.setColorScheme?.(appearance);
    SystemUI.setBackgroundColorAsync(palette.background).catch(() => undefined);
  }, [appearance, palette.background]);

  return (
    <View style={[{ flex: 1, backgroundColor: palette.background }, themeVars[appearance]]}>
      <StatusBar style={appearance === 'dark' ? 'light' : 'dark'} />
      {children}
    </View>
  );
}
