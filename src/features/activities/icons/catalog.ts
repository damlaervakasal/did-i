import { TINT_NAMES } from '@/theme/colors';

import { getIllustrationCounterpart } from './illustrations';
import { customGlyphName } from './custom-glyphs';

import type { ActivityColor, CatalogIcon, CatalogIconName, IconCategory, IconPickerCategory, MaterialCommunityIconName } from './types';

/**
 * Category -> tile colour. Lavender is the default voice and the accents are
 * assigned by meaning, not by variety: sage for growing things, pink for
 * personal care, butter for warmth and food, powder for water and travel.
 */
const CATEGORY_COLOR: Record<IconCategory, ActivityColor> = {
  home: 'lavender',
  health: 'sage',
  'self-care': 'pink',
  fitness: 'sage',
  food: 'butter',
  work: 'lavender',
  shopping: 'pink',
  social: 'pink',
  travel: 'powder',
  nature: 'sage',
  reminders: 'lavender',
  other: 'lavender',
};

function icon(
  name: CatalogIconName,
  category: IconCategory,
  keywords: readonly string[],
  defaultColor: ActivityColor = CATEGORY_COLOR[category],
): CatalogIcon {
  return { name, category, keywords, defaultColor };
}

export const ICON_PICKER_CATEGORIES: readonly IconPickerCategory[] = [
  'suggested',
  'home',
  'health',
  'self-care',
  'fitness',
  'food',
  'work',
  'shopping',
  'social',
  'travel',
  'nature',
  'reminders',
  'other',
];

export const ACTIVITY_COLORS: readonly ActivityColor[] = TINT_NAMES;

export const FALLBACK_ICON_NAMES: readonly MaterialCommunityIconName[] = [
  'check-circle',
  'star',
  'bookmark',
  'bell',
  'calendar',
  'clock',
  'heart',
  'circle',
];

