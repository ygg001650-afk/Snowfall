import { cloneElement, isValidElement, type ReactNode } from 'react';
import { metro, patcher } from '@unbound-app/api';

import { SnowfallOverlay } from './snowfall-overlay';

type ChatProps = {
  children?: ReactNode;
};

/**
 * Adds a non-interactive animated layer as the first child of the chat message
 * container, so message rows remain above it and keep receiving touches.
 *
 * The Discord internal path can change between app versions. If this lookup
 * stops matching, the plugin logs a warning and safely does nothing.
 */
export function patchChatMessages(): void {
  const ChatMessages = metro.findByFilePath(
    'modules/channel/ChannelMessages.tsx',
  );

  if (!ChatMessages) {
    logger.warn('Snowfall could not find the chat message container. Discord may have changed its module path.');
    return;
  }

  patcher.react.after(ChatMessages, 'default', ({ result }) => {
    if (!isValidElement<ChatProps>(result)) return;

    const children = result.props.children;

    return cloneElement(
      result,
      { style: [result.props.style, { position: 'relative' }] },
      <>
        <SnowfallOverlay />
        {children}
      </>,
    );
  });
}
