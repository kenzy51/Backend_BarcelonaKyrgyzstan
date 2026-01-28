import { LanguageTypes } from '@shared/enums';

export const languageMapper = <T>(
  data: T,
  lang: LanguageTypes = LanguageTypes.ru,
) => {
  function recursiveTranslate<R>(data: R) {
    debugger;
    if (!LanguageTypes[lang]) lang = LanguageTypes.ru;
    if (data === null || typeof data !== 'object' || data instanceof Date) {
      return data;
    }
    if (Array.isArray(data)) {
      return data.map((item) => {
        if (item[lang]) return item[lang];
        return recursiveTranslate(item);
      });
    }
    for (const key in data) {
      if (data[key]?.[lang] || data[key]?.[lang] === '') {
        data[key] = data[key][lang];
      } else {
        const dataFromKey = data[key];
        data[key] = recursiveTranslate(dataFromKey);
      }
    }
    return data;
  }

  return recursiveTranslate(data);
};
