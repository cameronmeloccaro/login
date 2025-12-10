// app/_layout.js
import { Stack, useRouter } from "expo-router";
import { AuthProvider } from "../_authProvider";
import { TouchableOpacity, Text } from "react-native";


export default function RootLayout() {
            const router = useRouter();

    function CloseButton() {

        return (
            <TouchableOpacity
            onPress={() => router.back()} // 👈 go to your add screen
            style={{ marginRight: 16 }}
          >
            <Text style={{ fontSize: 28, fontWeight: "bold" }}>x</Text>
          </TouchableOpacity>
        );
        }

  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* Main app: your tabs group */}
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />

        {/* Add screen as modal */}
        <Stack.Screen
          name="add_workout"
          options={{
            presentation: "modal",          // show as modal
            animation: "slide_from_bottom", // slide up from bottom
            headerShown: false,
            headerTitle: "",
            headerStyle: { backgroundColor: "#0a0019ff" },
            headerShadowVisible: false,   // remove bottom line
            headerTintColor: "#fff",
            headerRightContainerStyle: {
                backgroundColor: "transparent",   // remove iOS default pill
                marginRight: 8,
            },

            headerRight: () => <CloseButton/>

          }}
        />
      </Stack>
    </AuthProvider>
  );
}
