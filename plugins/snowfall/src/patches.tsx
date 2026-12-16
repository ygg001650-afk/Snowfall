import { cloneElement, isValidElement, type ReactNode } from 'react';
import { metro, patcher } from '@unbound-app/api';

import { SnowfallOverlay } from '~/components/snowfall-overlay';

type ChatScrollProps = {
  children?: ReactNode;
};

/**
 * Keep the Metro lookup lazy so the patch waits until Discord loads chat.
 * The truthy guard also satisfies the SDK's optional lookup result type.
 */
export function patchChatMessages(): void {
  const ChatScroll = metro.findByName('KeyboardChatScrollView');

  if (!ChatScroll) {
    logger.warn('Snowfall: KeyboardChatScrollView is unavailable in this Discord build.');
    return;
  }

  patcher.react.after(ChatScroll, ({ result }) => {
    if (!isValidElement<ChatScrollProps>(result)) return;

    return cloneElement(
      result,
      {},
      <>
        <SnowfallOverlay />
        {result.props.children}
      </>,
    );
  });
}
