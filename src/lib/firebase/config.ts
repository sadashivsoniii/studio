
import { initializeApp, getApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  "projectId": "neighborly-aip5i",
  "appId": "1:322851174671:web:47032f0cc7880a1319667a",
  "apiKey": "AIzaSyBlyrdkJ5-S2WIbFeQmPisZ8Go-u6z4iPw",
  "authDomain": "neighborly-aip5i.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "322851174671",
  "storageBucket": "neighborly-aip5i.appspot.com",
};

// Initialize Firebase
let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

export const firebaseApp = app;
export const db = getFirestore(app);
