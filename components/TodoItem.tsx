import { Text, Pressable, View, StyleSheet } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { ITodo } from "../App";

interface TodoItemProps {
  item: ITodo;
  handlerDeleteTodo: (id: string) => void;
  handlerChangeStatusTodo: (id: string, type: string) => void;
}

export default function TodoItem({
  item,
  handlerDeleteTodo,
  handlerChangeStatusTodo,
}: TodoItemProps) {
  return (
    <Pressable
      onPress={() => handlerChangeStatusTodo(item.id, "confirm")}
      style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
    >
      <View style={styles.todoRow}>
        <Text
          style={[
            styles.todoItem,
            { textDecorationLine: item.status ? "line-through" : "none" },
          ]}
        >
          {item.task}
        </Text>
        <View style={styles.iconRow}>
          {item.status && (
            <AntDesign
              onPress={() => handlerChangeStatusTodo(item.id, "undo")}
              name="undo"
              size={24}
              color="black"
            />
          )}
          <AntDesign
            onPress={() => handlerDeleteTodo(item.id)}
            name="close"
            size={24}
            color="black"
          />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  todoItem: {
    fontSize: 20,
    padding: 10,
  },
  todoRow: {
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    paddingHorizontal: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconRow: {
    flexDirection: "row",
    gap: 10,
    cursor: "pointer",
  },
});
