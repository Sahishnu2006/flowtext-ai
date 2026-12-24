import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import VoiceScreen from './screens/VoiceScreen';
import FlowchartScreen from './screens/FlowchartScreen';
import PDFScreen from './screens/PDFScreen';
import MindMapScreen from './screens/MindMapScreen';
import PPTScreen from './screens/PPTScreen';
import SummaryScreen from './screens/SummaryScreen';
import FlashcardsScreen from './screens/FlashcardsScreen';

const Stack = createNativeStackNavigator();
export default function App() {
  return <NavigationContainer theme={DarkTheme}><Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#10172A' }, headerTintColor: '#fff', contentStyle: { backgroundColor: '#10172A' } }}>
    <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Voice" component={VoiceScreen} options={{ title: 'Voice to Text' }} />
    <Stack.Screen name="Flowchart" component={FlowchartScreen} options={{ title: 'Text to Flowchart' }} />
    <Stack.Screen name="PDF" component={PDFScreen} options={{ title: 'Text to PDF' }} />
    <Stack.Screen name="MindMap" component={MindMapScreen} options={{ title: 'Text to Mind Map' }} />
    <Stack.Screen name="PPT" component={PPTScreen} options={{ title: 'Text to Presentation' }} />
    <Stack.Screen name="Summary" component={SummaryScreen} options={{ title: 'Text to Summary' }} />
    <Stack.Screen name="Flashcards" component={FlashcardsScreen} options={{ title: 'Text to Flashcards' }} />
  </Stack.Navigator></NavigationContainer>;
}
