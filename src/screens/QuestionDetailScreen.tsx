import { View, Text, Button, TextInput } from "react-native";
import { useState } from "react";
import { useQuestions } from "../context/QuestionContext";
import { useAuth } from "../context/AuthContext";

export default function QuestionDetailScreen({ route }: any) {
  const { id } = route.params;
  const { questions, addComment } = useQuestions();
  const { user } = useAuth();
  const [comment, setComment] = useState("");

  const question = questions.find((q) => q.id === id)!;

  return (
    <View>
      <Text>{question.title}</Text>
      <Text>{question.description}</Text>

      {question.comments.map((c) => (
        <Text key={c.id}>{c.content}</Text>
      ))}

      <TextInput placeholder="Add comment" onChangeText={setComment} />
      <Button
        title="Post"
        onPress={() => {
          addComment(question.id, comment, user!);
          setComment("");
        }}
      />
    </View>
  );
}
