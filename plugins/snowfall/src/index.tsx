import { patcher } from '@unbound-app/api';

import { patchChatMessages } from '~/patches';

export function start(): void {
  logger.debug('SNOWFALL_ENTRY_MARKER');
  patchChatMessages();
}

export function stop(): void {
  patcher.unpatchAll();
}
