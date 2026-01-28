export enum LanguageTypes {
  ru = 'ru',
  en = 'en',
  ky = 'ky',
}

export type LanguageKeyType = {
  [x in keyof typeof LanguageTypes]: string;
};
