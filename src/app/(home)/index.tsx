import { useAuth } from "@clerk/expo";
import { UserButton, UserProfileView } from "@clerk/expo-native-components";
import { router } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";

const HomeScreen = () => {
  return (
    <View style={{ flex: 1 }}>
      <Text className="text-xl">Welcome</Text>
      <Text className="text-sm">
        The place for you grocery list and planning
      </Text>
      <View
        style={{ width: 36, height: 36, borderRadius: 18, overflow: "hidden" }}
      >
        <UserButton />
      </View>
      <UserProfileView style={{ flex: 1 }} />
    </View>
  );
};

export default HomeScreen;
