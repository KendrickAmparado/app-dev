import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const HomeScreen = ({ navigation, route }) => {
  // Get user info from navigation params
  const userInfo = route?.params?.userInfo || {};

  const handleLogout = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Welcome' }],
    });
  };

  return (
    <LinearGradient colors={['#e8eaf6', '#f5f7fa', '#cfd8dc']} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}> 
        <View style={styles.content}>
          <View style={styles.card}>
            <Text style={styles.title}>Welcome!</Text>
            <Text style={styles.subtitle}>
              Hello, {userInfo.name || 'User'}!
            </Text>
            <Text style={styles.subtitle}>
              ::::::::
            </Text>
            <TouchableOpacity
              style={styles.profileButton}
              onPress={() => navigation.navigate('Profile')}
              activeOpacity={0.85}
            >
              <Text style={styles.profileButtonText}>Go to Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.logoutButton}
              onPress={handleLogout}
              activeOpacity={0.85}
            >
              <Text style={styles.logoutButtonText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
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
  profileButton: {
    backgroundColor: '#2193b0',
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
    width: 180,
    marginTop: 20,
    marginBottom: 10,
    shadowColor: '#2193b0',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 7,
  },
  profileButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1.2,
    textShadowColor: '#2193b088',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  logoutButton: {
    backgroundColor: '#d32f2f',
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
    width: 180,
    marginTop: 10,
    shadowColor: '#b71c1c',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 7,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1.2,
    textShadowColor: '#b71c1ccc',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2193b0',
    marginBottom: 10,
    letterSpacing: 1.5,
    textShadowColor: '#6dd5ed88',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#2193b0',
    textAlign: 'center',
    marginTop: 5,
    fontWeight: '500',
  },
});

export default HomeScreen;