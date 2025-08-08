import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB7v1p-uj69sykLqfZ257kaw8FX4EVWpQc",
  authDomain: "reactapp-auth-a5d5d.firebaseapp.com",
  projectId: "reactapp-auth-a5d5d",
  storageBucket: "reactapp-auth-a5d5d.firebasestorage.app",
  messagingSenderId: "778499541528",
  appId: "1:778499541528:web:e604171e04320e5ab0d16d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


export { auth , db };