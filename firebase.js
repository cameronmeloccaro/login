// firebase.js
import { initializeApp, getApps, getApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
  getAuth,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";  // 👈 add this


const firebaseConfig = {
  apiKey: "AIzaSyB3yHhyo7_63hbh0tws7JxYVzgSN4GtXCk",
  authDomain: "login-49d7e.firebaseapp.com",
  projectId: "login-49d7e",
  storageBucket: "login-49d7e.firebasestorage.app",
  messagingSenderId: "798922794536",
  appId: "1:798922794536:web:be1159948a7e5172e8371d",
  measurementId: "G-8B9CH0W424",
};

// ✅ Only initialize the app once
let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

// ✅ Only initialize Auth once, with AsyncStorage persistence
let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (e) {
  // If it's already initialized (e.g. Fast Refresh), just reuse the existing one
  if (e.code === "auth/already-initialized") {
    auth = getAuth(app);
  } else {
    throw e;
  }
}
const db = getFirestore(app);

export { app, auth, db };
