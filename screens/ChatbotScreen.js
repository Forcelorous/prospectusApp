import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GiftedChat } from 'react-native-gifted-chat';

export default function ChatbotScreen() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: '👋 Hi! Welcome to Limkokwing University. How can we help you today?',
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'Admissions Bot',
        },
      },
    ]);
  }, []);

  const onSend = useCallback((newMessages = []) => {
    setMessages((previousMessages) =>
      GiftedChat.append(previousMessages, newMessages)
    );

    const userMessage = newMessages[0].text.toLowerCase();
    let botReply = '';

    if (userMessage.includes('faculty')) {
      botReply =
        'We have faculties in IT, Business, Multimedia, and more. Would you like to explore them?';
    } else if (userMessage.includes('enrol')) {
      botReply =
        'You can enrol now via 🌐 https://www.portal.co.ls or call toll-free 80022066 / 80022088.';
    } else if (userMessage.includes('course')) {
      botReply =
        'We offer a wide range of courses. Try the Course Selection Assistant for personalized guidance.';
    } else {
      botReply =
        'I’m here to help with faculties, courses, and enrolment. What would you like to know?';
    }

    setMessages((previousMessages) =>
      GiftedChat.append(previousMessages, [
        {
          _id: Math.random(),
          text: botReply,
          createdAt: new Date(),
          user: { _id: 2, name: 'Admissions Bot' },
        },
      ])
    );
  }, []);

  return (
    <View style={styles.container}>
      {/* Label at the top */}
      <Text style={styles.header}>🤖 Admissions Chatbot</Text>

      {/* Chat interface */}
      <GiftedChat
        messages={messages}
        onSend={onSend}
        user={{ _id: 1 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 10,
    backgroundColor: '#f0f0f0',
    color: '#333',
  },
});
