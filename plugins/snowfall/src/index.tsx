import { patcher } from '@unbound-app/api';

import { patchChatMessages } from '~/patches';

export function start(): void {
  patchChatMessages();
}

export function stop(): void {
  patcher.unpatchAll();
}
