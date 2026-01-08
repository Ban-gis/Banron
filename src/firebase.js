// // src/firebase.js
// import { initializeApp } from 'firebase/app';
// import { getAuth } from 'firebase/auth';
// import { getFirestore } from 'firebase/firestore';

// // Replace this with your actual Firebase config
// const firebaseConfig = {
//   apiKey: "AIzaSyA6MN0opzZ2XruWgLIVRI1fiAzzgmOpfcE", 
//   authDomain: "notes-app-6ae9c.firebaseapp.com",
//   projectId: "notes-app-6ae9c",
//   storageBucket: "notes-app-6ae9c.firebasestorage.app",
//   messagingSenderId: "1024945885713",
//   appId: "1:1024945885713:web  :a26c4cb8a8abb6877d57b0",
//   measurementId: "G-RLBB4DL2YE"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // Initialize services
// export const auth = getAuth(app);
// export const db = getFirestore(app); // ✅ THIS LINE IS REQUIRED
