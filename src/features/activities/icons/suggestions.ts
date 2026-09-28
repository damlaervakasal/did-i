import {
  FALLBACK_ICON_NAMES,
  ICON_BY_NAME,
  ICON_CATALOG,
  ICONS_BY_CATEGORY,
} from './catalog';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { getIconLabel, getIllustrationCounterpart, ILLUSTRATION_NAMES } from './illustrations';
import type { CatalogIcon, CatalogIconName, IconCategory, MaterialCommunityIconName } from './types';

const STOPWORDS = new Set([
  'a',
  'an',
  'the',
  'to',
  'of',
  'and',
  'or',
  'my',
  'me',
  'we',
  'you',
  'in',
  'on',
  'at',
  'for',
  'with',
  'did',
  'do',
  'does',
  'is',
  'it',
  'this',
  'that',
  'want',
  'track',
  'take',
  'taking',
  'the',
  'i',
  'bir',
  've',
  'mi',
  'mu',
  'icin',
  'ile',
  'de',
  'da',
  'bu',
  'su',
  'o',
  'ben',
  'sen',
  'ne',
  'ya',
  'mi',
  'mı',
]);

type SuggestionGroup = {
  keywords: readonly string[];
  icons: readonly CatalogIconName[];
};

const SUGGESTION_GROUPS: readonly SuggestionGroup[] = [
  {
    keywords: [
      'vitamin',
      'vitamins',
      'medicine',
      'medication',
      'meds',
      'pill',
      'pills',
      'ilaç',
      'ilac',
      'takviye',
      'hap',
      'supplement',
    ],
    icons: ['pill', 'medical-bag', 'heart', 'bottle-tonic', 'plus-circle'],
  },
  {
    keywords: ['door', 'lock', 'key', 'kapı', 'kapi', 'kilit', 'kilitle', 'anahtar'],
    icons: ['custom:door-lock', 'lock', 'lock-outline', 'door', 'key'],
  },
  {
    keywords: [
      'plug',
      'unplug',
      'socket',
      'outlet',
      'charger',
      'cable',
      'priz',
      'fiş',
      'fis',
      'kablo',
      'şarj',
      'sarj',
      'elektrik',
    ],
    icons: ['custom:plug-unplugged', 'lightbulb', 'lamp'],
  },
  {
    keywords: [
      'plant',
      'plants',
      'flower',
      'flowers',
      'water plants',
      'watering',
      'bitki',
      'çiçek',
      'cicek',
      'sulamak',
      'sulama',
      'leaf',
    ],
    icons: ['sprout', 'flower', 'watering-can', 'leaf', 'water'],
  },
  {
    keywords: ['gym', 'workout', 'exercise', 'fitness', 'spor', 'egzersiz', 'weights', 'dumbbell'],
    icons: ['dumbbell', 'weight-lifter', 'run', 'yoga', 'bike'],
  },
  {
    keywords: ['sleep', 'bed', 'sheets', 'uyku', 'yatak', 'çarşaf', 'carsaf', 'pillow'],
    icons: ['bed', 'sleep', 'bed-outline', 'alarm'],
  },
  {
    keywords: ['cat', 'dog', 'pet', 'pets', 'kedi', 'köpek', 'kopek', 'evcil hayvan', 'evcil', 'paw'],
    icons: ['cat', 'paw', 'dog', 'teddy-bear', 'bird'],
  },
  {
    keywords: ['shopping', 'buy', 'shop', 'alışveriş', 'alisveris', 'market', 'sepet', 'cart'],
    icons: ['shopping', 'cart', 'bag-personal', 'store'],
  },
  {
    keywords: ['book', 'read', 'reading', 'kitap', 'okumak', 'okuma', 'novel'],
    icons: ['book', 'book-open-variant', 'notebook', 'bookmark'],
  },
  {
    keywords: ['tooth', 'teeth', 'dentist', 'brush teeth', 'diş', 'dis', 'dişçi', 'disci', 'firca'],
    icons: ['tooth', 'toothbrush', 'medical-bag'],
  },
  {
    keywords: ['coffee', 'cafe', 'kahve', 'espresso', 'latte'],
    icons: ['coffee', 'coffee-outline', 'cup', 'tea'],
  },
  {
    keywords: ['hair', 'haircut', 'saç', 'sac', 'berber', 'kuaför', 'kuafor', 'scissors'],
    icons: ['content-cut', 'hair-dryer', 'lipstick', 'face-woman'],
  },
  {
    keywords: ['clean', 'cleaning', 'temizlik', 'broom', 'vacuum', 'dust'],
    icons: ['broom', 'spray-bottle', 'vacuum', 'spray'],
  },
  {
    keywords: ['call', 'phone', 'ara', 'telefon', 'arama', 'mom', 'dad', 'anne', 'baba'],
    icons: ['phone', 'phone-outline', 'account-heart', 'message'],
  },
  {
    keywords: ['work', 'office', 'iş', 'is', 'çalışma', 'calisma', 'job', 'meeting', 'ofis'],
    icons: ['briefcase', 'laptop', 'desk', 'office-building'],
  },
  {
    keywords: [
      'money',
      'payment',
      'bill',
      'rent',
      'pay',
      'para',
      'ödeme',
      'odeme',
      'fatura',
      'kira',
      'wallet',
      'cash',
    ],
    icons: ['home', 'wallet', 'cash', 'receipt'],
  },
  {
    keywords: ['drink', 'içecek', 'icecek', 'beverage'],
    icons: ['cup', 'bottle-soda', 'coffee', 'cup-water'],
  },
];

