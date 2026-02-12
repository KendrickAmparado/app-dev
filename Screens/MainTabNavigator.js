import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './HomeScreens';
import AnalyticsScreen from './AnalyticsScreens';
import SettingsScreen from './SettingsScreens';
import ProfileScreen from './ProfileScreens';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

const MainTabNavigator = ({ route }) => {
  // Get userInfo from route.params if available
  const userInfo = route?.params?.userInfo;
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = 'home-outline';
          } else if (route.name === 'Analytics') {
            iconName = 'analytics-outline';
          } else if (route.name === 'Settings') {
            iconName = 'settings-outline';
          } else if (route.name === 'Profile') {
            iconName = 'person-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2193b0',
        tabBarInactiveTintColor: '#6dd5ed',
        tabBarStyle: {
          backgroundColor: '#f8fcff',
          borderTopWidth: 0,
          elevation: 10,
          height: 60,
          paddingBottom: 6,
          paddingTop: 6,
          borderTopColor: '#2193b0',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
