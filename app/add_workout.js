// app/add_workout.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function AddWorkout() {
  const router = useRouter();
  const { workoutId } = useLocalSearchParams(); // 👈 read ?workoutId=...

  const [workoutName, setWorkoutName] = useState("New Workout");
  const [loading, setLoading] = useState(true);
  const [workoutTime, setWorkoutTime] = useState("")

  useEffect(() => {
    const loadWorkout = async () => {
      try {
        if (!workoutId) {
          console.log("No workoutId in params");
          setLoading(false);
          return;
        }

        const ref = doc(db, "workouts", String(workoutId));
        const snap = await getDoc(ref);

        if (snap.exists()) {
          const data = snap.data();
          setWorkoutName(data.name || "New Workout");
          const created = data.createdAt;
          if (created && created.toDate) {
            setWorkoutTime(created.toDate().toLocaleString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }));
          } else {
            setWorkoutTime("")
          }
        } else {
          console.log("Workout not found for id:", workoutId);
        }
      } catch (err) {
        console.error("Error loading workout:", err);
      } finally {
        setLoading(false);
      }
    };

    loadWorkout();
  }, [workoutId]);

  const handleBlur = async () => {
    try {
      if (!workoutId) return;

      const ref = doc(db, "workouts", String(workoutId));
      await updateDoc(ref, { name: workoutName });
      console.log("Workout name updated");
    } catch (err) {
      console.error("Error updating workout name:", err);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
            <Text style={styles.dateText}> {workoutTime} </Text>

        <Pressable
          onPress={() => router.back()}
          android_ripple={null}
          hitSlop={8}
          style={styles.closeButton}
        >
          <Text style={styles.closeText}>×</Text>
        </Pressable>
      </View>

      <TextInput
        style={styles.title}
        value={workoutName}
        onChangeText={setWorkoutName}
        onBlur={handleBlur}
        editable={!loading}
        placeholder="Workout name"
        placeholderTextColor="#7f3283aa"
      />

      <View style={styles.body}>
        <TouchableOpacity style={styles.addExercise}>
          <Text style={styles.buttonText}>Add Excercise</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0019e1",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
  },
  title: {
    color: "#3fb5c2ff",
    fontSize: 32,
    fontWeight: "600",
    paddingHorizontal: 20,
    paddingVertical: 6,
  },
  closeButton: {
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  closeText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#4940efff",
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  addExercise: {
    borderWidth: 1,
    borderColor: "#4940efff",
    borderRadius: 8,
    padding: '10'

  },
  buttonText: {
    textAlign: 'center',
    color: "#3fb5c2ff",
    fontSize: 20
  },
  dateText: {
    color: '#3fb5c2ff',
    fontSize: 16
  }
});
