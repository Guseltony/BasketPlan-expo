import { useAuth, useUser } from "@clerk/expo";
import { AuthView } from "@clerk/expo/native-components";
import { router } from "expo-router";
import { useEffect, useState } from "react";
// import { Button, Modal, Text, View } from "react-native";

export default function HomeScreen() {
  const { isSignedIn } = useAuth({ treatPendingAsSignedOut: false });
  const { user } = useUser();
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    if (isSignedIn) {
      router.replace("/");
    }
  }, [isSignedIn]);

  return <AuthView onDismiss={() => setIsAuthOpen(false)} mode="signInOrUp" />;

  // return (
  //   <View>
  //     {isSignedIn ? (
  //       <Text>User ID: {user?.id}</Text>
  //     ) : (
  //       <Button title="Sign in" onPress={() => setIsAuthOpen(true)} />
  //     )}
  //     <Modal
  //       animationType="slide"
  //       visible={isAuthOpen}
  //       presentationStyle="pageSheet"
  //       onRequestClose={() => setIsAuthOpen(false)}
  //     >
  //       <AuthView onDismiss={() => setIsAuthOpen(false)} mode="signInOrUp" />
  //     </Modal>
  //   </View>
  // );
}
