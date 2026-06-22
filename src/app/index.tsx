import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function TaskFlow() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={headerStyles.headerContainer}>
        <Text style={headerStyles.headerTitle}>TaskFlow</Text>
      </View>

      {/* Input Row */}
      <View style={styles.inputRow}>
        <TextInput
          placeholder="Enter Task"
          placeholderTextColor="#888"
          style={styles.input}
        />

        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addIcon}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Static Tasks */}
      <View style={styles.taskList}>
        <View style={styles.taskRow}>
          <Text style={styles.checkbox}>☐</Text>
          <Text style={styles.taskText}>Study React Native</Text>
        </View>

        <View style={styles.taskRow}>
          <Text style={styles.checkbox}>☐</Text>
          <Text style={styles.taskText}>Finish Assignment</Text>
        </View>
      </View>
    </View>
  );
}

/* Header Styles Group */
const headerStyles = StyleSheet.create({
  headerContainer: {
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#222",
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingTop: 70,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },

  input: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginRight: 10,
  },

  addButton: {
    width: 50,
    height: 50,
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  addIcon: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },

  taskList: {
    gap: 15,
  },

  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9F9F9",
    padding: 15,
    borderRadius: 12,
  },

  checkbox: {
    fontSize: 22,
    color: "#555",
  },

  taskText: {
    marginLeft: 12,
    fontSize: 16,
    color: "#333",
  },
});
