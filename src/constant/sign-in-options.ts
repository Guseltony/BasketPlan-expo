import { ImageSourcePropType } from "react-native";

export type SignInOptions = {
  option: "oauth_google" | "oauth_github" | "oauth_apple";
  method: "Google" | "Github" | "Apple";
  imageUrl?: ImageSourcePropType | null;
  connectingString: string;
};

const signInOptions: SignInOptions[] = [
  {
    option: "oauth_google",
    method: "Google",
    imageUrl: require("../../assets/images/google.png"),
    connectingString: "Connecting Google",
  },
  {
    option: "oauth_github",
    method: "Github",
    imageUrl: null,
    connectingString: "Connecting Github",
  },
  {
    option: "oauth_apple",
    method: "Apple",
    imageUrl: null,
    connectingString: "Connecting Apple",
  },
];

export default signInOptions;
