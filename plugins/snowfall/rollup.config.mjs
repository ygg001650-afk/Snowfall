import { unbound } from '@unbound-app/cli/rollup';

const config = unbound(import.meta.url);

config.plugins.push({
  name: 'snowfall-debug-final-chunk',
  generateBundle(_options, bundle) {
    for (const chunk of Object.values(bundle)) {
      if (chunk.type === 'chunk') {
        console.log('SNOWFALL_FINAL_CHUNK', chunk.code);
      }
    }
  },
});

export default config;
