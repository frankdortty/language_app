import React from 'react';     // ✅ you need this
import { createStackNavigator } from '@react-navigation/stack';

import LandingScreen from './screen/landing';
import LoginScreen from './screen/login';
import PrivacyPolicyScreen from './screen/privacypolicy';
import TermsOfServiceScreen from './screen/TermsOfServiceScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
      <Stack.Navigator initialRouteName="Landing">
        <Stack.Screen 
          name="Landing" 
          component={LandingScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }}
        />
         <Stack.Screen 
          name="PrivacyPolicy" 
          component={PrivacyPolicyScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="TermsOfService" 
          component={TermsOfServiceScreen} 
          options={{ headerShown: false }}
        />
      </Stack.Navigator>

  );
}
