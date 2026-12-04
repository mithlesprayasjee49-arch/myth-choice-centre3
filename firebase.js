import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBbOQvd1MWaCISRzPIAbPdX_mFuHxOxgRU",
  authDomain: "myth-choice-centre.firebaseapp.com",
  projectId: "myth-choice-centre",
  storageBucket: "myth-choice-centre.firebasestorage.app",
  messagingSenderId: "980814186066",
  appId: "1:980814186066:web:8a82432c420a09eeabc18b",
  measurementId: "G-K5PMSYE9RK"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
