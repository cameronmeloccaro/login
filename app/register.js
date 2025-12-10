import React, { useState } from "react";
import { View, Text, TouchableOpacity, TextInput, Alert } from "react-native";
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase"; // 👈 adjust this path to your firebase config

export default function Register() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      console.log("Registered user:", userCredential.user.uid);

      Alert.alert("Success", "Account created!", [
        {
          text: "OK",
          onPress: () => {
            // go to whatever screen makes sense for you
            // e.g. home screen, or login screen
            router.replace("/"); // or router.replace("/login")
          },
        },
      ]);
    } catch (error) {
      console.log(error);
      // You can customize messages based on error.code if you want
      Alert.alert("Registration error", error.message);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Register</Text>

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

      <TouchableOpacity style={{ marginTop: 12 }} onPress={handleRegister}>
        <Text>Register</Text>
      </TouchableOpacity>
    </View>
  );
}
