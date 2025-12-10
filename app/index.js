// app/index.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../_authProvider";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function OpenScreen() {
  const router = useRouter();
  const { user, loading } = useAuth();   // 1) hook
  const [email, setEmail] = useState("");   // 2) hook
  const [password, setPassword] = useState(""); // 3) hook

  // 4) hook — MUST be called every render
  useEffect(() => {
    if (!loading && user) {
      router.replace("/(tabs)/log");
    }
  }, [user, loading]);

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      // onAuthStateChanged in AuthProvider will update `user`
    } catch (error) {
      console.log(error);
      Alert.alert("Login Failed", error.message || "Could not log in.");
    }
  };

  // AFTER all hooks:

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Checking session...</Text>
      </View>
    );
  }

  if (user) {
    // if user already logged in and redirect is happening, don't flash login form
    return null;
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Login</Text>

      <TextInput
        placeholder="email"
        placeholderTextColor="#000000ff"
        style={{
          width: "80%",
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 8,
          marginBottom: 12,
          backgroundColor: "#e30909ff",
        }}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="password"
        placeholderTextColor="#000000ff"
        style={{
          width: "80%",
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 8,
          marginBottom: 12,
          backgroundColor: "#e30909ff",
        }}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={{ marginTop: 12 }} onPress={handleLogin}>
        <Text>Log In</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{ marginTop: 25 }} onPress={() => router.push("/register")}>
        <Text>Register</Text>
      </TouchableOpacity>
    </View>
  );
}
