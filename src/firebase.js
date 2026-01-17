import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "API_KEY",
  authDomain: "care-connect.firebaseapp.com",
  projectId: "care-connect",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID",
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);
