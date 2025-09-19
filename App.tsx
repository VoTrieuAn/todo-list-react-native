import { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import TodoItem from "./components/TodoItem";

export interface ITodo {
  id: string;
  task: string;
  status: boolean;
}

export default function App() {
  const [todo, setTodo] = useState("");
  const [listTodo, setListTodo] = useState<ITodo[]>([
    { id: "1", task: "Learn React Native", status: false },
    { id: "2", task: "Build a Todo App", status: false },
    { id: "3", task: "Profit!", status: false },
  ]);

  const handlerAddTodo = () => {
    if (!todo) {
      Alert.alert("Warning", "Please enter your task!");
      return;
    }
    setListTodo([
      ...listTodo,
      { id: Date.now().toString(), task: todo, status: false },
    ]);
    setTodo("");
  };

  const handlerDeleteTodo = (id: string) => {
    Alert.alert("Warning", "Are you sure to delete this task?", [
      {
        text: "Cancel",
      },
      {
        text: "OK",
        onPress: () =>
          setListTodo((prev) => listTodo.filter((item) => item.id !== id)),
      },
    ]);
  };

  const handlerChangeStatusTodo = (id: string, type: string) => {
    Alert.alert(
      "Info",
      `Are you sure ${type === "confirm" ? "confirm" : "undo"} task?`,
      [
        {
          text: "Cancel",
        },
        {
          text: "Confirm",
          onPress: () =>
            setListTodo((prev) =>
              listTodo.map((todo) =>
                todo.id === id ? { ...todo, status: !todo.status } : todo
              )
            ),
        },
      ]
    );
  };

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <View style={styles.container}>
        {/* Header */}
        <Text style={styles.header}>Todo App</Text>

        {/* Form */}
        <View>
          <TextInput
            onChangeText={(value) => setTodo(value)}
            value={todo}
            style={styles.todoInput}
            placeholder="Enter your task..."
          />
          <Button title="Add" onPress={handlerAddTodo} />
        </View>
        {/* List todo */}
        <View style={styles.todo}>
          <FlatList
            data={listTodo}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TodoItem
                item={item}
                handlerDeleteTodo={handlerDeleteTodo}
                handlerChangeStatusTodo={handlerChangeStatusTodo}
              />
            )}
          />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 50,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderBottomColor: "gray",
    backgroundColor: "#fff",
  },

  todoInput: {
    marginVertical: 16,
    borderWidth: 1,
    borderColor: "gray",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
  },

  header: {
    backgroundColor: "green",
    paddingHorizontal: 20,
    textAlign: "center",
    fontSize: 32,
    fontWeight: "500",
    color: "white",
    borderRadius: 10,
  },

  todo: {
    marginTop: 20,
    flex: 1,
  },
});
