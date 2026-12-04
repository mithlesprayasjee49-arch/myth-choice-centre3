import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';

import { auth } from './firebase.js';
import { ADMIN_EMAIL } from './config.js';
import Header from './components/Header';
import Services from './components/Services';
import Footer from './components/Footer';
import Admin from './components/Admin';
import AdminLogin from './components/AdminLogin';
import Track from './components/Track';
import Cart from './components/Cart';


function App() {
  const isAdmin = window.location.pathname === '/admin' || window.location.pathname === '/admin/login';

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (isAdmin) {
    if (loading) {
      return <p>Loading Admin...</p>;
    }

    const isAuthorized =
      user?.email?.toLowerCase() === ADMIN_EMAIL;

    if (isAuthorized) {
      return <Admin />;
    }

    return <AdminLogin />;
  }

  return (
    <>
      <Header />
      <main>
        {window.location.pathname === '/track' ? <Track /> : <Services />}
      </main>
      <Footer />
      <Cart />
    </>
  );
}

export default App;
