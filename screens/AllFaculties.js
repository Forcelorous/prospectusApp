import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import FacultyCard from '../components/FacultyCard';
import faculties from '../data/faculties';

export default function AllFaculties({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={faculties}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <FacultyCard
            faculty={item}
            onPress={() => navigation.navigate('Faculty', { faculty: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
});
