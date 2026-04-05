import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type Task = {
  id: string;
  text: string;
  completed: boolean;
};

export default function HomeScreen() {
  const [task, setTask] = useState<string>('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const addTask = () => {
    if (task.trim() === '') return;

    if (editingTaskId) {
      setTasks(prev =>
        prev.map(t => (t.id === editingTaskId ? { ...t, text: task } : t))
      );
      setEditingTaskId(null);
    } else {
      setTasks([...tasks, { id: Date.now().toString(), text: task, completed: false }]);
    }

    setTask('');
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(item => item.id !== id));
  };

  const toggleComplete = (id: string) => {
    setTasks(tasks.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const startEditing = (item: Task) => {
    setTask(item.text);
    setEditingTaskId(item.id);
  };

  const renderItem = ({ item }: { item: Task }) => (
    <View style={[styles.taskItem, item.completed && styles.completedTask]}>
      <TouchableOpacity onPress={() => toggleComplete(item.id)}>
        <Text style={styles.checkbox}>{item.completed ? '' : ''}</Text>
      </TouchableOpacity>

      <Text style={[styles.taskText, item.completed && styles.completedText]}>
        {item.text}
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity onPress={() => startEditing(item)} style={styles.editBtn}>
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => deleteTask(item.id)} style={styles.deleteBtn}>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My To-Do App</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter a new task..."
        value={task}
        onChangeText={setTask}
        placeholderTextColor="#888"
      />

      <TouchableOpacity style={styles.button} onPress={addTask}>
        <Text style={styles.buttonText}>{editingTaskId ? 'Save Task' : '+ Add Task'}</Text>
      </TouchableOpacity>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40, backgroundColor: '#f0f4f7' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#333' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 15,
    borderRadius: 10,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#4e9cff',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  completedTask: { backgroundColor: '#d6f5d6' },
  checkbox: { fontSize: 18, marginRight: 10 },
  taskText: { flex: 1, fontSize: 16, color: '#333' },
  completedText: { textDecorationLine: 'line-through', color: '#777' },
  actions: { flexDirection: 'row', gap: 10 },
  editBtn: { backgroundColor: '#ffc107', padding: 6, borderRadius: 6 },
  editText: { color: '#fff', fontWeight: 'bold' },
  deleteBtn: { backgroundColor: '#ff6b6b', padding: 6, borderRadius: 6 },
  deleteText: { color: '#fff', fontWeight: 'bold' },
});