import type { Frame } from '../list/types';
import type { Lang } from './dictionary';

// one plain sentence per highlighted line, "op.tag" wins over "tag"
const TEXT: Record<Lang, Record<string, string>> = {
  fr: {
    create: 'On fabrique un nouveau wagon qui porte la valeur.',
    'push_front.link': 'Le nouveau wagon s’accroche à l’ancien premier wagon.',
    'push_front.head': 'La locomotive s’accroche au nouveau wagon.',
    'push_back.head': 'Le train était vide : la locomotive s’accroche au nouveau wagon.',
    'push_back.link': 'Le dernier wagon s’accroche au nouveau.',
    'pop_front.head': 'La locomotive s’accroche directement au deuxième wagon.',
    'pop_back.link': 'L’avant-dernier wagon décroche le dernier.',
    'insert.link': 'Le nouveau wagon s’accroche d’abord au wagon qui suit.',
    'insert.relink': 'Puis le wagon cur s’accroche au nouveau.',
    'remove.relink': 'On saute le wagon visé : cur s’accroche à celui d’après.',
    guard: 'On vérifie que l’opération est possible.',
    tmp: 'On garde le wagon dans tmp pour ne pas le perdre.',
    start: 'cur se place sur le premier wagon.',
    walk: 'cur avance d’un wagon en suivant next.',
    free: 'On détruit le wagon détaché pour libérer sa mémoire.',
    'ts.free': 'Rien à écrire : le ramasse-miettes récupère le wagon.',
  },
  en: {
    create: 'Build a new car that carries the value.',
    'push_front.link': 'The new car couples to the old first car.',
    'push_front.head': 'The locomotive couples to the new car.',
    'push_back.head': 'The train was empty: the locomotive couples to the new car.',
    'push_back.link': 'The last car couples to the new one.',
    'pop_front.head': 'The locomotive couples straight to the second car.',
    'pop_back.link': 'The second to last car uncouples the last one.',
    'insert.link': 'The new car first couples to the car that follows.',
    'insert.relink': 'Then the cur car couples to the new one.',
    'remove.relink': 'Skip the target car: cur couples to the one after it.',
    guard: 'Check that the operation is possible.',
    tmp: 'Keep the car in tmp so it is not lost.',
    start: 'cur starts on the first car.',
    walk: 'cur moves one car forward by following next.',
    free: 'Destroy the detached car to release its memory.',
    'ts.free': 'Nothing to write: the garbage collector reclaims the car.',
  },
};

export function explain(lang: Lang, codeLang: 'c' | 'ts', frame: Frame) {
  const text = TEXT[lang];

  if (frame.note === 'free' && codeLang === 'ts')
    return text['ts.free'];
  return text[`${frame.op}.${frame.line}`] ?? text[frame.line ?? ''];
}
