import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyDBrLto9pmEs6uqi8aqmjvTkTxgUji3yx8",
  authDomain: "bagstore-804cd.firebaseapp.com",
  projectId: "bagstore-804cd",
  storageBucket: "bagstore-804cd.firebasestorage.app",
  messagingSenderId: "485527716039",
  appId: "1:485527716039:web:dd74897d4e222824403ee2",
  measurementId: "G-DZQ6C6T5XG"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export default app
