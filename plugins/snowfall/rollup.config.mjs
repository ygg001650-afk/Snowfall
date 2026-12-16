import { unbound } from '@unbound-app/cli/rollup';

const config = unbound(import.meta.url);
config.treeshake = false;

const iifeIndex = config.plugins.findIndex((plugin) => plugin?.name === 'rollup-plugin-iife');
config.plugins.splice(iifeIndex, 0, {
  name: 'snowfall-debug-before-iife',
  renderChunk(code) {
    console.log('SNOWFALL_PRE_INFO', code.length, code.includes('SNOWFALL_ENTRY_MARKER'), code.includes('Snowfall skipped'), code.includes('rgba(255,255,255,0.9)'), code.slice(-300));
    return null;
  },
});
config.plugins.push({
  name: 'snowfall-debug-after-iife',
  renderChunk(code) {
    console.log('SNOWFALL_POST_INFO', code.length, code.includes('SNOWFALL_ENTRY_MARKER'), code.includes('Snowfall skipped'), code.includes('rgba(255,255,255,0.9)'), code.slice(-300));
    return null;
  },
});

export default config;
