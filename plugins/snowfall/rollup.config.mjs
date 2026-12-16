import { unbound } from '@unbound-app/cli/rollup';

const config = unbound(import.meta.url);
config.treeshake = false;

const iifeIndex = config.plugins.findIndex((plugin) => plugin?.name === 'rollup-plugin-iife');
config.plugins.splice(iifeIndex, 0, {
  name: 'snowfall-debug-before-iife',
  renderChunk(code) {
    console.log('SNOWFALL_PRE_IIFE', code);
    return null;
  },
});

export default config;
