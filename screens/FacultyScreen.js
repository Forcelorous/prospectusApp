import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // install if not already
import CourseCard from '../components/CourseCard';

export default function FacultyScreen({ route }) {
  const { faculty } = route.params;
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.header}>{faculty.name}</Text>
      <FlatList
        style={{ flex: 1 }}
        data={faculty.courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CourseCard course={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    padding: 15,
    backgroundColor: '#007AFF',
    color: '#fff',
    textAlign: 'center',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  list: {
    padding: 10,
    paddingBottom: 40,
  },
});