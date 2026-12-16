import { defineSettings, setting } from '@unbound-app/settings/schema';

export default defineSettings({
  enabled: setting.boolean({
    default: true,
    title: 'SNOWFALL_ENABLED',
    subtitle: 'SNOWFALL_ENABLED_SUBTITLE',
  }),
  density: setting.select({
    default: 'medium',
    title: 'SNOWFALL_DENSITY',
    subtitle: 'SNOWFALL_DENSITY_SUBTITLE',
    options: [
      { value: 'light', label: 'SNOWFALL_LIGHT' },
      { value: 'medium', label: 'SNOWFALL_MEDIUM' },
      { value: 'heavy', label: 'SNOWFALL_HEAVY' },
    ],
  }),
});
