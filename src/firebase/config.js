import { initializeApp, getApps, getApp } from "firebase/app";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from "firebase/auth";
import { 
  getFirestore, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection 
} from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAwt7UcpjXpLGxbjXrxElIqA_sVdrHnj0I",
  authDomain: "water-525f7.firebaseapp.com",
  projectId: "water-525f7",
  storageBucket: "water-525f7.firebasestorage.app",
  messagingSenderId: "331475764214",
  appId: "1:331475764214:web:2690a88590db2c653f7dd7",
  measurementId: "G-E7K0G4M5BG"
};

// Initialize Firebase App (prevents duplicate initialization in Next.js dev hot reload)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Initialize Technician App and Auth (for persistent separated technician session)
const techApp = getApps().find(a => a.name === "technician") || initializeApp(firebaseConfig, "technician");
const techAuth = getAuth(techApp);
const techDb = getFirestore(techApp);

// Initialize Temp Login App and Auth (for isolated role check during sign in)
const tempApp = getApps().find(a => a.name === "tempLogin") || initializeApp(firebaseConfig, "tempLogin");
const tempAuth = getAuth(tempApp);
const tempDb = getFirestore(tempApp);

export { 
  app, 
  auth, 
  db, 
  storage,
  techAuth,
  techDb,
  tempAuth,
  tempDb,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection
};
