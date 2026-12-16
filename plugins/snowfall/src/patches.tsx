import { cloneElement, isValidElement, type ReactNode } from 'react';
import { metro, patcher } from '@unbound-app/api';

import { SnowfallOverlay } from '~/components/snowfall-overlay';

type ChatScrollProps = {
  children?: ReactNode;
};

/**
 * Adds snowfall to Discord's keyboard-aware chat scroll container.
 * The lookup uses a current Discord component name rather than an obsolete,
 * guessed source path. If Discord renames it, the plugin safely does nothing.
 */
export function patchChatMessages(): void {
  const ChatScroll = metro.findByName('KeyboardChatScrollView');

  if (!ChatScroll) {
    logger.warn('Snowfall skipped: KeyboardChatScrollView was not found in this Discord build.');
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
