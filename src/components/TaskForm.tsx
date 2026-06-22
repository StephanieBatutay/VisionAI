import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  task: string;
  setTask: (text: string) => void;
  onAdd: () => void;
};

export default function TaskForm({ task, setTask, onAdd }: Props) {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        placeholder="Enter a task..."
        placeholderTextColor="#999"
        value={task}
        onChangeText={setTask}
        style={styles.input}
      />

      <TouchableOpacity style={styles.addButton} onPress={onAdd}>
        <Text style={styles.addButtonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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
});
