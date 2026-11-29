const downloadedLanguages = import.meta.glob([
  '/locale/*.json',
  '!/locale/*_old.json',
]);

const bundledLanguages = import.meta.glob('/src/locales/*.json');

export const languages: Record<string, () => Promise<unknown>> = {
  // The English keys are readable even without a downloaded translation pack.
  '/locale/en.json': async () => ({}),
  ...downloadedLanguages,
  ...Object.fromEntries(
    Object.entries(bundledLanguages).map(([path, load]) => [
      path.replace('/src/locales/', '/locale/'),
      load,
    ]),
  ),
};
