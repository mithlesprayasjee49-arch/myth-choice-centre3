# MYTH CHOICE CENTRE

Customer site + Admin panel (`/admin`) + installable PWA. React + Vite + Firebase, deploy on Vercel.

## Run
```
npm install
npm run dev
npm run build
```

## Setup checklist
1. UPI ID: site deploy hone ke baad `/admin` me login karke "Shop Settings" me UPI ID daalo aur Save dabao. Code badalne ki zaroorat nahi, kabhi bhi badal sakte ho. (`src/config.js` ki UPI_ID sirf backup hai.)
2. Firebase Console -> Firestore -> Rules me `firestore.rules` ka content paste karke Publish karo.
3. Firebase Auth me admin email/password user bana ke rakho.
4. Firebase Console -> Storage -> Get started, phir Rules me `storage.rules` ka content paste karke Publish karo.
   (Naye Firebase projects me Storage ke liye Blaze plan zaroori ho sakta hai. Free quota milta hai, par card lagta hai.
   Storage na ho to bhi order ho jata hai; sirf file upload fail hoti hai aur customer ko WhatsApp par file bhejne ko kaha jata hai.)
5. GitHub pe push -> Vercel auto-deploy.

## Android APK (Capacitor)
```
npm i @capacitor/core @capacitor/cli @capacitor/android
npx cap init "MYTH CHOICE CENTRE" com.myth.choicecentre --web-dir=dist
npm run build && npx cap add android && npx cap sync
npx cap open android   # Android Studio -> Build APK
```

## Cart aur Order Tracking
- Services par "Add to Cart" se kai services ek saath order hoti hain (header me 🛒).
- Order ke baad customer ko **Order ID** milta hai. `/track` page par ID daalke ya isi phone me pehle kiye orders se status dekh sakta hai.
- Firestore rules update karke dobara Publish karna zaroori hai (`firestore.rules`).

## Automatic Printing (shop PC par)
Folder: `print-bridge/`. Ye sirf shop ke computer par chalta hai (Vercel par nahi).
1. Firebase Console -> Project settings -> Service accounts -> "Generate new private key". File ko `print-bridge/serviceAccountKey.json` naam se rakho. **Ise kabhi GitHub par mat daalo.**
2. Shop PC par Node.js install karo, phir:
```
cd print-bridge
npm install
npm start
```
3. Jo order ke naam me "print" ho (Photo Printing, Document Printing), file ho, aur payment Verified / COD / Pay at Shop ho, uski files default printer par apne aap print hongi. Printer badalna ho to `PRINTER_NAME` set karo (`print-bridge/.env.example` dekho).
