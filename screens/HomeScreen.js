import React from 'react';
import { ScrollView, View, Image, StyleSheet, Text, Button, ImageBackground, Linking, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }) {
  const openWebsite = () => {
    Linking.openURL('https://www.portal.co.ls');
  };

  const callNumber = (number) => {
    Linking.openURL(`tel:${number}`);
  };

  return (
    <ImageBackground
      source={require('../assets/images/home_bg.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* Logo + Title */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/school_logo.jpg')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>Welcome to Limkokwing University</Text>
          <Text style={styles.subtitle}>Prospectus App for New Intake</Text>
        </View>

        {/* Welcome Message */}
        <View style={styles.welcomeBox}>
          <Text style={styles.welcomeText}>
            🎓 Congratulations on joining Limkokwing University! 
            This app will guide you through faculties, courses, and 
            career tools to help you discover the best path for your future.
          </Text>
        </View>

        {/* Website + Toll-Free Links */}
        <View style={styles.linkBox}>
          <TouchableOpacity onPress={openWebsite}>
            <Text style={styles.linkText}>🌐 Visit portal.co.ls</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => callNumber('80022066')}>
            <Text style={styles.linkText}>📞 Toll Free: 80022066</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => callNumber('80022088')}>
            <Text style={styles.linkText}>📞 Toll Free: 80022088</Text>
          </TouchableOpacity>
        </View>

        {/* Navigation Buttons */}
        <View style={styles.buttonGroup}>
          <Button
            title="Explore Faculties"
            onPress={() => navigation.navigate('AllFaculties')}
            color="#FF9500"
          />
          <View style={{ marginTop: 10 }} />
          <Button
            title="Take Career Guide Quiz"
            onPress={() => navigation.navigate('Quiz')}
            color="#007AFF"
          />
          <View style={{ marginTop: 10 }} />
          <Button
            title="Course Selection Assistant"
            onPress={() => navigation.navigate('CourseSelection')}
            color="#34C759"
          />
        </View>

        {/* Enrol Now CTA */}
        <View style={styles.enrolBox}>
          <TouchableOpacity onPress={openWebsite}>
            <Text style={styles.enrolText}>🚀 ENROL NOW</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  container: { paddingVertical: 40 },
  logoContainer: { alignItems: 'center', marginBottom: 30 },
  logo: {
    width: 160, height: 160, marginBottom: 15,
    borderRadius: 80, borderWidth: 2, borderColor: '#fff',
  },
  title: {
    fontSize: 26, fontWeight: 'bold',
    color: '#fff', textAlign: 'center',
  },
  subtitle: {
    fontSize: 16, color: '#ddd', textAlign: 'center', marginTop: 5,
  },
  welcomeBox: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 15,
    borderRadius: 10,
  },
  welcomeText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 22,
  },
  linkBox: {
    marginTop: 20,
    marginHorizontal: 20,
    padding: 15,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 10,
  },
  linkText: {
    fontSize: 16,
    color: '#FFD700',
    textAlign: 'center',
    marginVertical: 5,
    fontWeight: '600',
  },
  buttonGroup: { marginTop: 30, marginHorizontal: 40 },
  enrolBox: {
    marginTop: 40,
    alignItems: 'center',
  },
  enrolText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00FF00',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
});
