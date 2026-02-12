import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const AnalyticsScreens = () => {
  return (
      <LinearGradient colors={['#e8eaf6', '#f5f7fa', '#cfd8dc']} style={styles.gradient}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.text}>Analytics Screen</Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  card: {
    backgroundColor: '#f5f7fa',
    borderRadius: 24,
    padding: 36,
    alignItems: 'center',
    shadowColor: '#cfd8dc',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
    minWidth: 300,
    maxWidth: 370,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2193b0',
    letterSpacing: 1.5,
    textShadowColor: '#6dd5ed88',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 10,
  },
});

export default AnalyticsScreens;
