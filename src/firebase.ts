import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDlqEahhTana19t5A5418UwtwnCxFWoHu0",
  authDomain: "app-agenda-nathalia.firebaseapp.com",
  projectId: "app-agenda-nathalia",
  storageBucket: "app-agenda-nathalia.firebasestorage.app",
  messagingSenderId: "613559833746",
  appId: "1:613559833746:web:00aa8a90f65ab38af4c24b",
  measurementId: "G-D8DLNCRFT1"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;
