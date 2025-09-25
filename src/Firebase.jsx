// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyBsySj1pqEOWb1VghwSe25PDQ9njDT9Q0s",
  authDomain: "vidtube-9f69c.firebaseapp.com",
  projectId: "vidtube-9f69c",
  storageBucket: "vidtube-9f69c.firebasestorage.app",
  messagingSenderId: "936576581832",
  appId: "1:936576581832:web:8323b6ddc404cd460365fd",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
    alert("Registered Successfully");
  } catch (error) {
    console.log(error);
    alert(error);
  }
};

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    // alert("Welcome Back");
    toast.success("WELCOME BACK");
  } catch (error) {
    console.log(error);
    // alert(error);
    toast.error(error.code);
  }
};
const logout = () => {
  signOut(auth);
};

export { db, auth, signup, login, logout };
