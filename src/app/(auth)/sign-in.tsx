import signInOptions, { SignInOptions } from "@/constant/sign-in-options";
import useSocialAuth from "@/hooks/useSocialAuth";
import { FontAwesome } from "@expo/vector-icons";
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignInScreen() {
  const { handleSocialAuth, loadingStrategy } = useSocialAuth();

  const isLoading = loadingStrategy !== null;

  const renderItem = ({
    item: { option, imageUrl, method, connectingString },
  }: {
    item: SignInOptions;
  }) => (
    <Pressable
      className={`mb-3 h-14 flex-row items-center rounded-2xl border border-border bg-card px-4 active:opacity-90 ${
        isLoading ? "opacity-70" : ""
      }`}
      disabled={isLoading}
      onPress={() => handleSocialAuth(option)}
    >
      {method === "Google" && (
        <View className="h-8 w-8 items-center justify-center rounded-full bg-white">
          <Image
            source={imageUrl ?? undefined}
            style={{ width: 20, height: 20 }}
          />
        </View>
      )}

      {(method === "Github" || method === "Apple") && (
        <View className="h-8 w-8 items-center justify-center rounded-full bg-white">
          <FontAwesome
            name={method === "Github" ? "github" : "apple"}
            size={24}
            color="#111"
          />
        </View>
      )}

      <Text className="ml-3 flex-1 text-lg font-semibold text-card-foreground">
        {loadingStrategy === option
          ? `${connectingString}`
          : `Continue with ${method}`}
      </Text>

      <FontAwesome name="angle-right" size={18} color="#5f6e66" />
    </Pressable>
  );

  return (
    <SafeAreaView
      className="flex-1 bg-primary dark:bg-secondary"
      edges={["top"]}
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {/* decorative elements */}
        <View className="absolute -left-16 top-12 h-56 w-56 rounded-full bg-primary/80 dark:bg-background/40" />
      <View className="absolute right-[-74px] top-40 h-72 w-72 rounded-full bg-primary/70 dark:bg-background/35" />

      {/* app name and image */}
      <View className="px-6 pt-4">
        <Text className="text-center text-5xl font-extrabold tracking-tight text-primary-foreground uppercase font-mono dark:text-foreground">
          BucketPlan
        </Text>

        <Text className="mt-1 text-center text-[14px] text-primary-foreground/80 dark:text-foreground/75">
          Plan smarter. Shop happier.
        </Text>

        <View className="mt-6 rounded-[30px] border border-white/20 bg-white/10 p-3">
          <Image
            source={require("../../../assets/images/auth.png")}
            style={{ width: "100%", height: 300 }}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Welcome back and sign area */}
      <View className="mt-8 flex-1 rounded-t-[36px] bg-card px-6 pb-8 pt-6">
        <View className="self-center rounded-full bg-secondary px-3 py-1">
          <Text className="text-xs font-semibold uppercase tracking-[1px] text-secondary-foreground">
            Welcome Back
          </Text>
        </View>

        <Text className="mt-2 text-center text-sm leading-6 text-muted-foreground">
          Choose a social provider and jump right into your personalized grocery
          experience.
        </Text>

        {/* oauth */}
        <View className="mt-6">
          <FlatList
            data={signInOptions}
            renderItem={renderItem}
            keyExtractor={(item) => item.method}
            onEndReachedThreshold={0.5}
            scrollEnabled={false}
          />
        </View>

        <Text className="mt-3 text-center text-sm leading-5 text-muted-foreground">
          By continuing, you agree to our Terms and Privacy Policy.
        </Text>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
  // return <AuthView mode="signInOrUp" />;
}
