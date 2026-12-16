import { unbound } from '@unbound-app/cli/rollup';

const config = unbound(import.meta.url);

// Preserve the plugin lifecycle exports in the final Hermes expression.
// SWC minification after the IIFE transform was dropping those exports.
config.treeshake = false;
config.plugins = config.plugins.filter((plugin) => plugin?.name !== 'swc-minify');

export default config;
