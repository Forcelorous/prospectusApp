import React, { useRef, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { Video } from 'expo-av';

export default function VideoPlayer({ source, isActive }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.playAsync();
      } else {
        videoRef.current.pauseAsync();
      }
    }
  }, [isActive]);

  return (
    <Video
      ref={videoRef}
      source={source}
      style={styles.video}
      useNativeControls
      resizeMode="contain"
    />
  );
}

const styles = StyleSheet.create({
  video: { width: '100%', height: 200, marginTop: 10 }
});
