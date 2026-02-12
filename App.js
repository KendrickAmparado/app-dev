import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from './Screens/WelcomeScreens';
import LoginScreen from './Screens/LoginScreens';
import SignupScreen from './Screens/SignupScreens';
import MainTabNavigator from './Screens/MainTabNavigator';
import { UserProvider, UserContext } from './UserContext';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <UserProvider>
      <UserContext.Consumer>
        {({ userInfo }) => (
          <NavigationContainer>
            <StatusBar style="auto" />
            <Stack.Navigator 
              initialRouteName="Welcome"
              screenOptions={{
                headerStyle: {
                  backgroundColor: '#4a90e2',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                  fontWeight: 'bold',
                },
              }}
            >
              <Stack.Screen 
                name="Welcome" 
                component={WelcomeScreen}
                options={{ headerShown: false }}
              />
              <Stack.Screen 
                name="Login"
                component={LoginScreen}
                options={{ headerShown: false }}
              />
              <Stack.Screen 
                name="Signup"
                component={SignupScreen}
                options={{ headerShown: false }}
              />
              <Stack.Screen 
                name="Main"
                component={MainTabNavigator}
                options={{ headerShown: false }}
                key={userInfo ? `${userInfo.name || ''}-${userInfo.id || ''}` : 'main'}
              />
            </Stack.Navigator>
          </NavigationContainer>
        )}
      </UserContext.Consumer>
    </UserProvider>
  );
}
// End of App.js
