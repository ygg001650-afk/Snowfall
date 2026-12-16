import { unbound } from '@unbound-app/cli/rollup';

const config = unbound(import.meta.url);

// The client consumes lifecycle exports at runtime; keep them in the IIFE bundle.
config.treeshake = false;

export default config;
