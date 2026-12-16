import { cloneElement, isValidElement, type ReactNode } from 'react';
import { metro, patcher } from '@unbound-app/api';

import { SnowfallOverlay } from '~/components/snowfall-overlay';

type ChatScrollProps = {
  children?: ReactNode;
};

/**
 * Patches the keyboard-aware chat scroll component.
 * Resolve the Metro lookup immediately: patcher.react expects the actual
 * component, not Metro's lazy lookup handle.
 */
export function patchChatMessages(): void {
  const ChatScroll = metro.findByName('KeyboardChatScrollView', {
    lazy: false,
  });

  if (!ChatScroll) {
    logger.warn(
      'Snowfall skipped: KeyboardChatScrollView was not found in this Discord build.',
    );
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
