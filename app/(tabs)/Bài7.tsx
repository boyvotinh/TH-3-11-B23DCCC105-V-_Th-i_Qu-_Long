import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Keyboard,
  Alert,
} from 'react-native';

export default function Bai7Screen() {
  const [task, setTask] = useState('');
  const [taskList, setTaskList] = useState([
    { id: '1', text: 'Học React Native' },
  ]);
  const handleAddTask = () => {
    if (task.trim().length === 0) {
      Alert.alert('Lỗi', 'Vui lòng nhập tên công việc!');
      return;
    }
    const newTask = {
      id: Date.now().toString(),
      text: task.trim(),
    };
    setTaskList([newTask, ...taskList]);
    setTask('');
    Keyboard.dismiss();
  };
  const handleDeleteTask = (id: string) => {
    setTaskList(taskList.filter((item) => item.id !== id));
  };
  const renderItem = ({ item }: { item: { id: string; text: string } }) => (
    <View style={styles.taskItem}>
      <Text style={styles.taskText}>{item.text}</Text>
      <TouchableOpacity onPress={() => handleDeleteTask(item.id)} style={styles.deleteButton}>
        <Text style={styles.deleteText}>X</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Danh sách công việc</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập công việc mới..."
          value={task}
          onChangeText={setTask}
        />
        <Button title="Thêm" onPress={handleAddTask} />
      </View>
      <FlatList
        data={taskList}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    fontSize: 16,
  },
  list: {
    flex: 1,
    paddingHorizontal: 20,
  },
  taskItem: {
    backgroundColor: '#f9f9f9',
    padding: 20,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 10,
  },
  taskText: {
    fontSize: 16,
    flex: 1,
  },
  deleteButton: {
    marginLeft: 15,
    padding: 5,
  },
  deleteText: {
    color: 'red',
    fontSize: 18,
    fontWeight: 'bold',
  },
});