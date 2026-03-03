import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import faculties from '../data/faculties';

export default function CourseSelectionScreen() {
  const [mathGrade, setMathGrade] = useState('');
  const [englishGrade, setEnglishGrade] = useState('');
  const [totalPasses, setTotalPasses] = useState('');
  const [eligibleCourses, setEligibleCourses] = useState([]);
  const [eligibilityLevel, setEligibilityLevel] = useState('');
  const navigation = useNavigation();

  // Convert letter grade to numeric value for comparison
  const gradeToNumber = (grade) => {
    const map = { A: 1, B: 2, C: 3, D: 4, E: 5, F: 6 };
    return map[grade?.toUpperCase()] || 99; // 99 for invalid grade
  };

  const checkEligibility = () => {
    const mathNum = gradeToNumber(mathGrade);
    const englishNum = gradeToNumber(englishGrade);
    const passes = parseInt(totalPasses);

    if (isNaN(passes) || passes <= 0) {
      Alert.alert('Invalid Input', 'Please enter a valid number of passes.');
      return;
    }

    // Determine the highest level the student qualifies for
    let level = null;
    if (passes >= 3 && mathNum <= 3 && englishNum <= 4) {
      level = 'Degree';
    } else if (passes >= 4 && mathNum <= 4 && englishNum <= 4) {
      level = 'Diploma';
    } else if (passes >= 4) {
      level = 'Certificate';
    } else {
      Alert.alert('Sorry', 'You do not meet the minimum requirements for any programme.');
      setEligibleCourses([]);
      setEligibilityLevel('');
      return;
    }

    setEligibilityLevel(level);

    // Collect all courses that match this level from all faculties
    const matched = [];
    faculties.forEach((faculty) => {
      faculty.courses.forEach((course) => {
        if (course.level === level) {
          matched.push({ ...course, facultyName: faculty.name });
        }
      });
    });

    setEligibleCourses(matched);
  };

  const renderCourseItem = ({ item }) => (
    <TouchableOpacity
      style={styles.courseItem}
      onPress={() => navigation.navigate('CourseDetail', { course: item })}
    >
      <Text style={styles.courseName}>{item.name}</Text>
      <Text style={styles.facultyName}>{item.facultyName}</Text>
      <Text style={styles.courseDesc} numberOfLines={2}>
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Course Selection Assistant</Text>

      <TextInput
        style={styles.input}
        placeholder="Maths Grade (e.g. C, D, E)"
        value={mathGrade}
        onChangeText={setMathGrade}
        autoCapitalize="characters"
      />
      <TextInput
        style={styles.input}
        placeholder="English Grade (e.g. C, D, E)"
        value={englishGrade}
        onChangeText={setEnglishGrade}
        autoCapitalize="characters"
      />
      <TextInput
        style={styles.input}
        placeholder="Total Passes"
        keyboardType="numeric"
        value={totalPasses}
        onChangeText={setTotalPasses}
      />

      <Button title="Check Eligibility" onPress={checkEligibility} color="#007AFF" />

      {eligibleCourses.length > 0 && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultHeader}>
            You qualify for {eligibilityLevel} programmes:
          </Text>
          <FlatList
            data={eligibleCourses}
            keyExtractor={(item) => item.id}
            renderItem={renderCourseItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9' },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#007AFF',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  resultContainer: { flex: 1, marginTop: 20 },
  resultHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  list: { paddingBottom: 20 },
  courseItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  courseName: { fontSize: 16, fontWeight: 'bold', color: '#007AFF' },
  facultyName: { fontSize: 14, color: '#555', marginVertical: 2 },
  courseDesc: { fontSize: 14, color: '#666' },
});