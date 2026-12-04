import React, { createContext, useContext, useEffect, useState } from 'react';

const T = {
  en: {
    tagline: 'Your Digital Service Partner ✨', home: '🏠 Home', all: '📋 All Services',
    contact: '📞 Contact', admin: '🔐 Admin', searchPh: 'Search services...', search: 'Search',
    welcome: 'WELCOME TO MYTH', bannerTitle: 'All Your Digital Services At One Place!',
    bannerSub: 'Fast, Easy & Reliable Services', explore: 'EXPLORE OUR SERVICES',
    need: 'What do you need today?', services: 'Services', find: 'Search your service...',
    from: 'Starting from', order: 'Order Now', label: 'MYTH DIGITAL SERVICE',
    none: 'No service found', tryOther: 'Try searching with another name.',
    place: 'Place Your Order', fill: 'Fill in your details to continue', selected: 'SELECTED SERVICE',
    name: 'Customer Name', namePh: 'Enter your full name', mobile: 'Mobile Number',
    mobilePh: '10-digit mobile number', details: 'Order Details', detailsPh: 'Tell us your requirements...',
    pay: 'Payment Method', upi: 'UPI', cod: 'Cash on Delivery', shop: 'Pay at Shop',
    upiNote: 'Pay on this UPI ID and send the screenshot on WhatsApp. We confirm after verifying.',
    total: 'Total Service Price', confirm: 'Confirm Order →', sending: 'Submitting Order...',
    cancel: 'Cancel', secure: '🔒 Your order details are submitted securely.',
    badMobile: 'Please enter a valid 10-digit mobile number.',
    files: 'Upload Documents / Photos (optional)', filesHint: 'Up to 5 files (image or PDF), max 5 MB each.',
    tooBig: 'Each file must be under 5 MB.',
    cart: 'Your Cart', cartEmpty: 'Your cart is empty.', checkout: 'Checkout →', clearCart: 'Clear Cart', addCart: 'Add to Cart',
    track: '📦 Track Order', trackTitle: 'Track Your Order', trackPh: 'Enter Order ID', trackBtn: 'Track',
    notFound: 'Order not found. Check the ID.', noOrders: 'No orders yet.', upFail: 'Files could not be uploaded. Please send them on WhatsApp.',
    ok: 'Your order has been submitted successfully!', fail: 'Order failed. Please try again.'
  },
  hi: {
    tagline: 'आपका डिजिटल सर्विस पार्टनर ✨', home: '🏠 होम', all: '📋 सभी सेवाएँ',
    contact: '📞 संपर्क', admin: '🔐 एडमिन', searchPh: 'सेवा खोजें...', search: 'खोजें',
    welcome: 'MYTH में आपका स्वागत है', bannerTitle: 'आपकी सभी डिजिटल सेवाएँ, एक ही जगह!',
    bannerSub: 'तेज़, आसान और भरोसेमंद सेवाएँ', explore: 'हमारी सेवाएँ देखें',
    need: 'आज आपको क्या चाहिए?', services: 'सेवाएँ', find: 'अपनी सेवा खोजें...',
    from: 'शुरुआती कीमत', order: 'ऑर्डर करें', label: 'MYTH डिजिटल सेवा',
    none: 'कोई सेवा नहीं मिली', tryOther: 'किसी दूसरे नाम से खोजें।',
    place: 'अपना ऑर्डर दें', fill: 'आगे बढ़ने के लिए जानकारी भरें', selected: 'चुनी हुई सेवा',
    name: 'ग्राहक का नाम', namePh: 'अपना पूरा नाम लिखें', mobile: 'मोबाइल नंबर',
    mobilePh: '10 अंकों का मोबाइल नंबर', details: 'ऑर्डर की जानकारी', detailsPh: 'अपनी ज़रूरत बताइए...',
    pay: 'पेमेंट का तरीका', upi: 'UPI', cod: 'कैश ऑन डिलीवरी', shop: 'दुकान पर भुगतान',
    upiNote: 'इस UPI ID पर पेमेंट करके स्क्रीनशॉट WhatsApp पर भेजें। जाँच के बाद हम पुष्टि करेंगे।',
    total: 'कुल सेवा शुल्क', confirm: 'ऑर्डर पक्का करें →', sending: 'ऑर्डर भेजा जा रहा है...',
    cancel: 'रद्द करें', secure: '🔒 आपकी जानकारी सुरक्षित रूप से भेजी जाती है।',
    badMobile: 'कृपया सही 10 अंकों का मोबाइल नंबर डालें।',
    files: 'डॉक्यूमेंट / फोटो अपलोड करें (वैकल्पिक)', filesHint: 'अधिकतम 5 फ़ाइलें (इमेज या PDF), हर एक 5 MB तक।',
    tooBig: 'हर फ़ाइल 5 MB से छोटी होनी चाहिए।',
    cart: 'आपका कार्ट', cartEmpty: 'आपका कार्ट खाली है।', checkout: 'चेकआउट →', clearCart: 'कार्ट खाली करें', addCart: 'कार्ट में जोड़ें',
    track: '📦 ऑर्डर ट्रैक करें', trackTitle: 'अपना ऑर्डर ट्रैक करें', trackPh: 'ऑर्डर ID लिखें', trackBtn: 'ट्रैक करें',
    notFound: 'ऑर्डर नहीं मिला। ID जाँचें।', noOrders: 'अभी कोई ऑर्डर नहीं।', upFail: 'फ़ाइलें अपलोड नहीं हो सकीं। कृपया WhatsApp पर भेज दें।',
    ok: 'आपका ऑर्डर सफलतापूर्वक भेज दिया गया है!', fail: 'ऑर्डर नहीं हो सका। दोबारा कोशिश करें।'
  }
};

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const read = (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } };

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => read('lang', 'en'));
  const [theme, setTheme] = useState(() => read('theme', 'light'));

  useEffect(() => { write('lang', lang); document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    write('theme', theme);
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0b1020' : '#111827');
  }, [theme]);

  const t = (k) => T[lang][k] ?? T.en[k] ?? k;
  return <Ctx.Provider value={{ lang, setLang, theme, setTheme, t }}>{children}</Ctx.Provider>;
}
