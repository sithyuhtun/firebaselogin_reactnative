// src/screens/HomeScreen.js
import React from "react";
import { Button, Text, View } from "react-native";
import { auth } from "../firebase";

export default function HomeScreen({ navigation }) {
  const logout = async () => {
    await auth.signOut();
    navigation.reset({ index: 0, routes: [{ name: "Login" }] });
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Welcome to Home!</Text>
      <Button title="Logout" onPress={logout} />
    </View>
  );
}
