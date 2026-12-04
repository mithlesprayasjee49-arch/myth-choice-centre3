import React, { createContext, useContext, useEffect, useState } from 'react';
import { useServices } from './store.jsx';

const C = createContext(null);
export const useCart = () => useContext(C);

export function CartProvider({ children }) {
  const { services } = useServices();
  const [raw, setRaw] = useState(() => { try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch { return []; } });
  useEffect(() => { try { localStorage.setItem('cart', JSON.stringify(raw)); } catch { /* ignore */ } }, [raw]);

  // always use current prices from services.js
  const items = raw.map((r) => ({ service: services.find((s) => s.id === r.id), qty: r.qty })).filter((i) => i.service);
  const add = (service) => setRaw((p) => p.some((i) => i.id === service.id)
    ? p.map((i) => (i.id === service.id ? { ...i, qty: Math.min(i.qty + 1, 500) } : i))
    : [...p, { id: service.id, qty: 1 }]);
  const setQty = (id, qty) => setRaw((p) => (qty < 1 ? p.filter((i) => i.id !== id) : p.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, 500) } : i))));
  const clear = () => setRaw([]);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * i.service.price, 0);
  return <C.Provider value={{ items, add, setQty, clear, count, total }}>{children}</C.Provider>;
}
