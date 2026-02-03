import { FlatList } from "react-native";
import { useQuestions } from "../context/QuestionContext";
import QuestionCard from "../components/QuestionCard";

export default function QuestionListScreen({ navigation }: any) {
  const { questions } = useQuestions();

  return (
    <FlatList
      data={questions}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <QuestionCard
          question={item}
          onPress={() => navigation.navigate("Detail", { id: item.id })}
        />
      )}
    />
  );
}
