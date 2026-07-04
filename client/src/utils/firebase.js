
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interview-cc44e.firebaseapp.com",
  projectId: "interview-cc44e",
  storageBucket: "interview-cc44e.firebasestorage.app",
  messagingSenderId: "556092480070",
  appId: "1:556092480070:web:9368064b54fa2396710847"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}