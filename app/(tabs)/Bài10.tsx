import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Button,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
interface Student {
  id: string;
  name: string;
  mssv: string;
  lop: string;
}
type ViewMode = 'list' | 'add' | 'detail';
const MOCK_STUDENTS: Student[] = [
];

export default function Bai10Screen() {
  const [studentList, setStudentList] = useState<Student[]>(MOCK_STUDENTS);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [name, setName] = useState('');
  const [mssv, setMssv] = useState('');
  const [lop, setLop] = useState('');
  const handleAddStudent = () => {
    if (!name || !mssv || !lop) {
      Alert.alert('Lỗi', 'Vui lòng nhập đủ thông tin');
      return;
    }
    const newStudent: Student = {
      id: Date.now().toString(),
      name: name.trim(),
      mssv: mssv.trim(),
      lop: lop.trim(),
    };
    setStudentList([newStudent, ...studentList]);
    setViewMode('list');
    setName('');
    setMssv('');
    setLop('');
  };
  const handleViewDetail = (student: Student) => {
    setSelectedStudent(student);
    setViewMode('detail');
  };
  const renderListView = () => (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách Sinh viên</Text>
      <Button title="Thêm sinh viên mới" onPress={() => setViewMode('add')} />
      <FlatList
        data={studentList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.itemContainer} 
            onPress={() => handleViewDetail(item)}
          >
            <Text style={styles.itemTitle}>{item.name}</Text>
            <Text style={styles.itemSubtitle}>Lớp: {item.lop}</Text>
          </TouchableOpacity>
        )}
        style={styles.list}
      />
    </View>
  );
  const renderDetailView = () => {
    if (!selectedStudent) return null;
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Chi tiết Sinh viên</Text>
        <View style={styles.detailCard}>
          <Text style={styles.detailName}>{selectedStudent.name}</Text>
          <Text style={styles.detailInfo}>MSSV: {selectedStudent.mssv}</Text>
          <Text style={styles.detailInfo}>Lớp: {selectedStudent.lop}</Text>
        </View>
        <Button title="Quay lại Danh sách" onPress={() => setViewMode('list')} />
      </View>
    );
  };
  const renderAddFormView = () => (
    <View style={styles.container}>
      <Text style={styles.title}>Thêm Sinh viên mới</Text>
      <Text style={styles.label}>Họ tên:</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />
      <Text style={styles.label}>MSSV:</Text>
      <TextInput style={styles.input} value={mssv} onChangeText={setMssv}/>
      <Text style={styles.label}>Lớp:</Text>
      <TextInput style={styles.input} value={lop} onChangeText={setLop}/>
      <View style={styles.buttonRow}>
        <Button title="Hủy" onPress={() => setViewMode('list')} color="red" />
        <Button title="Lưu Sinh Viên" onPress={handleAddStudent} />
      </View>
    </View>
  );
  return (
    <SafeAreaView style={styles.safeArea}>
      {viewMode === 'list' && renderListView()}
      {viewMode === 'add' && renderAddFormView()}
      {viewMode === 'detail' && renderDetailView()}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  list: {
    marginTop: 20,
  },
  itemContainer: {
    backgroundColor: '#f9f9f9',
    padding: 20,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee'
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  itemSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    marginTop: 15,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  detailCard: {
    backgroundColor: '#f0f8ff',
    borderRadius: 10,
    padding: 25,
    marginBottom: 30,
    alignItems: 'center',
  },
  detailName: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  detailInfo: {
    fontSize: 20,
    marginVertical: 5,
    color: '#333'
  },
});