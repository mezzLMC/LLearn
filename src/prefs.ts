import { createContext, useContext } from 'react';

import { dictionary, type Lang } from './i18n/dictionary';
import type { CodeLang } from './list/listings';
import type { View } from './viz/Car';

type Prefs = {
  lang: Lang;
  t: (typeof dictionary)[Lang];
  view: View;
  codeLang: CodeLang;
};

export const PrefsContext = createContext<Prefs>({
  lang: 'fr',
  t: dictionary.fr,
  view: 'train',
  codeLang: 'c',
});

export const usePrefs = () => useContext(PrefsContext);
