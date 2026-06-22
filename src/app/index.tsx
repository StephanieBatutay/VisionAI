import { useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export default function TaskFlow() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      text: "Study React Native",
      completed: false,
    },
    {
      id: "2",
      text: "Finish Assignment",
      completed: false,
    },
  ]);

  const addTask = () => {
    if (!task.trim()) {
      Alert.alert("Empty Task", "Please enter a task.");
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      text: task.trim(),
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTask("");
  };

  const toggleTask = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prevTasks) => prevTasks.filter((item) => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskFlow</Text>
      <Text style={styles.subtitle}>Organize your tasks efficiently</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter a task..."
          placeholderTextColor="#999"
          value={task}
          onChangeText={setTask}
          style={styles.input}
        />

        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>My Tasks ({tasks.length})</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tasks available.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.taskCard}>
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => toggleTask(item.id)}
            >
              <Text style={styles.checkbox}>{item.completed ? "☑" : "☐"}</Text>
            </TouchableOpacity>

            <Text
              style={[styles.taskText, item.completed && styles.completedTask]}
            >
              {item.text}
            </Text>

            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.deleteButton}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FC",
    paddingTop: 70,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#1E293B",
  },

  subtitle: {
    fontSize: 15,
    color: "#64748B",
    marginTop: 5,
    marginBottom: 25,
  },

  inputContainer: {
    flexDirection: "row",
    marginBottom: 25,
  },

  input: {
    flex: 1,
    height: 55,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingHorizontal: 15,
    fontSize: 16,
    marginRight: 10,
    elevation: 2,
  },

  addButton: {
    backgroundColor: "#4F46E5",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 22,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 15,
  },

  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
  },

  checkboxContainer: {
    marginRight: 12,
  },

  checkbox: {
    fontSize: 24,
    color: "#4F46E5",
  },

  taskText: {
    flex: 1,
    fontSize: 16,
    color: "#334155",
  },

  completedTask: {
    textDecorationLine: "line-through",
    color: "#94A3B8",
  },

  deleteButton: {
    fontSize: 20,
  },

  emptyText: {
    textAlign: "center",
    color: "#94A3B8",
    marginTop: 40,
    fontSize: 16,
  },
});
