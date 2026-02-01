import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCqHxtIAm51gVLYDzjcjAJdQhW2P4MmacU",
  authDomain: "final-exam-fced9.firebaseapp.com",
  projectId: "final-exam-fced9",
  storageBucket: "final-exam-fced9.firebasestorage.app",
  messagingSenderId: "738192639028",
  appId: "1:738192639028:web:1d03baf3d1412099fcf661",
  measurementId: "G-VCDES5Z0ED"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;