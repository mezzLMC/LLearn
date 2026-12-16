import { Group, SegmentedControl } from '@mantine/core';

import type { Lang } from './i18n/dictionary';
import type { CodeLang } from './list/listings';
import { usePrefs } from './prefs';
import type { View } from './viz/Car';

type Props = {
  onLang: (lang: Lang) => void;
  onView: (view: View) => void;
  onCodeLang: (codeLang: CodeLang) => void;
};

export function Toolbar({ onLang, onView, onCodeLang }: Props) {
  const { t, lang, view, codeLang } = usePrefs();

  return (
    <Group gap="xs" justify="flex-end" mb="md">
      <SegmentedControl
        size="xs"
        aria-label={t.view}
        value={view}
        onChange={(v) => onView(v as View)}
        data={[{ value: 'train', label: t.train }, { value: 'boxes', label: t.boxes }]}
      />
      <SegmentedControl
        size="xs"
        aria-label={t.codeLang}
        value={codeLang}
        onChange={(v) => onCodeLang(v as CodeLang)}
        data={[{ value: 'c', label: 'C' }, { value: 'ts', label: 'TS' }]}
      />
      <SegmentedControl
        size="xs"
        aria-label={t.language}
        value={lang}
        onChange={(v) => onLang(v as Lang)}
        data={[{ value: 'fr', label: 'FR' }, { value: 'en', label: 'EN' }]}
      />
    </Group>
  );
}
