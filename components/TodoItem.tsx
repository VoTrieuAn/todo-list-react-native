import { Text, Pressable } from "react-native";

interface TodoItemProps {
  item: {
    id: string;
    task: string;
  };
  handlerDeleteTodo: (id: string) => void;
}

export default function TodoItem({ item, handlerDeleteTodo }: TodoItemProps) {
  return (
    <Pressable
      onPress={() => handlerDeleteTodo(item.id)}
      style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
    >
      <Text style={styles.todoItem}>{item.task}</Text>
    </Pressable>
  );
}

const styles = {
  todoItem: {
    fontSize: 20,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
};
