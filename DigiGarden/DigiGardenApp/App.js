import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginPage from './LoginPage';
import HomeDashboard from './HomeDashboard';
import Step1MarkSampleLocation from './Step1MarkSampleLocation';
import Step2TakeTestSample from './Step2TakeTestSample';
import AnalysisResults from './AnalysisResults';
import TestHistory from './TestHistory';
import FieldManagement from './FieldManagement';
import AddNewField from './AddNewField';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginPage} />
        <Stack.Screen name="Home" component={HomeDashboard} />
        <Stack.Screen name="MarkLocation" component={Step1MarkSampleLocation} />
        <Stack.Screen name="TakeSample" component={Step2TakeTestSample} />
        <Stack.Screen name="Results" component={AnalysisResults} />
        <Stack.Screen name="History" component={TestHistory} />
        <Stack.Screen name="Fields" component={FieldManagement} />
        <Stack.Screen name="AddField" component={AddNewField} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
