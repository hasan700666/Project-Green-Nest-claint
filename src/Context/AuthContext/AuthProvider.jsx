import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../../firebase INIT/firebase.init";

const AuthProvider = ({ children }) => {
  const [user, SetUser] = useState(null);
  const [looding,setlooding]= useState(true)

  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const singInUser = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const singOut = () => {
    return signOut(auth);
  };

  const signInWithGoogle = (googleProvider) => {
    return signInWithPopup(auth, googleProvider);
  };

  const sendResatPasswordEmail = (email)=>{
    return sendPasswordResetEmail(auth,email).then(() => {    
  }).catch((error) => {
    console.log(error);
  })
  }

  const updateUser = (name, photo) => {
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    });
  };

  useEffect(() => {
    const unsubcribe = onAuthStateChanged(auth, (currentUser) => {
      //console.log("user is here", createUser);
      SetUser(currentUser);
      setlooding(false)
    });
    return () => {
      unsubcribe();
    };
  }, []);

  const authInfo = {
    createUser,
    singInUser,
    singOut,
    signInWithGoogle,
    updateUser,
    user,
    SetUser,
    sendResatPasswordEmail,
    looding,
  };

  return (
    <>
      <AuthContext value={authInfo}>{children}</AuthContext>
    </>
  );
};

export default AuthProvider;
