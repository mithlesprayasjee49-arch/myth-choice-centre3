import React, { createContext, useContext, useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';
import { services as fallback } from './services';

const S = createContext({ services: fallback });
export const useServices = () => useContext(S);

// Admin panel se add/edit kiye gaye items yahan se customer site par aate hain.
// Firestore me kuch na ho to services.js wali default list dikhti hai.
export function ServicesProvider({ children }) {
  const [list, setList] = useState(fallback);

  useEffect(() => onSnapshot(
    collection(db, 'services'),
    (snap) => {
      if (snap.empty) { setList(fallback); return; }
      const arr = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((s) => s.active !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      setList(arr);
    },
    () => setList(fallback)
  ), []);

  return <S.Provider value={{ services: list }}>{children}</S.Provider>;
}
