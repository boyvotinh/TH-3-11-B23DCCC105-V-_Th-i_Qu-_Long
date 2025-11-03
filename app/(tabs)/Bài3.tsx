import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function Bai3Screen() {
  return (
    <View style={styles.container}>
        <Image
                  source={require('@/assets/images/react-logo.png')}
                  style={styles.logo}
                />
      <Text style={styles.title}>Hello React Native</Text>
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
  logo: {
    width: 150,
    height:150,
    marginBottom:20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
});