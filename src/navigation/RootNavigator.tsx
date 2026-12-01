import React, { useEffect } from "react";
import {
  LinkingOptions,
  NavigationContainer,
  NavigatorScreenParams,
  createNavigationContainerRef,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { HomeScreen } from "../screens/HomeScreen";
import { TripPlannerScreen } from "../screens/TripPlannerScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { LoginScreen } from "../screens/LoginScreen";
import { RegisterScreen } from "../screens/RegisterScreen";
import { LegalScreen } from "../screens/LegalScreen";
import { PreferencesOnboardingScreen } from "../screens/PreferencesOnboardingScreen";
import { useAuth } from "../context/AuthContext";

type MainTabParamList = {
  Home: undefined;
  Planner: { preselectedProvince?: string } | undefined;
  Profile: undefined;
};

type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  Login: undefined;
  Register: undefined;
  PreferencesOnboarding: { mode?: "onboarding" | "edit" } | undefined;
  Legal: undefined;
  PrivacyPolicy: { initialTab?: "privacy" };
  TermsOfService: { initialTab?: "terms" };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const navigationRef = createNavigationContainerRef<RootStackParamList>();

const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#13357B",
        tabBarInactiveTintColor: "#64748B",
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E2E8F0",
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home-outline";
          if (route.name === "Home") iconName = "home-outline";
          else if (route.name === "Planner") iconName = "compass-outline";
          else if (route.name === "Profile") iconName = "person-outline";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "Home" }}
      />
      <Tab.Screen
        name="Planner"
        component={TripPlannerScreen}
        options={{ title: "Plan a Trip" }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "My Profile" }}
      />
    </Tab.Navigator>
  );
};

export const RootNavigator: React.FC = () => {
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading || !user?.needs_preferences_onboarding) return;
    if (!navigationRef.isReady()) return;

    const currentRoute = navigationRef.getCurrentRoute()?.name;
    if (currentRoute !== "PreferencesOnboarding") {
      navigationRef.reset({
        index: 0,
        routes: [
          {
            name: "PreferencesOnboarding",
            params: { mode: "onboarding" },
          },
        ],
      });
    }
  }, [isLoading, user?.id, user?.needs_preferences_onboarding]);

  const linking: LinkingOptions<RootStackParamList> = {
    prefixes: [],
    config: {
      screens: {
        MainTabs: {
          screens: {
            Home: "",
            Planner: "planner",
            Profile: "profile",
          },
        },
        Login: "login",
        Register: "register",
        PreferencesOnboarding: "preferences-onboarding",
        Legal: "legal",
        PrivacyPolicy: "privacy-policy",
        TermsOfService: "terms-of-service",
      },
    },
  };

  return (
    <NavigationContainer ref={navigationRef} linking={linking}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen
          name="PreferencesOnboarding"
          component={PreferencesOnboardingScreen}
        />
        <Stack.Screen name="Legal" component={LegalScreen} />
        <Stack.Screen
          name="PrivacyPolicy"
          component={LegalScreen}
          initialParams={{ initialTab: "privacy" }}
        />
        <Stack.Screen
          name="TermsOfService"
          component={LegalScreen}
          initialParams={{ initialTab: "terms" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