const CHAR_MAP: Record<string, string> = {
  ı: 'i',
  ğ: 'g',
  ü: 'u',
  ş: 's',
  ö: 'o',
  ç: 'c',
  â: 'a',
  î: 'i',
  û: 'u',
};

export function normalizeText(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .replace(/[ıİğĞüÜşŞöÖçÇâîû]/g, (char) => CHAR_MAP[char] ?? CHAR_MAP[char.toLocaleLowerCase('tr-TR')] ?? 'i')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(value: string): string[] {
  return normalizeText(value)
    .split(' ')
    .filter((token) => token.length >= 2 && !STOPWORDS.has(token));
}

/**
 * Catalog and suggestion-group keywords are normalized once here, at module load,
 * instead of on every keystroke. `getSuggestedIcons`/`searchIcons` used to call
 * `normalizeText` (locale-aware lowercasing + two regex passes) and build a fresh
 * `RegExp` for every keyword of every one of the ~180 catalog icons on every render,
 * which is what made typing an activity name feel laggy. None of that depends on the
 * catalog itself, so it only needs to run once.
 */
type NormalizedGroup = {
  icons: readonly CatalogIconName[];
  keywords: readonly string[];
};

const NORMALIZED_GROUPS: readonly NormalizedGroup[] = SUGGESTION_GROUPS.map((group) => ({
  icons: group.icons,
  keywords: group.keywords.map(normalizeText),
}));

type NormalizedCatalogEntry = {
  icon: CatalogIcon;
  nameParts: readonly string[];
  nameCompact: string;
  keywords: readonly string[];
};

const NORMALIZED_CATALOG: readonly NormalizedCatalogEntry[] = ICON_CATALOG.map((item) => {
  const nameKey = normalizeText(item.name.replaceAll('-', ' '));
  return {
    icon: item,
    nameParts: nameKey.split(' '),
    nameCompact: nameKey.replaceAll(' ', ''),
    keywords: item.keywords.map(normalizeText),
  };
});

/** Bounded "does haystack contain keyword as a whole word" check, without RegExp. */
function keywordHitScore(haystack: string, keyword: string): number {
  if (!keyword || !haystack) {
    return 0;
  }
  if (haystack === keyword) {
    return Math.max(keyword.length, 2) * 6;
  }
  if (` ${haystack} `.includes(` ${keyword} `)) {
    return Math.max(keyword.length, 2) * 4;
  }
  if (keyword.length >= 4 && haystack.includes(keyword)) {
    return keyword.length * 3;
  }
  return 0;
}

function tokenHitScore(token: string, keyword: string): number {
  if (token === keyword) {
    return 24;
  }
  if (token.length >= 3 && keyword.length >= 3 && (token.startsWith(keyword) || keyword.startsWith(token))) {
    return 14;
  }
  if (token.length >= 4 && keyword.length >= 4 && (token.includes(keyword) || keyword.includes(token))) {
    return 8;
  }
  return 0;
}

export function getSuggestedIcons(activityTitle: string, limit = 8): string[] {
  const normalizedTitle = normalizeText(activityTitle);
  const tokens = tokenize(activityTitle);
  const scores = new Map<string, number>();

  const bump = (name: string, amount: number) => {
    if (!ICON_BY_NAME.has(name) && !(FALLBACK_ICON_NAMES as readonly string[]).includes(name)) {
      return;
    }
    scores.set(name, (scores.get(name) ?? 0) + amount);
  };

  if (normalizedTitle) {
    for (const group of NORMALIZED_GROUPS) {
      let best = 0;
      for (const normalizedKeyword of group.keywords) {
        const phraseScore = keywordHitScore(normalizedTitle, normalizedKeyword);
        let tokenScore = 0;
        for (const token of tokens) {
          tokenScore = Math.max(tokenScore, tokenHitScore(token, normalizedKeyword));
        }
        best = Math.max(best, phraseScore, tokenScore);
      }
      if (best > 0) {
        group.icons.forEach((iconName, index) => {
          bump(iconName, 200 + best - index * 16);
        });
      }
    }

    for (const entry of NORMALIZED_CATALOG) {
      for (const token of tokens) {
        const nameScore = tokenHitScore(token, entry.nameCompact);
        if (nameScore > 0) {
          bump(entry.icon.name, nameScore);
        }
        if (entry.nameParts.some((part) => tokenHitScore(token, part) > 0)) {
          bump(entry.icon.name, 10);
        }
      }
      for (const normalizedKeyword of entry.keywords) {
        const phraseScore = keywordHitScore(normalizedTitle, normalizedKeyword);
        if (phraseScore > 0) {
          bump(entry.icon.name, phraseScore);
        }
        for (const token of tokens) {
          const score = tokenHitScore(token, normalizedKeyword);
          if (score > 0) {
            bump(entry.icon.name, score);
          }
        }
      }
    }
  }

  const ranked = [...scores.entries()]
    .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
    .map(([name]) => name);

  // An illustration ranks exactly where its vector counterpart would, and takes its
  // place so the row never shows the same idea twice in two styles.
  const matchedIllustrations = ILLUSTRATION_NAMES.map((name) => ({
    name,
    score: scores.get(getIllustrationCounterpart(name) ?? '') ?? 0,
  }))
    .filter((entry) => entry.score > 0)
    .sort((left, right) => right.score - left.score)
    .map((entry) => entry.name);
  const replaced = new Set(matchedIllustrations.map(getIllustrationCounterpart));

  const result: string[] = [];
  const push = (name: string) => {
    if (result.length >= limit || result.includes(name)) {
      return;
    }
    result.push(name);
  };

  for (const name of matchedIllustrations) {
    push(name);
  }
  for (const name of ranked) {
    if (!replaced.has(name as MaterialCommunityIconName)) {
      push(name);
    }
  }
  for (const name of ILLUSTRATION_NAMES) {
    push(name);
  }
  for (const name of FALLBACK_ICON_NAMES) {
    push(name);
  }

  return result;
}

/** Illustrations answering to the query, through their own name or their counterpart's keywords. */
export function searchIllustrations(query: string): string[] {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) {
    return [...ILLUSTRATION_NAMES];
  }
  const catalogRank = new Map(searchIcons(query).map((icon, index) => [icon.name as string, index]));
  return ILLUSTRATION_NAMES.map((name) => {
    const byName = normalizeText(getIconLabel(name)).includes(normalizedQuery) ? -1 : undefined;
    return { name, rank: byName ?? catalogRank.get(getIllustrationCounterpart(name) ?? '') };
  })
    .filter((entry): entry is { name: string; rank: number } => entry.rank !== undefined)
    .sort((left, right) => left.rank - right.rank)
    .map((entry) => entry.name);
}

