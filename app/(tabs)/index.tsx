import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Ionicons from "react-native-vector-icons/Ionicons";
import { GestureHandlerRootView } from "react-native-gesture-handler";
// import { Ionicons } from "@expo/vector-icons";

// Import các màn hình
import HomeScreen from "../../pages/HomeScreen";
import HabitsScreen from "../../pages/HabitsScreen";
import JournalScreen from "../../pages/JournalScreen";
import BlogScreen from "../../pages/BlogScreen";

export type RootStackParamList = {
  MainTabs: undefined;
  // Thêm các màn hình ngoài Tab ở đây sau này
};

export type MainTabParamList = {
  Home: undefined;
  Habits: undefined;
  Journal: undefined;
  Blog: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();
function MainTabs() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: "#007B66",
          tabBarInactiveTintColor: "#777",
          tabBarIcon: ({ color, size }) => {
            let iconName: string = "";

            if (route.name === "Home") {
              iconName = "home-outline";
            } else if (route.name === "Habits") {
              iconName = "checkmark-done-outline";
            } else if (route.name === "Journal") {
              iconName = "book-outline";
            } else if (route.name === "Blog") {
              iconName = "newspaper-outline";
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Habits" component={HabitsScreen} />
        <Tab.Screen name="Journal" component={JournalScreen} />
        <Tab.Screen name="Blog" component={BlogScreen} />
      </Tab.Navigator>
    </GestureHandlerRootView>
  );
}

const Stack = createNativeStackNavigator<RootStackParamList>();
export default function App() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
