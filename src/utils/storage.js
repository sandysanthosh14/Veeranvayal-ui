const STORAGE_KEY = 'veeranvayal_data_v2';

export function loadStore(createSeedFn) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Fall back to fresh seed data if storage is unreadable
  }

  const seed = createSeedFn();
  saveStore(seed);
  return seed;
}

export function saveStore(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return { ok: true };
  } catch (err) {
    const isQuota =
      err?.name === 'QuotaExceededError' ||
      err?.code === 22 ||
      err?.code === 1014 ||
      String(err?.message || '').toLowerCase().includes('quota');

    if (isQuota) {
      return {
        ok: false,
        error:
          'இடம் இல்லை. சில படங்களை நீக்கவும் / No space left. Please delete some photos.',
      };
    }
    return {
      ok: false,
      error: 'சேமிக்க முடியவில்லை / Could not save changes in this browser.',
    };
  }
}

export function resetStore(createSeedFn) {
  const seed = createSeedFn();
  const res = saveStore(seed);
  return { ...res, data: seed };
}
