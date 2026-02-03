import { View, Button, TextInput } from "react-native";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const { login } = useAuth();

  return (
    <View>
      <TextInput placeholder="Username" onChangeText={setUsername} />
      <Button title="Login" onPress={() => login(username)} />
    </View>
  );
}
