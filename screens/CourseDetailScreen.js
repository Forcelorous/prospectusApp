import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import CourseCard from '../components/CourseCard';

export default function CourseDetailScreen({ route }) {
  const { course } = route.params;

  // Determine requirement description based on course level
  const getRequirementText = (level) => {
    switch (level) {
      case 'Degree':
        return 'Minimum of 4 C grades and 2 D passes including Maths C and English D.';
      case 'Diploma':
        return 'Minimum 3 C passes including Maths D and English D.';
      case 'Certificate':
        return 'Minimum 3 passes.';
      default:
        return 'Contact the faculty for entry requirements.';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <CourseCard course={course} />
      <View style={styles.requirementsContainer}>
        <Text style={styles.requirementsTitle}>Entry Requirements</Text>
        <Text style={styles.requirementsText}>
          Level: {course.level || 'Not specified'}
        </Text>
        <Text style={styles.requirementsText}>
          {getRequirementText(course.level)}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  requirementsContainer: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  requirementsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 8,
  },
  requirementsText: {
    fontSize: 16,
    color: '#333',
    marginVertical: 4,
  },
});