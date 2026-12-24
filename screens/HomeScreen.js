import React from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const features = [
  { name: 'Voice to Text', detail: 'Transcribe a recording', icon: 'mic-outline', screen: 'Voice' },
  { name: 'Text to Flowchart', detail: 'Turn steps into a process', icon: 'git-network-outline', screen: 'Flowchart' },
  { name: 'Text to Flashcards', detail: 'Make study cards from notes', icon: 'albums-outline', screen: 'Flashcards' },
  { name: 'Text to Presentation', detail: 'Build a slide deck', icon: 'easel-outline', screen: 'PPT' },
  { name: 'Text to PDF', detail: 'Create a shareable document', icon: 'document-text-outline', screen: 'PDF' },
  { name: 'Text to Summary', detail: 'Get the key ideas', icon: 'reader-outline', screen: 'Summary' },
  { name: 'Text to Mind Map', detail: 'See how ideas connect', icon: 'share-social-outline', screen: 'MindMap' },
];

export default function HomeScreen({ navigation }) {
  return <LinearGradient colors={['#10172A', '#171E35', '#29214A']} style={styles.background}><ScrollView contentContainerStyle={styles.content}>
    <Text style={styles.kicker}>YOUR IDEAS, IN FLOW</Text><Text style={styles.title}>FlowText AI</Text><Text style={styles.subtitle}>One place to turn words into useful work.</Text>
    <View style={styles.grid}>{features.map((item) => <TouchableOpacity accessibilityRole="button" key={item.screen} style={styles.card} onPress={() => navigation.navigate(item.screen)}><View style={styles.icon}><Ionicons name={item.icon} size={23} color="#C7BCFF" /></View><View style={styles.copy}><Text style={styles.cardTitle}>{item.name}</Text><Text style={styles.detail}>{item.detail}</Text></View><Ionicons name="chevron-forward" size={18} color="#929AB0" /></TouchableOpacity>)}</View>
  </ScrollView></LinearGradient>;
}
const styles = StyleSheet.create({ background: { flex: 1 }, content: { padding: 22, paddingTop: 65, paddingBottom: 36 }, kicker: { color: '#A99BFF', fontSize: 12, fontWeight: '700', letterSpacing: 2 }, title: { color: '#F6F5FF', fontSize: 38, fontWeight: '800', marginTop: 10 }, subtitle: { color: '#B8BED0', fontSize: 16, marginTop: 7, marginBottom: 26 }, grid: { gap: 12 }, card: { backgroundColor: '#202841', borderColor: '#343D59', borderWidth: 1, borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center' }, icon: { width: 44, height: 44, borderRadius: 13, backgroundColor: '#342E59', alignItems: 'center', justifyContent: 'center' }, copy: { flex: 1, marginLeft: 13 }, cardTitle: { color: '#F4F4FA', fontSize: 15, fontWeight: '700' }, detail: { color: '#AEB6CC', fontSize: 13, marginTop: 4 } });
