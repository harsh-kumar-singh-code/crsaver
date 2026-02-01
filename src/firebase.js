import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Harsh, maine tumhari bheji hui nayi API Key yahan update kar di hai
const firebaseConfig = {
  apiKey: "AIzaSyATv5d_L119DqIQ_KuESvaMJGT_jbOVAL0", 
  authDomain: "classsaver-e4d4f.firebaseapp.com",
  projectId: "classsaver-e4d4f",
  storageBucket: "classsaver-e4d4f.firebasestorage.app",
  messagingSenderId: "377376423539",
  appId: "1:377376423539:web:fe470110964fcc102bf406",
  measurementId: "G-HQ1S44096E"
};

const app = initializeApp(firebaseConfig);

// Inhe export karna zaruri hai
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;