export const ICON_CATALOG: readonly CatalogIcon[] = [
  icon(
    customGlyphName('door-lock'),
    'home',
    ['lock', 'locked', 'door', 'lock the door', 'did i lock the door', 'key', 'kilit', 'kilitle', 'kilitledim', 'kapiyi kilitledim', 'kapıyı kilitledim', 'kapi', 'kapı', 'anahtar'],
    'lavender',
  ),
  icon(
    customGlyphName('plug-unplugged'),
    'home',
    ['plug', 'unplug', 'unplugged', 'socket', 'outlet', 'cable', 'charger', 'priz', 'fis', 'fiş', 'kablo', 'sarj', 'şarj', 'elektrik', 'cikar', 'çıkar'],
    'powder',
  ),
  icon('home', 'home', ['home', 'house', 'rent', 'kira', 'ev', 'apartment']),
  icon('home-outline', 'home', ['home', 'house', 'ev']),
  icon('door', 'home', ['door', 'kapi', 'kapı', 'lock', 'kilit']),
  icon('door-closed', 'home', ['door', 'kapi', 'kapı']),
  icon('lock', 'home', ['lock', 'door', 'kilit', 'kapi', 'kapı', 'key'], 'lavender'),
  icon('lock-outline', 'home', ['lock', 'kilit', 'door']),
  icon('key', 'home', ['key', 'anahtar', 'lock', 'kilit']),
  icon('bed', 'home', ['bed', 'sleep', 'sheets', 'uyku', 'yatak', 'carsaf', 'çarşaf'], 'lavender'),
  icon('bed-outline', 'home', ['bed', 'sleep', 'yatak', 'uyku']),
  icon('sofa', 'home', ['sofa', 'couch', 'koltuk', 'living']),
  icon('lamp', 'home', ['lamp', 'light', 'lamba', 'isik', 'ışık']),
  icon('lightbulb', 'home', ['light', 'idea', 'lamba', 'ampul']),
  icon('washing-machine', 'home', ['laundry', 'wash', 'camasir', 'çamaşır', 'makine']),
  icon('fridge', 'home', ['fridge', 'refrigerator', 'buzdolabi', 'buzdolabı']),
  icon('iron', 'home', ['iron', 'utu', 'ütü']),
  icon('vacuum', 'home', ['vacuum', 'clean', 'supurge', 'süpürge', 'temizlik']),
  icon('broom', 'home', ['broom', 'clean', 'cleaning', 'temizlik', 'supurge', 'süpürge']),
  icon('trash-can', 'home', ['trash', 'garbage', 'cop', 'çöp']),
  icon('shower', 'home', ['shower', 'dus', 'duş', 'bath'], 'powder'),
  icon('bathtub', 'home', ['bath', 'banyo', 'tub']),
  icon('toilet', 'home', ['toilet', 'wc', 'banyo']),
  icon('window-closed', 'home', ['window', 'pencere']),
  icon('wardrobe', 'home', ['wardrobe', 'closet', 'dolap', 'clothes']),
  icon('dishwasher', 'home', ['dishwasher', 'dishes', 'bulasik', 'bulaşık']),
  icon('stove', 'home', ['stove', 'cook', 'ocak', 'firin', 'fırın']),
  icon('microwave', 'home', ['microwave', 'mikrodalga']),
  icon('fan', 'home', ['fan', 'vantilator', 'vantilatör']),
  icon('air-conditioner', 'home', ['ac', 'air', 'klima']),
  icon('robot-vacuum', 'home', ['robot', 'vacuum', 'clean', 'temizlik']),

  icon('pill', 'health', ['vitamin', 'vitamins', 'medicine', 'medication', 'ilac', 'ilaç', 'takviye', 'hap', 'pill', 'meds'], 'butter'),
  icon('pill-multiple', 'health', ['vitamin', 'medicine', 'ilac', 'ilaç', 'hap']),
  icon('medical-bag', 'health', ['medicine', 'medical', 'doctor', 'doktor', 'hastane', 'bag', 'ilac', 'ilaç']),
  icon('bottle-tonic', 'health', ['bottle', 'tonic', 'supplement', 'takviye', 'sis', 'şişe']),
  icon('bottle-tonic-plus', 'health', ['bottle', 'plus', 'takviye']),
  icon('hospital-box', 'health', ['hospital', 'hastane', 'clinic', 'health']),
  icon('stethoscope', 'health', ['doctor', 'doktor', 'health', 'checkup']),
  icon('heart-pulse', 'health', ['heart', 'pulse', 'health', 'kalp', 'health']),
  icon('needle', 'health', ['needle', 'injection', 'vaccine', 'asi', 'aşı', 'igne', 'iğne']),
  icon('thermometer', 'health', ['temperature', 'fever', 'ates', 'ateş', 'termometre']),
  icon('bandage', 'health', ['bandage', 'wound', 'yara', 'bandaj']),
  icon('face-mask', 'health', ['mask', 'maske', 'covid']),
  icon('lungs', 'health', ['lungs', 'breath', 'nefes', 'akciger', 'akciğer']),
  icon('eye', 'health', ['eye', 'goz', 'göz', 'vision', 'glasses']),
  icon('ear-hearing', 'health', ['ear', 'kulak', 'hearing']),
  icon('brain', 'health', ['brain', 'beyin', 'mental']),
  icon('ambulance', 'health', ['ambulance', 'acil', 'emergency']),
  icon('tooth', 'health', ['tooth', 'teeth', 'dentist', 'dis', 'diş', 'disci', 'dişçi'], 'powder'),
  icon('toothbrush', 'health', ['toothbrush', 'brush teeth', 'dis', 'diş', 'firca', 'fırça'], 'powder'),

  icon('content-cut', 'self-care', ['hair', 'haircut', 'cut', 'sac', 'saç', 'scissors', 'berber', 'kuafor', 'kuaför'], 'pink'),
  icon('scissors-cutting', 'self-care', ['scissors', 'hair', 'sac', 'saç', 'cut']),
  icon('hair-dryer', 'self-care', ['hair', 'dryer', 'sac', 'saç', 'fon']),
  icon('lipstick', 'self-care', ['makeup', 'lipstick', 'makyaj', 'brush', 'ruj'], 'pink'),
  icon('palette', 'self-care', ['makeup', 'palette', 'makyaj', 'art']),
  icon('spa', 'self-care', ['spa', 'relax', 'self care', 'bakim', 'bakım']),
  icon('lotion', 'self-care', ['lotion', 'cream', 'krem', 'skin', 'cilt']),
  icon('shower-head', 'self-care', ['shower', 'dus', 'duş', 'hygiene']),
  icon('face-woman', 'self-care', ['face', 'skincare', 'cilt', 'yuz', 'yüz']),
  icon('tshirt-crew', 'self-care', ['clothes', 'shirt', 'kiyafet', 'kıyafet', 'tisort', 'tişört']),
  icon('hanger', 'self-care', ['clothes', 'hanger', 'askı', 'aski']),
  icon('glasses', 'self-care', ['glasses', 'gozluk', 'gözlük']),
  icon('watch', 'self-care', ['watch', 'saat']),
  icon('ring', 'self-care', ['ring', 'yuzuk', 'yüzük', 'jewelry']),
  icon('spray-bottle', 'self-care', ['spray', 'clean', 'temizlik', 'sise', 'şişe']),
  icon('human-handsup', 'self-care', ['stretch', 'self', 'body']),

  icon('dumbbell', 'fitness', ['gym', 'workout', 'exercise', 'spor', 'egzersiz', 'fitness', 'weights'], 'sage'),
  icon('weight-lifter', 'fitness', ['gym', 'workout', 'lift', 'spor', 'agirlik', 'ağırlık']),
  icon('run', 'fitness', ['run', 'running', 'kosu', 'koşu', 'cardio']),
  icon('walk', 'fitness', ['walk', 'walking', 'yuruyus', 'yürüyüş']),
  icon('yoga', 'fitness', ['yoga', 'stretch', 'pilates']),
  icon('bike', 'fitness', ['bike', 'cycling', 'bisiklet']),
  icon('swim', 'fitness', ['swim', 'yuzme', 'yüzme', 'pool'], 'powder'),
  icon('tennis', 'fitness', ['tennis', 'tenis']),
  icon('basketball', 'fitness', ['basketball', 'basket']),
  icon('kettlebell', 'fitness', ['kettlebell', 'gym', 'workout']),
  icon('jump-rope', 'fitness', ['rope', 'cardio', 'ip']),
  icon('meditation', 'fitness', ['meditation', 'meditasyon', 'mindfulness', 'nefes']),
  icon('shoe-sneaker', 'fitness', ['shoes', 'sneakers', 'ayakkabi', 'ayakkabı', 'run']),
  icon('hiking', 'fitness', ['hike', 'hiking', 'yuruyus', 'yürüyüş', 'dag', 'dağ']),

  icon('coffee', 'food', ['coffee', 'cafe', 'kahve', 'drink', 'espresso'], 'butter'),
  icon('coffee-outline', 'food', ['coffee', 'kahve', 'drink']),
  icon('tea', 'food', ['tea', 'cay', 'çay', 'drink']),
  icon('cup', 'food', ['cup', 'drink', 'icecek', 'içecek', 'mug']),
  icon('cup-water', 'food', ['water', 'drink', 'su', 'hydrate'], 'powder'),
  icon('bottle-soda', 'food', ['soda', 'bottle', 'icecek', 'içecek']),
  icon('food', 'food', ['food', 'eat', 'yemek', 'meal', 'dinner']),
  icon('food-apple', 'food', ['apple', 'fruit', 'elma', 'meyve', 'healthy']),
  icon('food-variant', 'food', ['food', 'yemek', 'meal']),
  icon('silverware-fork-knife', 'food', ['eat', 'dinner', 'lunch', 'yemek', 'fork', 'restaurant']),
  icon('pizza', 'food', ['pizza']),
  icon('hamburger', 'food', ['burger', 'hamburger']),
  icon('cake', 'food', ['cake', 'pasta', 'dessert', 'birthday']),
  icon('ice-cream', 'food', ['ice cream', 'dondurma']),
  icon('cookie', 'food', ['cookie', 'kurabiye', 'snack']),
  icon('egg', 'food', ['egg', 'yumurta', 'breakfast']),
  icon('cheese', 'food', ['cheese', 'peynir']),
  icon('carrot', 'food', ['carrot', 'havuc', 'havuç', 'vegetable', 'sebze']),
  icon('pot-steam', 'food', ['cook', 'pot', 'yemek', 'pisir', 'pişir']),
  icon('beer', 'food', ['beer', 'bira', 'drink', 'alcohol']),
  icon('glass-wine', 'food', ['wine', 'sarap', 'şarap', 'drink']),
  icon('bowl', 'food', ['bowl', 'soup', 'corba', 'çorba']),
  icon('noodles', 'food', ['noodles', 'pasta', 'makarna']),

  icon('briefcase', 'work', ['work', 'office', 'is', 'iş', 'calisma', 'çalışma', 'job', 'bag'], 'lavender'),
  icon('briefcase-outline', 'work', ['work', 'office', 'is', 'iş']),
  icon('laptop', 'work', ['laptop', 'computer', 'bilgisayar', 'work', 'is', 'iş']),
  icon('desk', 'work', ['desk', 'masa', 'office']),
  icon('office-building', 'work', ['office', 'building', 'ofis', 'sirket', 'şirket']),
  icon('file-document', 'work', ['file', 'document', 'belge', 'dosya', 'paper']),
  icon('clipboard-check', 'work', ['clipboard', 'task', 'todo', 'gorev', 'görev']),
  icon('human-male-board', 'work', ['teach', 'board', 'meeting', 'sunum']),
  icon('printer', 'work', ['print', 'yazici', 'yazıcı']),
  icon('email', 'work', ['email', 'mail', 'eposta', 'e-posta']),
  icon('cellphone', 'work', ['phone', 'mobile', 'telefon', 'cep']),
  icon('wifi', 'work', ['wifi', 'internet', 'network']),
  icon('pencil', 'work', ['write', 'pencil', 'kalem', 'yaz']),
  icon('notebook', 'work', ['notebook', 'notes', 'defter', 'not']),
  icon('calendar-check', 'work', ['meeting', 'calendar', 'randevu', 'toplanti', 'toplantı']),

  icon('shopping', 'shopping', ['shopping', 'shop', 'buy', 'alisveris', 'alışveriş', 'bag'], 'pink'),
  icon('shopping-outline', 'shopping', ['shopping', 'alisveris', 'alışveriş']),
  icon('cart', 'shopping', ['cart', 'shopping', 'sepet', 'buy', 'alisveris', 'alışveriş']),
  icon('cart-outline', 'shopping', ['cart', 'sepet', 'shopping']),
  icon('basket', 'shopping', ['basket', 'market', 'sepet']),
  icon('bag-personal', 'shopping', ['bag', 'canta', 'çanta']),
  icon('gift', 'shopping', ['gift', 'present', 'hediye']),
  icon('cash', 'shopping', ['cash', 'money', 'para', 'odeme', 'ödeme'], 'butter'),
  icon('cash-multiple', 'shopping', ['money', 'cash', 'para', 'odeme', 'ödeme']),
  icon('wallet', 'shopping', ['wallet', 'money', 'cuzdan', 'cüzdan', 'para', 'odeme', 'ödeme', 'payment'], 'butter'),
  icon('credit-card', 'shopping', ['card', 'credit', 'kart', 'odeme', 'ödeme', 'bill']),
  icon('bank', 'shopping', ['bank', 'banka', 'money', 'para']),
  icon('tag', 'shopping', ['tag', 'sale', 'indirim', 'etiket']),
  icon('receipt', 'shopping', ['receipt', 'bill', 'fatura', 'fis', 'fiş', 'payment', 'odeme', 'ödeme'], 'butter'),
  icon('receipt-text', 'shopping', ['receipt', 'fatura', 'bill']),
  icon('store', 'shopping', ['store', 'shop', 'magaza', 'mağaza', 'market']),

  icon('account-heart', 'social', ['mom', 'dad', 'family', 'anne', 'baba', 'aile', 'love', 'person', 'call'], 'lavender'),
  icon('account-group', 'social', ['friends', 'group', 'people', 'arkadas', 'arkadaş', 'aile', 'family']),
  icon('account-multiple', 'social', ['people', 'friends', 'kisiler', 'kişiler']),
  icon('phone', 'social', ['call', 'phone', 'ara', 'telefon', 'arama'], 'powder'),
  icon('phone-outline', 'social', ['call', 'phone', 'ara', 'telefon']),
  icon('phone-in-talk', 'social', ['call', 'talk', 'ara', 'telefon']),
  icon('message', 'social', ['message', 'text', 'sms', 'mesaj', 'chat']),
  icon('message-outline', 'social', ['message', 'mesaj', 'chat']),
  icon('chat', 'social', ['chat', 'sohbet', 'message']),
  icon('hand-wave', 'social', ['hello', 'wave', 'selam', 'hi']),
  icon('human-greeting', 'social', ['hello', 'meet', 'selam']),
  icon('party-popper', 'social', ['party', 'celebrate', 'parti', 'kutlama']),
  icon('cake-variant', 'social', ['birthday', 'dogum', 'doğum', 'party']),
  icon('baby-carriage', 'social', ['baby', 'bebek', 'stroller']),
  icon('hand-heart', 'social', ['care', 'love', 'help', 'sevgi']),
  icon('video', 'social', ['video', 'call', 'zoom', 'gorusme', 'görüşme']),
  icon('camera', 'social', ['camera', 'photo', 'kamera', 'foto']),

  icon('car', 'travel', ['car', 'drive', 'araba', 'surus', 'sürüş']),
  icon('airplane', 'travel', ['plane', 'flight', 'ucak', 'uçak', 'travel', 'seyahat']),
  icon('train', 'travel', ['train', 'tren']),
  icon('bus', 'travel', ['bus', 'otobus', 'otobüs']),
  icon('subway', 'travel', ['metro', 'subway', 'transit']),
  icon('map-marker', 'travel', ['map', 'location', 'konum', 'pin', 'yer']),
  icon('bag-suitcase', 'travel', ['suitcase', 'luggage', 'valiz', 'bavul', 'travel']),
  icon('beach', 'travel', ['beach', 'plaj', 'tatil', 'vacation']),
  icon('passport', 'travel', ['passport', 'pasaport', 'travel']),
  icon('compass', 'travel', ['compass', 'pusula', 'explore']),
  icon('gas-station', 'travel', ['gas', 'fuel', 'benzin', 'petrol']),
  icon('ticket', 'travel', ['ticket', 'bilet']),
  icon('ferry', 'travel', ['ferry', 'feribot', 'boat']),

  icon('sprout', 'nature', ['plant', 'plants', 'flower', 'bitki', 'cicek', 'çiçek', 'sulamak', 'water plants', 'leaf'], 'sage'),
  icon('flower', 'nature', ['flower', 'cicek', 'çiçek', 'plant', 'bitki'], 'sage'),
  icon('flower-tulip', 'nature', ['flower', 'tulip', 'cicek', 'çiçek']),
  icon('watering-can', 'nature', ['water plants', 'watering', 'sulamak', 'sulama', 'plant', 'bitki'], 'powder'),
  icon('leaf', 'nature', ['leaf', 'plant', 'yaprak', 'bitki', 'nature'], 'sage'),
  icon('tree', 'nature', ['tree', 'agac', 'ağaç', 'nature']),
  icon('water', 'nature', ['water', 'su', 'hydrate', 'plant'], 'powder'),
  icon('cat', 'nature', ['cat', 'kedi', 'pet', 'evcil', 'animal'], 'pink'),
  icon('dog', 'nature', ['dog', 'kopek', 'köpek', 'pet', 'evcil', 'animal'], 'pink'),
  icon('dog-side', 'nature', ['dog', 'kopek', 'köpek', 'pet']),
  icon('paw', 'nature', ['paw', 'pet', 'evcil hayvan', 'animal', 'patı', 'pati', 'kedi', 'kopek', 'köpek'], 'pink'),
  icon('bird', 'nature', ['bird', 'kus', 'kuş', 'pet']),
  icon('fish', 'nature', ['fish', 'balik', 'balık', 'pet']),
  icon('rabbit', 'nature', ['rabbit', 'tavsan', 'tavşan', 'pet']),
  icon('bee', 'nature', ['bee', 'ari', 'arı']),
  icon('cloud', 'nature', ['cloud', 'bulut', 'weather'], 'powder'),
  icon('weather-sunny', 'nature', ['sun', 'sunny', 'gunes', 'güneş', 'weather'], 'butter'),
  icon('cactus', 'nature', ['cactus', 'kaktus', 'kaktüs', 'plant']),
  icon('teddy-bear', 'nature', ['teddy', 'toy', 'oyuncak', 'bear']),

  icon('bell', 'reminders', ['bell', 'remind', 'hatirlat', 'hatırlat', 'notification', 'alarm']),
  icon('bell-outline', 'reminders', ['bell', 'remind', 'hatirlatma', 'hatırlatma']),
  icon('calendar', 'reminders', ['calendar', 'date', 'takvim', 'randevu', 'schedule']),
  icon('calendar-outline', 'reminders', ['calendar', 'takvim']),
  icon('clock', 'reminders', ['clock', 'time', 'saat', 'timer']),
  icon('clock-outline', 'reminders', ['clock', 'time', 'saat']),
  icon('alarm', 'reminders', ['alarm', 'wake', 'uyan', 'clock'], 'butter'),
  icon('timer', 'reminders', ['timer', 'countdown', 'sure', 'süre']),
  icon('checkbox-marked-circle', 'reminders', ['check', 'todo', 'done', 'tamam', 'gorev', 'görev']),
  icon('bookmark', 'reminders', ['bookmark', 'save', 'kaydet', 'yer imi']),
  icon('star', 'reminders', ['star', 'favorite', 'yildiz', 'yıldız']),
  icon('check-circle', 'reminders', ['check', 'done', 'ok', 'tamam', 'onay']),
  icon('note-text', 'reminders', ['note', 'notes', 'not', 'memo']),
  icon('lightbulb-outline', 'reminders', ['idea', 'fikir', 'tip']),

  icon('heart', 'other', ['heart', 'love', 'kalp', 'like', 'health'], 'pink'),
  icon('heart-outline', 'other', ['heart', 'kalp']),
  icon('circle', 'other', ['circle', 'dot', 'generic', 'diger', 'diğer']),
  icon('circle-outline', 'other', ['circle', 'outline']),
  icon('plus-circle', 'other', ['plus', 'add', 'ekle', 'new']),
  icon('star-outline', 'other', ['star', 'yildiz', 'yıldız']),
  icon('bookmark-outline', 'other', ['bookmark']),
  icon('music', 'other', ['music', 'muzik', 'müzik', 'song']),
  icon('headphones', 'other', ['headphones', 'listen', 'kulaklik', 'kulaklık']),
  icon('gamepad-variant', 'other', ['game', 'oyun', 'play']),
  icon('television', 'other', ['tv', 'television', 'televizyon', 'watch']),
  icon('movie-open', 'other', ['movie', 'film', 'cinema']),
  icon('hammer', 'other', ['hammer', 'fix', 'tamir', 'tool', 'diy']),
  icon('wrench', 'other', ['wrench', 'repair', 'tamir', 'tool']),
  icon('recycle', 'other', ['recycle', 'geri donusum', 'geri dönüşüm', 'trash']),
  icon('umbrella', 'other', ['umbrella', 'semsiye', 'şemsiye', 'rain']),
  icon('book', 'other', ['book', 'read', 'reading', 'kitap', 'okumak', 'okuma'], 'butter'),
  icon('book-open-variant', 'other', ['book', 'read', 'kitap', 'okumak'], 'butter'),
  icon('sleep', 'other', ['sleep', 'uyku', 'rest', 'bed'], 'lavender'),
  icon('spray', 'other', ['spray', 'clean', 'temizlik']),
];

export const ICON_BY_NAME: ReadonlyMap<string, CatalogIcon> = new Map(
  ICON_CATALOG.map((item) => [item.name, item]),
);

export const ICONS_BY_CATEGORY: ReadonlyMap<IconCategory, readonly CatalogIcon[]> = ICON_CATALOG.reduce(
  (map, item) => {
    const list = map.get(item.category);
    if (list) {
      (list as CatalogIcon[]).push(item);
    } else {
      map.set(item.category, [item]);
    }
    return map;
  },
  new Map<IconCategory, CatalogIcon[]>(),
);

export function getDefaultIconColor(iconName: string): ActivityColor {
  const resolved = ICON_BY_NAME.get(getIllustrationCounterpart(iconName) ?? iconName);
  if (resolved) {
    return resolved.defaultColor;
  }
  let hash = 0;
  for (let index = 0; index < iconName.length; index += 1) {
    hash = (hash + iconName.charCodeAt(index)) % 5;
  }
  return ACTIVITY_COLORS[hash] ?? 'lavender';
}
