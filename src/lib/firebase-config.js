import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyBEVCKlXxNxOoCQS1MvTUz7zYWgIJo7KFI",
  authDomain: "calle-wld.firebaseapp.com",
  projectId: "calle-wld",
  storageBucket: "calle-wld.firebasestorage.app",
  messagingSenderId: "804884071919",
  appId: "1:804884071919:web:11526ac292bd8bfe09a21a",
  measurementId: "G-YHE9Q1FVSF"
};

const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;