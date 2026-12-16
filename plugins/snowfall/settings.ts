import { defineSettings, setting } from '@unbound-app/settings/schema';

export default defineSettings({
  enabled: setting.boolean({
    default: true,
    title: 'SNOWFALL_ENABLED',
    subtitle: 'SNOWFALL_ENABLED_SUBTITLE',
  }),
  density: setting.choice({
    default: 'medium',
    title: 'SNOWFALL_DENSITY',
    subtitle: 'SNOWFALL_DENSITY_SUBTITLE',
    options: {
      light: 'SNOWFALL_LIGHT',
      medium: 'SNOWFALL_MEDIUM',
      heavy: 'SNOWFALL_HEAVY',
    },
  }),
});
