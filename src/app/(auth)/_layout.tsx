import { useAuth } from "@clerk/expo";
import { Redirect, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const AuthRoutesLayout = () => {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return null;
  }

  if (!isSignedIn) {
    return <Redirect href={"/(auth)/sign-in"} />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
};

export default AuthRoutesLayout;

const styles = StyleSheet.create({});
