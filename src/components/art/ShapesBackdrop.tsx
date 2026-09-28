import { Image, View } from 'react-native';

import { shapes } from '@/constants/assets';

type ShapesBackdropProps = {
  variant?: 'full' | 'soft';
};

export function ShapesBackdrop({ variant = 'full' }: ShapesBackdropProps) {
  const opacity = variant === 'full' ? 0.9 : 0.55;

  return (
    <View pointerEvents="none" className="absolute inset-0 overflow-hidden">
      <Image
        source={shapes.lavender}
        resizeMode="contain"
        style={{
          position: 'absolute',
          top: -72,
          left: -88,
          width: 260,
          height: 240,
          opacity,
        }}
      />
      <Image
        source={shapes.peach}
        resizeMode="contain"
        style={{
          position: 'absolute',
          top: 120,
          right: -110,
          width: 230,
          height: 210,
          opacity,
        }}
      />
      <Image
        source={shapes.yellow}
        resizeMode="contain"
        style={{
          position: 'absolute',
          bottom: 210,
          left: -80,
          width: 200,
          height: 180,
          opacity: opacity * 0.85,
        }}
      />
      <Image
        source={shapes.blue}
        resizeMode="contain"
        style={{
          position: 'absolute',
          bottom: 24,
          right: -70,
          width: 220,
          height: 170,
          opacity,
        }}
      />
      <Image
        source={shapes.mint}
        resizeMode="contain"
        style={{
          position: 'absolute',
          top: 280,
          left: 40,
          width: 140,
          height: 120,
          opacity: opacity * 0.45,
        }}
      />
    </View>
  );
}
