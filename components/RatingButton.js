import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function RatingButton({ onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>Rate +1</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: '#007AFF', padding: 10, borderRadius: 6, marginTop: 8 },
  text: { color: '#fff', textAlign: 'center', fontWeight: 'bold' }
});
