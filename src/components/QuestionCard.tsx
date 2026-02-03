import { View, Text, TouchableOpacity } from "react-native";
import { Question } from "../types";

type Props = {
  question: Question;
  onPress: () => void;
};

export default function QuestionCard({ question, onPress }: Props) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={{ padding: 12, borderBottomWidth: 1 }}>
        <Text style={{ fontWeight: "bold" }}>{question.title}</Text>
        <Text>Status: {question.status}</Text>
      </View>
    </TouchableOpacity>
  );
}
