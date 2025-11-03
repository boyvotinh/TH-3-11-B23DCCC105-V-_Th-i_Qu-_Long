import React from 'react';
import { StyleSheet, Text, View, Image, Platform } from 'react-native';

export default function Bai4Screen() {
  return (
    <View style={styles.screenContainer}>
      <View style={styles.card}>
        <Image source={require('@/assets/images/react-logo.png')} />
        <Text style={styles.name}>Vũ Văn Long</Text>
        <Text style={styles.profession}>Lập trình viên</Text>
        <Text style={styles.contact}>LongVTQ@gmail.com</Text>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  card: {
    width: '85%',
    backgroundColor: '#ffffff',
    padding: 24,
    alignItems: 'center', 
    borderRadius: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20, 
    borderWidth: 2,
    borderColor: '#ddd',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  profession: {
    fontSize: 18,
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 16,
  },
  contact: {
    fontSize: 16,
    color: '#007BFF', 
  },
});