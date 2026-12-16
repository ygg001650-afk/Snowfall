import { cloneElement, isValidElement, type ReactNode } from 'react';
import { metro, patcher } from '@unbound-app/api';

import { SnowfallOverlay } from '~/components/snowfall-overlay';

type ChatScrollProps = {
  children?: ReactNode;
};

/**
 * Keep the Metro lookup lazy. Discord may not load the chat screen until
 * after the plugin starts, and the patcher can wait for that module.
 */
export function patchChatMessages(): void {
  const ChatScroll = metro.findByName('KeyboardChatScrollView');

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
