// app/(tabs)/log.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../../_authProvider";
import { db } from "../../firebase";
import {
  collection,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
} from "firebase/firestore";

export default function Log() {
  const router = useRouter();
  const { user } = useAuth();

  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setWorkouts([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const q = query(
      collection(db, "workouts"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc"),
      limit(10)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setWorkouts(items);
        setLoading(false);
      },
      (error) => {
        console.error("Error listening to workouts:", error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user]);

  const handlePressWorkout = (workout) => {
    router.push({
      pathname: "/add_workout",
      params: { workoutId: workout.id },
    });
  };

  const renderWorkoutItem = ({ item }) => {
    let dateText = "Unknown date";
    if (item.createdAt?.toDate) {
      const d = item.createdAt.toDate();
      dateText = d.toLocaleString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }

    return (
      <TouchableOpacity onPress={() => handlePressWorkout(item)}>
        <View style={styles.workoutCard}>
          <Text style={styles.workoutName}>{item.name || "Workout"}</Text>
          <Text style={styles.workoutDate}>{dateText}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Workouts</Text>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#b383b6ff" />
          <Text style={styles.loadingText}>Loading your workouts...</Text>
        </View>
      ) : workouts.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyText}>
            You don&apos;t have any workouts yet.
          </Text>
          <Text style={styles.emptySubText}>
            Tap the + button to create your first one.
          </Text>
        </View>
      ) : (
        <FlatList
          data={workouts}
          keyExtractor={(item) => item.id}
          renderItem={renderWorkoutItem}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

// keep your existing styles


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0019ff",
    paddingTop: 24,
  },
  headerText: {
    color: "#3fb5c2ff",
    fontSize: 40,
    textAlign: "center",
    marginBottom: 16,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    color: "#b3a7c8",
    marginTop: 8,
  },
  emptyText: {
    color: "#b3a7c8",
    fontSize: 18,
  },
  emptySubText: {
    color: "#817599",
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  workoutCard: {
    backgroundColor: "#140033",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#2e1650",
  },
  workoutName: {
    color: "#3fb5c2ff",
    fontSize: 18,
    fontWeight: "600",
  },
  workoutDate: {
    color: "#b3a7c8",
    fontSize: 12,
    marginTop: 4,
  },
});
