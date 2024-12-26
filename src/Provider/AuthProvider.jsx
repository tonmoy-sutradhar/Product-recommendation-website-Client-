// import { createContext, useState, useEffect } from "react";
// import app from "../Firebase/firebase.config";
// import {
//   createUserWithEmailAndPassword,
//   getAuth,
//   GoogleAuthProvider,
//   onAuthStateChanged,
//   sendPasswordResetEmail,
//   signInWithEmailAndPassword,
//   signInWithPopup,
//   signOut,
//   updateProfile,
// } from "firebase/auth";

// export const AuthContext = createContext();
// export const auth = getAuth(app);

// const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const provider = new GoogleAuthProvider();

//   const createNewUser = (email, password) => {
//     setLoading(true);
//     return createUserWithEmailAndPassword(auth, email, password);
//   };
//   console.log("AuthContext Value:", { createNewUser });

//   // const createNewUser = async (email, password) => {
//   //   setLoading(true);
//   //   try {
//   //     return await createUserWithEmailAndPassword(auth, email, password);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   // Observer set----->>
//   useEffect(() => {
//     const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });
//     return () => {
//       unSubscribe();
//     };
//   }, []);

//   const logOut = () => {
//     setLoading(true);
//     return signOut(auth);
//   };

//   // Login/SignIn ---->>

//   const userLogin = (email, password) => {
//     setLoading(true);
//     return signInWithEmailAndPassword(auth, email, password);
//   };

//   // update user Info
//   const updateUserProfile = (updateData) => {
//     setLoading(true);
//     return updateProfile(auth.currentUser, updateData);
//   };

//   // Login with google
//   const GoogleLogin = (email, password) => {
//     setLoading(true);
//     return signInWithPopup(auth, provider);
//   };

//   // Forgot Password with email
//   // const forgotPassword = () => {
//   //   return sendPasswordResetEmail(auth, email);
//   // };
//   const forgotPassword = (email) => {
//     setLoading(true);
//     return sendPasswordResetEmail(auth, email);
//   };

//   const AuthInfo = {
//     user,
//     setUser,
//     createNewUser,
//     logOut,
//     userLogin,
//     loading,
//     updateUserProfile,
//     GoogleLogin,
//     forgotPassword,
//   };
//   return (
//     <AuthContext.Provider value={AuthInfo}>{children}</AuthContext.Provider>
//   );
// };

// export default AuthProvider;

import { createContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import app from "../Firebase/firebase.config";
import axios from "axios";

export const AuthContext = createContext();
export const auth = getAuth(app);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const provider = new GoogleAuthProvider();
  // console.log(user);

  const createNewUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // Observer set----->>
  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, async (currentUser) => {
      console.log("CurrentUser -->>", currentUser);

      if (currentUser?.email) {
        setUser(currentUser);

        // Jwt token create.
        const { data } = await axios.post(
          `${import.meta.env.VITE_API_URL}/jwt`,
          {
            email: currentUser?.email,
          },
          { withCredentials: true }
        );
        console.log(data);
      } else {
        setUser(currentUser);
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/logout`,

          { withCredentials: true }
        );
        console.log(data);
      }

      setLoading(false);
    });
    return () => {
      return unSubscribe();
    };
  }, []);

  const logOut = () => {
    setLoading(true);
    return signOut(auth);
  };

  // Login/SignIn ---->>

  const userLogin = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  // update user Info
  const updateUserProfile = (updateData) => {
    setLoading(true);
    return updateProfile(auth.currentUser, updateData);
  };

  // Login with google
  const GoogleLogin = (email, password) => {
    setLoading(true);
    return signInWithPopup(auth, provider);
  };

  // Forgot Password with email
  // const forgotPassword = () => {
  //   return sendPasswordResetEmail(auth, email);
  // };
  const forgotPassword = (email) => {
    setLoading(true);
    return sendPasswordResetEmail(auth, email);
  };

  const AuthInfo = {
    user,
    setUser,
    createNewUser,
    logOut,
    userLogin,
    loading,
    updateUserProfile,
    GoogleLogin,
    forgotPassword,
  };
  return (
    <AuthContext.Provider value={AuthInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
