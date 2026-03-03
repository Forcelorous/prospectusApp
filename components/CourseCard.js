import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Video } from 'expo-av';
import { useNavigation } from '@react-navigation/native';

export default function CourseCard({ course }) {
  const [rating, setRating] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const navigation = useNavigation();

  const renderStars = () => {
    let stars = [];
    for (let i = 1; i <= 6; i++) {
      stars.push(
        <TouchableOpacity key={i} onPress={() => setRating(i)}>
          <Ionicons
            name={i <= rating ? 'star' : 'star-outline'}
            size={24}
            color="#FFD700"
            style={{ marginHorizontal: 2 }}
          />
        </TouchableOpacity>
      );
    }
    return stars;
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('CourseDetail', { course })}
      activeOpacity={0.7}
    >
      {!showVideo ? (
        <Image source={course.image} style={styles.image} />
      ) : (
        <Video
          source={course.video}
          style={styles.video}
          useNativeControls
          resizeMode="contain"
          shouldPlay
        />
      )}

      <Text style={styles.name}>{course.name}</Text>
      <Text style={styles.description}>{course.description}</Text>

      <View style={styles.starsContainer}>{renderStars()}</View>

      <TouchableOpacity style={styles.resetButton} onPress={() => setRating(0)}>
        <Text style={styles.resetText}>Reset Rating</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.videoButton}
        onPress={() => setShowVideo(!showVideo)}
      >
        <Text style={styles.videoText}>
          {showVideo ? 'Hide Video' : 'Play Video'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 10,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 10,
  },
  video: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 10,
  },
  name: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  description: { fontSize: 14, color: '#555', marginVertical: 6 },
  starsContainer: { flexDirection: 'row', marginTop: 8 },
  resetButton: {
    backgroundColor: '#FF3B30',
    padding: 8,
    borderRadius: 20,
    marginTop: 8,
  },
  resetText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  videoButton: {
    backgroundColor: '#007AFF',
    padding: 8,
    borderRadius: 20,
    marginTop: 8,
  },
  videoText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});