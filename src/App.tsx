import { AuthProvider } from "../src/context/AuthContext";
import { QuestionProvider } from "../src/context/QuestionContext";
import AppNavigator from "../src/navigation/AppNavigator";

export default function App() {
  return (
    <AuthProvider>
      <QuestionProvider>
        <AppNavigator />
      </QuestionProvider>
    </AuthProvider>
  );
}
