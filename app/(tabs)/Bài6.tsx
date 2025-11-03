import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, SafeAreaView } from 'react-native';

export default function Bai6Screen() {
  const [backgroundColor, setBackgroundColor] = useState('#FFFFFF');
  const getRandomColor = () => {
    const randomHex = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    return `#${randomHex}`;
  };
  const handleChangeColor = () => {
    const newColor = getRandomColor();
    setBackgroundColor(newColor);
  };
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Bài 6: Đổi màu nền</Text>
      <View style={[styles.colorBlock, { backgroundColor: backgroundColor }]} />
      <Button title="Đổi màu" onPress={handleChangeColor} />
    </SafeAreaView>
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
    marginBottom: 30,
  },
  colorBlock: {
    width: 300,
    height: 300,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#999',
    marginBottom: 40,
  },
});