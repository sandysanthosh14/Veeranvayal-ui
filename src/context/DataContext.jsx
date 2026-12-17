import { createContext, useContext, useState, useCallback, useRef } from 'react';
import { loadStore, saveStore, resetStore } from '../utils/storage';
import { createSeedData } from '../data/seed';

const DataContext = createContext(null);

function makeId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function DataProvider({ children }) {
  const [data, setData] = useState(() => loadStore(createSeedData));
  const [notice, setNotice] = useState(null);
  const timerRef = useRef(null);

  const showNotice = useCallback((message, type = 'success') => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setNotice({ message, type });
    timerRef.current = setTimeout(() => {
      setNotice(null);
    }, 4000);
  }, []);

  const dismissNotice = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setNotice(null);
  }, []);

  const commit = useCallback(
    (nextData, successMsg = 'சேமிக்கப்பட்டது ✔ / Saved') => {
      const res = saveStore(nextData);
      if (!res.ok) {
        showNotice(res.error, 'error');
        return res;
      }
      setData(nextData);
      if (successMsg) {
        showNotice(successMsg, 'success');
      }
      return { ok: true };
    },
    [showNotice]
  );

  const updateVillageInfo = useCallback(
    (patch) => {
      const nextData = {
        ...data,
        villageInfo: { ...data.villageInfo, ...patch },
      };
      return commit(nextData);
    },
    [data, commit]
  );

  const addItem = useCallback(
    (collection, item, prefix = 'item') => {
      const newItem = { ...item, id: item.id || makeId(prefix) };
      const nextList = [newItem, ...(data[collection] || [])];
      const nextData = { ...data, [collection]: nextList };
      return commit(nextData);
    },
    [data, commit]
  );

  const updateItem = useCallback(
    (collection, id, patch) => {
      const nextList = (data[collection] || []).map((row) =>
        row.id === id ? { ...row, ...patch, id } : row
      );
      const nextData = { ...data, [collection]: nextList };
      return commit(nextData);
    },
    [data, commit]
  );

  const deleteItem = useCallback(
    (collection, id, msg = 'நீக்கப்பட்டது ✔ / Deleted') => {
      const nextList = (data[collection] || []).filter((row) => row.id !== id);
      const nextData = { ...data, [collection]: nextList };
      return commit(nextData, msg);
    },
    [data, commit]
  );

  const deleteTempleCascade = useCallback(
    (templeId) => {
      const nextData = {
        ...data,
        temples: (data.temples || []).filter((t) => t.id !== templeId),
        festivals: (data.festivals || []).filter((f) => f.templeId !== templeId),
        templeEntries: (data.templeEntries || []).filter((e) => e.templeId !== templeId),
      };
      return commit(nextData, 'கோவில் மற்றும் அதன் கணக்குகள் நீக்கப்பட்டன / Temple and its accounts deleted');
    },
    [data, commit]
  );

  const deleteFestivalCascade = useCallback(
    (festivalId) => {
      const nextData = {
        ...data,
        festivals: (data.festivals || []).filter((f) => f.id !== festivalId),
        templeEntries: (data.templeEntries || []).filter((e) => e.festivalId !== festivalId),
      };
      return commit(nextData, 'திருவிழா மற்றும் அதன் கணக்குகள் நீக்கப்பட்டன / Festival and its accounts deleted');
    },
    [data, commit]
  );

  const resetDemoData = useCallback(() => {
    const res = resetStore(createSeedData);
    if (res.ok) {
      setData(res.data);
      showNotice('மாதிரி தகவல்கள் மீட்டமைக்கப்பட்டன ✔ / Demo data reset');
    } else {
      showNotice(res.error, 'error');
    }
    return res;
  }, [showNotice]);

  return (
    <DataContext.Provider
      value={{
        data,
        notice,
        showNotice,
        dismissNotice,
        updateVillageInfo,
        addItem,
        updateItem,
        deleteItem,
        deleteTempleCascade,
        deleteFestivalCascade,
        resetDemoData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useData must be used within DataProvider');
  }
  return ctx;
}
