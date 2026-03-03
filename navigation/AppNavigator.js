import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import HomeScreen from '../screens/HomeScreen';
import FacultyScreen from '../screens/FacultyScreen';
import QuizScreen from '../screens/QuizScreen';
import CourseSelectionScreen from '../screens/CourseSelectionScreen';
import CourseDetailScreen from '../screens/CourseDetailScreen';
import AllFaculties from '../screens/AllFaculties';
import ChatbotScreen from '../screens/ChatbotScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: 'Home',
            headerRight: () => (
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginRight: 15,
                }}
                onPress={() => navigation.navigate('Chatbot')}
              >
                <Ionicons name="chatbubble-outline" size={22} color="#000" />
                <Text
                  style={{
                    marginLeft: 5,
                    fontSize: 16,
                    color: '#000',
                  }}
                >
                  Chatbot
                </Text>
              </TouchableOpacity>
            ),
            headerTitleStyle: { color: '#000' }, // ensure visible on Android
            headerStyle: { backgroundColor: '#f9f9f9' }, // light background
          })}
        />
        <Stack.Screen
          name="Faculty"
          component={FacultyScreen}
          options={({ route }) => ({ title: route.params.faculty.name })}
        />
        <Stack.Screen
          name="AllFaculties"
          component={AllFaculties}
          options={{ title: 'All Faculties' }}
        />
        <Stack.Screen
          name="Quiz"
          component={QuizScreen}
          options={{ title: 'Career Guide Quiz' }}
        />
        <Stack.Screen
          name="CourseSelection"
          component={CourseSelectionScreen}
          options={{ title: 'Course Selection Assistant' }}
        />
        <Stack.Screen
          name="CourseDetail"
          component={CourseDetailScreen}
          options={({ route }) => ({ title: route.params.course.name })}
        />
        <Stack.Screen
          name="Chatbot"
          component={ChatbotScreen}
          options={{ title: 'Admissions Chatbot' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
