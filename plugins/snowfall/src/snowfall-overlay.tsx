import { useEffect, useRef } from 'react';
import { Animated, View, useWindowDimensions } from 'react-native';
import { settings } from '@unbound-app/settings';

type Density = 'light' | 'medium' | 'heavy';

const FLAKE_COUNTS: Record<Density, number> = {
  light: 12,
  medium: 22,
  heavy: 34,
};

function Snowflake({ index, height }: { index: number; height: number }) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const duration = 6500 + ((index * 431) % 4200);
    const animation = Animated.loop(
      Animated.sequence([
        Animated.delay((index * 173) % 1800),
        Animated.timing(progress, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(progress, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [height, index, progress]);

  const left = (index * 37.7) % 100;
  const size = 2 + (index % 4);
  const drift = ((index % 5) - 2) * 13;

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: `${left}%`,
        top: -12,
        width: size,
        height: size,
        borderRadius: size,
        backgroundColor: 'rgba(255,255,255,0.9)',
        opacity: progress.interpolate({
          inputRange: [0, 0.12, 0.85, 1],
          outputRange: [0, 0.9, 0.9, 0],
        }),
        transform: [
          {
            translateY: progress.interpolate({
              inputRange: [0, 1],
              outputRange: [-12, height],
            }),
          },
          {
            translateX: progress.interpolate({
              inputRange: [0, 1],
              outputRange: [0, drift],
            }),
          },
        ],
      }}
    />
  );
}

export function SnowfallOverlay() {
  const { height } = useWindowDimensions();

  if (!settings.enabled) return null;

  const density = (settings.density ?? 'medium') as Density;
  const count = FLAKE_COUNTS[density] ?? FLAKE_COUNTS.medium;

  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
      }}
    >
      {Array.from({ length: count }, (_, index) => (
        <Snowflake key={index} index={index} height={height} />
      ))}
    </View>
  );
}
