import { StyleSheet, Text, TouchableOpacity } from "react-native";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  created_at: string;
}

type Props = {
  item: Task;
  onToggle: (item: Task) => void;
  onDelete: (id: string) => void;
};

export default function TaskItem({ item, onToggle, onDelete }: Props) {
  return (
    <TouchableOpacity
      style={styles.taskCard}
      onPress={() => onToggle(item)}
      onLongPress={() => onDelete(item.id)}
    >
      <Text style={styles.checkbox}>{item.completed ? "☑" : "☐"}</Text>

      <Text style={[styles.taskText, item.completed && styles.completedTask]}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
  },
  checkbox: {
    fontSize: 24,
    color: "#4F46E5",
    marginRight: 12,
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
});
