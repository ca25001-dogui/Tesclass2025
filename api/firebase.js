import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDcXEg9uAtAg2qkOMkTR2nkTkPjPUBFRqU",
  authDomain: "appserviya-53f4e.firebaseapp.com",
  projectId: "appserviya-53f4e",
  storageBucket: "appserviya-53f4e.firebasestorage.app",
  messagingSenderId: "154842549723",
  appId: "1:154842549723:web:435ade9df6cd599aadebfe"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Inicializar y exportar servicios
export const auth = getAuth(app);  // autenticar
export const db = getFirestore(app); // base de datos
export const storage = getStorage(app); // archivos
export { app };