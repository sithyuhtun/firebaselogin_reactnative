import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyABcdDvV-_rA0XK1_PvltXU3AaZL4rGlzU",
  authDomain: "fir-login-d365a.firebaseapp.com",
  projectId: "fir-login-d365a",
  storageBucket: "fir-login-d365a.firebasestorage.app",
  messagingSenderId: "166368139556",
  appId: "1:166368139556:android:02f40ad1801adaee333bb1",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
