import { DateTime } from 'luxon';
import getConfig from '../../../../../evershop/util/getConfig.js';

export default {
  DateTime: {
    value: (dateTime) => dateTime,
    timezone: async (obj, _, env) => {
      const timeZone = await getConfig(env,'shop.timezone', 'UTC');
      return timeZone;
    },
    text: async (value, { format = 'yyyy-LL-dd' }, env) => {
      if (!DateTime.fromJSDate(value).isValid) {
        return null;
      }
      const timeZone = await getConfig(env,'shop.timezone', 'UTC');
      const language = await getConfig(env,'shop.language', 'en');
      const date = DateTime.fromJSDate(value, { zone: timeZone })
        .setLocale(language)
        .setZone(timeZone)
        .toFormat(format);
      return date;
    }
  }
};
