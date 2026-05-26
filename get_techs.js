const { initializeApp } = require("firebase/app");
const { getFirestore, collection, getDocs } = require("firebase/firestore");

const firebaseConfig = {
  apiKey: "AIzaSyAwt7UcpjXpLGxbjXrxElIqA_sVdrHnj0I",
  authDomain: "water-525f7.firebaseapp.com",
  projectId: "water-525f7",
  storageBucket: "water-525f7.firebasestorage.app",
  messagingSenderId: "331475764214",
  appId: "1:331475764214:web:2690a88590db2c653f7dd7"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function main() {
  console.log("Fetching technicians...");
  const snap = await getDocs(collection(db, "technicians"));
  if (snap.empty) {
    console.log("No technicians found.");
  } else {
    snap.forEach(doc => {
      console.log(doc.id, "=>", doc.data());
    });
  }
}
main().catch(console.error);
