import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { auth } from "../Auth/firebase.config";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider, 
  signInWithPopup,
} from "firebase/auth";


const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const createUser = (email, password, fullName, photoURL) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Update profile
        if (auth.currentUser) {
          return updateProfile(auth.currentUser, {
            displayName: fullName,
            photoURL: photoURL,
          }).then(() => userCredential);
        }
        return userCredential;
      })
      .catch((error) => {
        setLoading(false);
        throw error;
      });
  };

  const loginUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password).catch((error) => {
      setLoading(false);
      throw error;
    });
  };

 
  const googleLogin = () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    return signInWithPopup(auth, provider).catch((error) => {
      setLoading(false);
      throw error;
    });
  };

  // Function for user logout
  const logoutUser = () => {
    setLoading(true);
    return signOut(auth).catch((error) => {
      setLoading(false);
      throw error;
    });
  };

  // Observer for authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false); 
    });

 
    return () => {
      unsubscribe();
    };
  }, []);

  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme && (savedTheme === "light" || savedTheme === "dark")) {
       
        return savedTheme;
      }
      const htmlTheme = document.documentElement.getAttribute("data-theme");
      if (htmlTheme && (htmlTheme === "light" || htmlTheme === "dark")) {
        return htmlTheme;
      }
    }
    return "light"; 
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", theme);
    }
  }, [theme]); 

  const handleThemeChange = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  const Contexts = {
    createUser,
    loginUser,
    googleLogin,
    logoutUser,
    currentUser,
    loading,
    theme,
    handleThemeChange
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen w-full">
        <span className="loading loading-spinner loading-lg text-violet-600"></span>
    
      </div>
    );
  }

  return (
    <AuthContext.Provider value={Contexts}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
