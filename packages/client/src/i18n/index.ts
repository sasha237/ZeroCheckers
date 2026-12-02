import { createContext, useContext } from 'react';
import en, { type Dict, type TKey } from './en';
import ru from './ru';

export type Lang = 'en' | 'ru';
export type { TKey };
export type TFunction = (key: TKey, params?: Record<string, string | number>) => string;

export const LangContext = createContext<Lang>('en');

export function translate(lang: Lang, key: TKey, params?: Record<string, string | number>): string {
  let output: string = ({ en, ru } as Record<Lang, Dict>)[lang][key];
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      output = output.split(`{${name}}`).join(String(value));
    }
  }
  return output;
}

export function useT(): TFunction {
  const lang = useContext(LangContext);
  return (key, params) => translate(lang, key, params);
}
