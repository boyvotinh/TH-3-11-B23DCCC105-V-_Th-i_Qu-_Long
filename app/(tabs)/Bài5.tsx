import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Button, Alert, Platform } from 'react-native';
export default function Bai5Screen(){
    const[toan, setToan] = useState('');
    const[hoa, setHoa] = useState('');
    const[ly, setLy] = useState('');
    const[KQ, setKQ] = useState<number | null>(null);
    const handleTinhDiem = () => {
        const diemToan = parseFloat(toan);
        const diemHoa = parseFloat(hoa);
        const diemly = parseFloat(ly);
        if (isNaN(diemToan) || isNaN(diemHoa)|| isNaN(diemly)){
            Alert.alert('Sai', 'vui long nhap lai');
            setKQ(null);
            return;
        }
        const DTB = (diemHoa + diemToan + diemly) / 3;
        setKQ(Number(DTB.toFixed(2)))
    }
    return(
        <View style={styles.container}>
            <Text style={styles.title} >Tính điểm trung bình</Text>
            <Text style={styles.label}>Điểm Toán</Text>
            <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={toan}
            onChangeText={setToan}/>
            <Text style={styles.label}>Điểm Hóa</Text>
            <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={hoa}
            onChangeText={setHoa}/>
            <Text style={styles.label}>Điểm Lý</Text>
            <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={ly}
            onChangeText={setLy}/>
            <Button title="Tính điểm " onPress={handleTinhDiem}/>
            {KQ != null && (
                <View style={styles.resultContainer}>
                    <Text style={styles.resultText}>
                        điểm trung bình là:
                    </Text>
                    <Text style={styles.resultScore}>{KQ}</Text>
                </View>)}
        </View>
    );
}
    const styles = StyleSheet.create({
        container: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#f0f0f0',
        },
        title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
        },
        label: {
            fontSize: 16,
            marginBottom: 5,
        },
        input: {
            height: 50,
            borderColor: '#ccc',
            borderWidth: 1,
            borderRadius: 8,
            paddingHorizontal: 15,
            marginBottom: 20,
            fontSize: 16,
            // Hiệu ứng đổ bóng nhẹ cho input
            ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
                shadowRadius: 2,
            },
            android: {
                elevation: 2,
                backgroundColor: '#fff' // Cần nền trắng để elevation hoạt động
            },
            }),
            },
            resultContainer: {
                marginTop: 30,
                alignItems: 'center',
            },
            resultText: {
                fontSize: 18,
            },
            resultScore: {
                fontSize: 40,
                fontWeight: 'bold',
                color: '#007BFF', // Màu xanh
                marginTop: 10,
            },
        });
