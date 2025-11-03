import { Link } from 'expo-router'; // 1. Import Link
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Xin chào React Native</Text>

      {/* 2. Dùng <Link> để điều hướng.
        href="/profile" sẽ trỏ đến file /app/profile.tsx
      */}
      <Link href="/profile" style={styles.linkButton}>
        <Text style={styles.linkText}>Xem hồ sơ</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  linkButton: {
    backgroundColor: '#007BFF',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  linkText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});