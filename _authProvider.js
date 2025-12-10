// app/authProvider.js
import React, { createContext, useContext, useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

// Create the context
const AuthContext = createContext(null);

// Provider wraps your whole app
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // prevent flashing UI

  useEffect(() => {
    // listen for login / logout / reload
    const unsub = onAuthStateChanged(auth, (fbUser) => {
      setUser(fbUser || null);   // store Firebase user in context
      setLoading(false);
    });

    return unsub; // cleanup listener when component unmounts
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook to use the auth context
export function useAuth() {
  return useContext(AuthContext); // { user, loading }
}
