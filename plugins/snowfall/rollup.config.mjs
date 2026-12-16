import { unbound } from '@unbound-app/cli/rollup';

const config = unbound(import.meta.url);
config.treeshake = false;
console.log('SNOWFALL_ROLLUP_PLUGINS', config.plugins.map((plugin) => plugin?.name));

export default config;
