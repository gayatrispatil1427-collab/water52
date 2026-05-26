// Run this script once in the browser console (on any admin page)
// OR paste into a Node.js script to seed default services into Firestore.
//
// BROWSER CONSOLE METHOD:
//   1. Open http://localhost:3000/admin in your browser
//   2. Open DevTools Console (F12)
//   3. Paste and run this script

import { db } from "@/firebase/config";
import { collection, addDoc } from "firebase/firestore";

const DEFAULT_SERVICES = [
  {
    title: "Installation Service",
    description: "Free standard installation for all newly purchased NexaPure products by our certified technicians.",
    price: "Free with purchase",
    icon: "Settings",
    active: true,
    order: 0,
  },
  {
    title: "Filter Replacement",
    description: "Genuine filter replacements to ensure the continued purity and taste of your drinking water.",
    price: "From ₹899",
    icon: "Droplets",
    active: true,
    order: 1,
  },
  {
    title: "Annual Maintenance Contract (AMC)",
    description: "Comprehensive coverage including free service visits, free spare parts, and priority support.",
    price: "From ₹2,499/year",
    icon: "ShieldCheck",
    active: true,
    order: 2,
  },
  {
    title: "Repair & Maintenance",
    description: "Expert diagnosis and repair for any issues with your NexaPure appliances.",
    price: "₹350 visiting charge",
    icon: "Wrench",
    active: true,
    order: 3,
  },
];

async function seedServices() {
  const col = collection(db, "services");
  for (const svc of DEFAULT_SERVICES) {
    await addDoc(col, svc);
    console.log("✅ Added:", svc.title);
  }
  console.log("🎉 All default services seeded!");
}

seedServices();
