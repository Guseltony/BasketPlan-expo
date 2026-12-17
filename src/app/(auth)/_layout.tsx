import { useAuth } from "@clerk/expo";
import { Stack } from "expo-router";

const AuthRoutesLayout = () => {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return null;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
};

export default AuthRoutesLayout;
