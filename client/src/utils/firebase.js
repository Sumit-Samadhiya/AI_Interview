
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
//   authDomain: "interviewiq-ba6ba.firebaseapp.com",
//   projectId: "interviewiq-ba6ba",
//   storageBucket: "interviewiq-ba6ba.firebasestorage.app",
//   messagingSenderId: "862159592601",
//   appId: "1:76068004022:web:17f984a2bb0e5d2f0e0617"
// };


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "aiinterview-a8a37.firebaseapp.com",
  projectId: "aiinterview-a8a37",
  storageBucket: "aiinterview-a8a37.firebasestorage.app",
  messagingSenderId: "76068004022",
  appId: "1:76068004022:web:17f984a2bb0e5d2f0e0617"
};
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}