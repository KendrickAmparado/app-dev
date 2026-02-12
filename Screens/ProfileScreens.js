import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { UserContext } from '../UserContext';

const ProfileScreen = ({ navigation }) => {
  const { userInfo } = useContext(UserContext);
  const displayUser = userInfo || { name: 'Unknown User', id: 'N/A' };

  return (
    <LinearGradient colors={['#e8eaf6', '#f5f7fa', '#cfd8dc']} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.content}>
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <TouchableOpacity
                  style={styles.backButton}
                  onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Home')}
                  activeOpacity={0.85}
                >
                  <Text style={styles.backButtonText}>{'< Back'}</Text>
                </TouchableOpacity>
                <Text style={styles.profileTitle}>User Profile</Text>
              </View>
              <Image source={require('../assets/user.png')} style={{ width: 160, height: 160, marginVertical: 16, alignSelf: 'center' }} resizeMode="contain" />
              <View style={styles.infoContainer}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>Name:</Text>
                  <Text style={styles.infoValue}>{displayUser.name || 'Not provided'}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>ID:</Text>
                  <Text style={styles.infoValue}>{displayUser.id || displayUser.email || 'Not provided'}</Text>
                </View>
                {userInfo.email && (
                  <View style={styles.infoItem}>
                    <Text style={styles.infoLabel}>Email:</Text>
                    <Text style={styles.infoValue}>{userInfo.email}</Text>
                  </View>
                )}
              </View>
              <View style={styles.buttonContainer}>
                <TouchableOpacity 
                  style={styles.logoutButton}
                  onPress={() => {
                    navigation.reset({
                      index: 0,
                      routes: [{ name: 'Welcome' }],
                    });
                  }}
                  activeOpacity={0.85}
                >
                  <Text style={styles.logoutButtonText}>Logout</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  // headerRow removed, not needed
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 10,
    columnGap: 0,
    justifyContent: 'flex-start',
  },
  backButton: {
    marginRight: 12,
    backgroundColor: '#2193b0',
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 12,
    shadowColor: '#2193b0',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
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
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 10,
  },
  avatarContainer: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#3b4252',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  avatarText: {
    fontSize: 70,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
  },
  profileTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2193b0',
    letterSpacing: 2,
    flex: 1,
    textAlign: 'left',
    flexShrink: 1,
    numberOfLines: 1,
    includeFontPadding: false,
  },
  infoContainer: {
    backgroundColor: '#f5f7fa',
    borderRadius: 12,
    paddingVertical: 2,
    paddingHorizontal: 4,
    marginBottom: 8,
    width: '100%',
    elevation: 2,
    shadowColor: '#cfd8dc',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2193b0',
  },
  infoValue: {
    fontSize: 16,
    color: '#232a34',
    width: '100%',
    textAlign: 'left',
    flexWrap: 'wrap',
    paddingLeft: 8,
  },
  buttonContainer: {
    marginTop: 24,
    alignItems: 'center',
  },
  logoutButton: {
    backgroundColor: '#d32f2f',
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
    width: 180,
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
});

export default ProfileScreen;