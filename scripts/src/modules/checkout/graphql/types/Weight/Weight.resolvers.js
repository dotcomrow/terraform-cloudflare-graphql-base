import { getSetting } from '../../../../setting/services/setting.js';

export default {
  Weight: {
    value: (raw, _, env) => parseFloat(raw), // TODO: Format for decimal value?
    unit: async (arg, _, env) => {
      const unit = await getSetting(env, 'weightUnit', 'kilogram');
      return unit;
    },
    text: async (raw, _, env) => {
      const weight = parseFloat(raw); // TODO: Format for decimal value?
      const unit = await getSetting(env, 'weightUnit', 'kilogram');
      const language = await getSetting(env, 'storeLanguage', 'en');
      // Localize the weight
      return new Intl.NumberFormat(language, { style: 'unit', unit: unit }).format(
        weight
      );
    }
  }
};
