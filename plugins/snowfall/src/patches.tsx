import { View } from 'react-native';
import { metro, patcher } from '@unbound-app/api';

import { SnowfallOverlay } from '~/components/snowfall-overlay';

/**
 * Adds the snowfall to Discord's message renderer, not the keyboard or input.
 * The overlay is the first child so it sits behind the rendered chat content.
 */
export function patchChatMessages(): void {
  const MessagesRenderer = metro.findByFilePath(
    'modules/messages/native/MessagesRenderer.tsx',
  );

  if (!MessagesRenderer?.default) {
    logger.warn('Snowfall skipped: Discord moved MessagesRenderer.');
    return;
  }

  patcher.react.after(MessagesRenderer, 'default', ({ result }) => (
    <View
      pointerEvents="box-none"
      style={{
        flex: 1,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <SnowfallOverlay />
      {result}
    </View>
  ));
}
