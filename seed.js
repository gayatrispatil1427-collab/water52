const { initializeApp } = require("firebase/app");
const { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } = require("firebase/auth");
const { getFirestore, doc, setDoc, collection } = require("firebase/firestore");

const firebaseConfig = {
  apiKey: "AIzaSyAwt7UcpjXpLGxbjXrxElIqA_sVdrHnj0I",
  authDomain: "water-525f7.firebaseapp.com",
  projectId: "water-525f7",
  storageBucket: "water-525f7.firebasestorage.app",
  messagingSenderId: "331475764214",
  appId: "1:331475764214:web:2690a88590db2c653f7dd7"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

async function main() {
  console.log("Seeding test accounts...");

  // 1. Create Admin Account in Firebase Auth
  try {
    const adminCred = await createUserWithEmailAndPassword(auth, "admin@nexapure.com", "password123");
    console.log("Admin auth account created successfully:", adminCred.user.email);
  } catch (err) {
    if (err.code === "auth/email-already-in-use") {
      console.log("Admin auth account already exists.");
    } else {
      throw err;
    }
  }

  // 2. Create Technician Account in Firebase Auth
  try {
    const techCred = await createUserWithEmailAndPassword(auth, "tech@nexapure.com", "password123");
    console.log("Technician auth account created successfully:", techCred.user.email);
  } catch (err) {
    if (err.code === "auth/email-already-in-use") {
      console.log("Technician auth account already exists.");
    } else {
      throw err;
    }
  }

  // 3. Create Technician Document in Firestore (so the routing logic detects it correctly)
  // First, sign in as Admin to obtain firestore write permission (if rules require authentication)
  console.log("Authenticating to write Firestore technician profile...");
  await signInWithEmailAndPassword(auth, "admin@nexapure.com", "password123");

  const techDocRef = doc(db, "technicians", "tech-rahul");
  await setDoc(techDocRef, {
    id: "tech-rahul",
    name: "Technician Rahul",
    email: "tech@nexapure.com",
    specialization: "Kitchen Appliances",
    active: true,
    phone: "9876543210",
    createdAt: new Date().toISOString()
  });
  console.log("Technician Firestore document created successfully!");

  console.log("Seeding complete! You can now log in using:");
  console.log("Admin: admin@nexapure.com / password123");
  console.log("Technician: tech@nexapure.com / password123");
}

main().catch(err => {
  console.error("Seeding failed:", err);
});
