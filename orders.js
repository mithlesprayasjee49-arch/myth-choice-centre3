const K = 'myth-orders';
export const getSavedIds = () => { try { return JSON.parse(localStorage.getItem(K) || '[]'); } catch { return []; } };
export const saveOrderId = (id) => {
  try { localStorage.setItem(K, JSON.stringify([id, ...getSavedIds()].slice(0, 20))); } catch { /* ignore */ }
};
