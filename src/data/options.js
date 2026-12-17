export const INCOME_CATEGORIES = [
  { value: 'Family Tax', ta: 'குடும்ப வரி', en: 'Family Tax' },
  { value: 'Donations', ta: 'நன்கொடை', en: 'Donations' },
  { value: 'Lease Income', ta: 'குத்தகை வருமானம்', en: 'Lease Income' },
  { value: 'Temple Income', ta: 'கோவில் வரவு', en: 'Temple Income' },
  { value: 'Other Income', ta: 'பிற வரவு', en: 'Other Income' },
];

export const EXPENSE_CATEGORIES = [
  { value: 'Drinking Water', ta: 'குடிநீர்', en: 'Drinking Water' },
  { value: 'Street Lights', ta: 'தெரு விளக்கு', en: 'Street Lights' },
  { value: 'Road Maintenance', ta: 'சாலை பராமரிப்பு', en: 'Road Maintenance' },
  { value: 'Temple Expenses', ta: 'கோவில் செலவு', en: 'Temple Expenses' },
  { value: 'Festival Expenses', ta: 'திருவிழா செலவு', en: 'Festival Expenses' },
  { value: 'Public Works', ta: 'பொதுப் பணிகள்', en: 'Public Works' },
  { value: 'Other Expenses', ta: 'பிற செலவு', en: 'Other Expenses' },
];

export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

export function getCategoryLabel(value) {
  const found = ALL_CATEGORIES.find((c) => c.value === value);
  return found ? `${found.ta} / ${found.en}` : value;
}

export const COMMITTEE_POSITIONS = [
  { value: 'President', ta: 'தலைவர்', en: 'President', order: 1 },
  { value: 'Vice President', ta: 'துணைத் தலைவர்', en: 'Vice President', order: 2 },
  { value: 'Secretary', ta: 'செயலாளர்', en: 'Secretary', order: 3 },
  { value: 'Treasurer', ta: 'பொருளாளர்', en: 'Treasurer', order: 4 },
  { value: 'Member', ta: 'உறுப்பினர்', en: 'Member', order: 5 },
];

export function getPositionLabel(value) {
  const found = COMMITTEE_POSITIONS.find((p) => p.value === value);
  return found ? `${found.ta} / ${found.en}` : value;
}

export function getPositionOrder(value) {
  const found = COMMITTEE_POSITIONS.find((p) => p.value === value);
  return found ? found.order : 99;
}

export const NOTICE_TYPES = [
  { value: 'Festival', ta: 'திருவிழா', en: 'Festival' },
  { value: 'Meeting', ta: 'கூட்டம்', en: 'Meeting' },
  { value: 'Tax Reminder', ta: 'வரி நினைவூட்டல்', en: 'Tax Reminder' },
  { value: 'Village News', ta: 'ஊர் செய்தி', en: 'Village News' },
];

export function getNoticeTypeLabel(value) {
  const found = NOTICE_TYPES.find((t) => t.value === value);
  return found ? `${found.ta} / ${found.en}` : value;
}

export const PHOTO_CATEGORIES = [
  { value: 'Village', ta: 'கிராமம்', en: 'Village' },
  { value: 'Temple', ta: 'கோவில்', en: 'Temple' },
  { value: 'Festival', ta: 'திருவிழா', en: 'Festival' },
  { value: 'Development', ta: 'வளர்ச்சிப் பணி', en: 'Development' },
];

export function getPhotoCategoryLabel(value) {
  const found = PHOTO_CATEGORIES.find((c) => c.value === value);
  return found ? `${found.ta} / ${found.en}` : value;
}

export const PLACE_TYPES = [
  { value: 'Temple', ta: 'கோவில்', en: 'Temple' },
  { value: 'Pond', ta: 'குளம்', en: 'Pond' },
  { value: 'School', ta: 'பள்ளி', en: 'School' },
  { value: 'Community Hall', ta: 'சமுதாய கூடம்', en: 'Community Hall' },
  { value: 'Shops', ta: 'கடைகள்', en: 'Shops' },
  { value: 'Public Land', ta: 'பொது நிலம்', en: 'Public Land' },
  { value: 'Other', ta: 'பிற இடம்', en: 'Other' },
];

export function getPlaceTypeLabel(value) {
  const found = PLACE_TYPES.find((p) => p.value === value);
  return found ? `${found.ta} / ${found.en}` : value;
}
