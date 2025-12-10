import { Tabs, useRouter } from "expo-router";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { db } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "../../_authProvider";

export default function TabsLayout() {
  const router = useRouter();
  const { user } = useAuth();

  const handleAddWorkout = async () => {
    try {
      const docRef = await addDoc(collection(db, "workouts"), {
        name: "newworkout",
        userId: user?.uid ?? null,
        createdAt: serverTimestamp(),
      });

      console.log("Created workout with id:", docRef.id);

      // 👇 go straight to editing THIS workout
      router.push({
        pathname: "/add_workout",
        params: { workoutId: docRef.id },
      });
    } catch (e) {
      console.error("Error adding workout:", e);
    }
  };

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: "#0a0019ff" },
        headerShadowVisible: false,
        headerRight: () => (
          <TouchableOpacity
            onPress={handleAddWorkout}   // 👈 just call the function
            style={{ marginRight: 16 }}
          >
            <Text style={styles.addButton}>+</Text>
          </TouchableOpacity>
        ),
        headerLeft: () => (
          <TouchableOpacity>
            <Text style={styles.editButton}>Edit</Text>
          </TouchableOpacity>
        ),
        headerTitle: "",
        tabBarStyle: {
          backgroundColor: "#0a0019ff",
          borderTopWidth: 0,
          height: 60,
          paddingBottom: 8,
          paddingTop: 4,
        },
        tabBarActiveTintColor: "#7f3283ff",
        tabBarInactiveTintColor: "#b3a7c8",
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="log"
        options={{ title: "log" }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: "Settings" }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  addButton: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4940efff",
  },
  editButton: {
    fontSize: 22,
    color: "#fff",
    marginLeft: 10,
  },
});
