
import { initializeApp, getApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Hardcoded Firebase configuration to definitively resolve initialization errors.
const firebaseConfig = {
  apiKey: "AIzaSyBlyrdkJ5-S2WIbFeQmPisZ8Go-u6z4iPw",
  authDomain: "neighborly-aip5i.firebaseapp.com",
  projectId: "neighborly-aip5i",
  storageBucket: "neighborly-aip5i.appspot.com",
  messagingSenderId: "322851174671",
  appId: "1:322851174671:web:47032f0cc7880a1319667a"
};

// Initialize Firebase
const app: FirebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const firebaseApp = app;
export const db = getFirestore(app);
