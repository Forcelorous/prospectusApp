import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function QuizScreen() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  const questions = [
    {
      text: 'Which activity excites you most?',
      options: [
        'Coding & Tech',
        'Design & Creativity',
        'Business & Management',
        'Media & Communication',
        'Architecture & Building',
      ],
    },
    {
      text: 'What is your strongest skill?',
      options: [
        'Problem-solving',
        'Artistic expression',
        'Leadership',
        'Storytelling',
        'Technical drawing',
      ],
    },
    {
      text: 'What career path appeals to you?',
      options: [
        'Software Engineer',
        'Graphic Designer',
        'Entrepreneur',
        'Journalist',
        'Architect',
      ],
    },
  ];

  const handleAnswer = (option) => {
    setAnswers([...answers, option]);
    if (step < questions.length - 1) {
      setStep(step + 1);
    }
  };

  const getResult = () => {
    const choice = answers[0];
    if (choice?.includes('Coding')) return 'Faculty of ICT';
    if (choice?.includes('Design')) return 'Faculty of Design Innovation';
    if (choice?.includes('Business')) return 'Faculty of Business and Globalization';
    if (choice?.includes('Media')) return 'Faculty of Communication, Media and Broadcasting';
    if (choice?.includes('Architecture')) return 'Faculty of Architecture and the Built Environment';
    return 'Explore all faculties to find your fit!';
  };

  const restartQuiz = () => {
    setStep(0);
    setAnswers([]);
  };

  return (
    <View style={styles.container}>
      {step < questions.length ? (
        <>
          <View style={styles.progressContainer}>
            <Text style={styles.progressText}>
              Question {step + 1} of {questions.length}
            </Text>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${((step + 1) / questions.length) * 100}%` },
                ]}
              />
            </View>
          </View>

          <Text style={styles.question}>{questions[step].text}</Text>
          {questions[step].options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.optionButton}
              onPress={() => handleAnswer(option)}
            >
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </>
      ) : (
        <View style={styles.resultContainer}>
          <Text style={styles.result}>Suggested Path: {getResult()}</Text>
          <TouchableOpacity style={styles.restartButton} onPress={restartQuiz}>
            <Text style={styles.restartText}>Restart Quiz</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9' },
  progressContainer: { marginBottom: 20 },
  progressText: { fontSize: 14, color: '#555', marginBottom: 5 },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: { height: 8, backgroundColor: '#007AFF' },
  question: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  optionButton: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  optionText: { fontSize: 16, color: '#007AFF', textAlign: 'center' },
  resultContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  result: { fontSize: 22, fontWeight: 'bold', color: '#007AFF', textAlign: 'center', marginBottom: 30 },
  restartButton: { backgroundColor: '#007AFF', padding: 15, borderRadius: 30 },
  restartText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});