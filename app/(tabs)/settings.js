import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../../_authProvider";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";

export default function Settings() {
  const router = useRouter();
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/");
    } catch (err) {
      console.log("Error logging out:", err);
    }
  };

  return (
    <View
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
    >
      <Text style={{ marginBottom: 16 }}>
        Home – Logged in as {user?.email ?? "unknown user"}
      </Text>

      <TouchableOpacity onPress={handleLogout}>
        <Text>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}