export function searchIcons(query: string): CatalogIcon[] {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) {
    return ICON_CATALOG.slice();
  }

  const tokens = tokenize(query);
  const scored: Array<{ icon: CatalogIcon; score: number }> = [];

  for (const entry of NORMALIZED_CATALOG) {
    const iconKey = entry.nameParts.join(' ');
    let score = 0;

    if (iconKey === normalizedQuery || entry.icon.name === normalizedQuery) {
      score += 120;
    } else if (iconKey.includes(normalizedQuery) || entry.icon.name.includes(normalizedQuery.replaceAll(' ', '-'))) {
      score += 80;
    }

    for (const normalizedKeyword of entry.keywords) {
      score += keywordHitScore(normalizedKeyword, normalizedQuery);
      score += keywordHitScore(normalizedQuery, normalizedKeyword);
      for (const token of tokens) {
        score += tokenHitScore(token, normalizedKeyword);
        score += tokenHitScore(token, entry.nameCompact);
      }
    }

    if (score > 0) {
      scored.push({ icon: entry.icon, score });
    }
  }

  scored.sort((left, right) => right.score - left.score || left.icon.name.localeCompare(right.icon.name));
  return scored.map((entry) => entry.icon);
}

export function getIconsByCategory(category: IconCategory): readonly CatalogIcon[] {
  return ICONS_BY_CATEGORY.get(category) ?? [];
}

export { getDefaultIconColor } from './catalog';

export function getCatalogIcon(name: string): CatalogIcon | undefined {
  return ICON_BY_NAME.get(name);
}

/**
 * Last resort beyond the curated catalog: the whole icon set. Only reached when a search
 * finds nothing we picked ourselves, so most people never see these.
 */
export function searchAllIcons(query: string, limit = 120): string[] {
  const normalized = normalizeText(query).replaceAll(' ', '-');
  if (!normalized) {
    return [];
  }
  const names = Object.keys(MaterialCommunityIcons.glyphMap);
  const starts: string[] = [];
  const contains: string[] = [];
  for (const name of names) {
    if (name.startsWith(normalized)) {
      starts.push(name);
    } else if (name.includes(normalized)) {
      contains.push(name);
    }
    if (starts.length >= limit) {
      break;
    }
  }
  return [...starts, ...contains].slice(0, limit);
}
