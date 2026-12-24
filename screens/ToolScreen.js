import React, { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Linking, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { flowtext } from '../sdk/flowtext';

const tools = {
  Summary: { title: 'Text to Summary', hint: 'Paste notes or an article to create a concise summary.', run: flowtext.summarize, label: 'Create summary' },
  Flowchart: { title: 'Text to Flowchart', hint: 'Describe a process, decision tree, or workflow.', run: flowtext.flowchart, label: 'Create flowchart' },
  MindMap: { title: 'Text to Mind Map', hint: 'Paste a topic or notes to organize ideas into a mind map.', run: flowtext.mindmap, label: 'Create mind map' },
  Flashcards: { title: 'Text to Flashcards', hint: 'Paste study notes to turn them into question and answer cards.', run: flowtext.flashcards, label: 'Create flashcards' },
  PPT: { title: 'Text to Presentation', hint: 'Paste your content to generate an editable slide deck.', run: flowtext.slides, label: 'Create slides' },
  PDF: { title: 'Text to PDF', hint: 'Paste the content you want formatted as a PDF document.', run: flowtext.pdf, label: 'Create PDF' },
};

function ResultBody({ result, screen }) {
  if (screen === 'Flashcards' && Array.isArray(result.flashcards)) {
    return <View>{result.flashcards.map((card, index) => <View key={`${index}-${card.question}`} style={styles.item}><Text style={styles.itemLabel}>CARD {index + 1}</Text><Text style={styles.itemTitle}>{card.question}</Text><Text style={styles.itemText}>{card.answer}</Text></View>)}</View>;
  }
  if (screen === 'MindMap' && Array.isArray(result.branches)) {
    return <View><Text style={styles.resultText}>{result.title}</Text>{result.branches.map((branch, index) => <View key={`${index}-${branch.title}`} style={styles.branch}><Text style={styles.itemTitle}>{branch.title}</Text>{branch.children.map((child, childIndex) => <Text key={`${childIndex}-${child}`} style={styles.itemText}>•  {child}</Text>)}</View>)}</View>;
  }
  if (screen === 'Flowchart' && Array.isArray(result.nodes)) {
    return <View><Text style={styles.resultText}>{result.title}</Text>{result.nodes.map((node, index) => <View key={node.id} style={styles.flowNode}><Text style={styles.itemLabel}>{node.type || 'STEP'}{index < result.nodes.length - 1 ? '  ↓' : ''}</Text><Text style={styles.itemTitle}>{node.label}</Text></View>)}</View>;
  }
  if (screen === 'PPT' && Array.isArray(result.slides)) {
    return <View>{result.slides.map((slide, index) => <View key={`${index}-${slide.title}`} style={styles.branch}><Text style={styles.itemLabel}>SLIDE {index + 1}</Text><Text style={styles.itemTitle}>{slide.title}</Text>{slide.bullets.map((bullet, bulletIndex) => <Text key={`${bulletIndex}-${bullet}`} style={styles.itemText}>•  {bullet}</Text>)}</View>)}</View>;
  }
  if (screen === 'Summary' && typeof result.summary === 'string') return <Text selectable style={styles.resultText}>{result.summary}</Text>;
  if (screen === 'PDF') return <Text style={styles.resultText}>Your PDF is ready. Use the button below to open it.</Text>;
  return <Text selectable style={styles.resultText}>{typeof result === 'string' ? result : JSON.stringify(result, null, 2)}</Text>;
}

export default function ToolScreen({ route }) {
  const tool = tools[route.name] || tools.Summary;
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const generate = async () => {
    if (!input.trim()) { setError('Add some text first.'); return; }
    setBusy(true); setError(''); setResult(null);
    try { setResult(await tool.run(input.trim())); }
    catch (e) { setError(e.message || 'Something went wrong.'); }
    finally { setBusy(false); }
  };

  const openArtifact = async () => {
    const url = result?.url || result?.downloadUrl || result?.fileUrl;
    if (!url) return;
    try { await Linking.openURL(url); } catch { Alert.alert('Could not open file', 'The API returned a file URL that this device could not open.'); }
  };

  return (
    <LinearGradient colors={['#10172A', '#171E35', '#29214A']} style={styles.background}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>FLOWTEXT AI</Text>
        <Text style={styles.title}>{tool.title}</Text>
        <Text style={styles.hint}>{tool.hint}</Text>
        <TextInput value={input} onChangeText={setInput} placeholder="Type or paste your text here..." placeholderTextColor="#8E96AC" multiline textAlignVertical="top" style={styles.input} />
        <TouchableOpacity onPress={generate} disabled={busy} style={[styles.button, busy && styles.disabled]}>
          {busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>{tool.label}</Text>}
        </TouchableOpacity>
        {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        {!!result && <View style={styles.result}><Text style={styles.resultTitle}>Result</Text><ResultBody result={result} screen={route.name} />{(result.url || result.downloadUrl || result.fileUrl) && <TouchableOpacity onPress={openArtifact} style={styles.linkButton}><Text style={styles.linkText}>{route.name === 'PPT' ? 'Open presentation' : 'Open generated PDF'}</Text></TouchableOpacity>}</View>}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({ background: { flex: 1 }, content: { padding: 22, paddingTop: 58, paddingBottom: 40 }, eyebrow: { color: '#A99BFF', fontSize: 12, fontWeight: '700', letterSpacing: 2 }, title: { color: '#F6F5FF', fontSize: 30, fontWeight: '800', marginTop: 10 }, hint: { color: '#B8BED0', fontSize: 15, lineHeight: 22, marginTop: 8, marginBottom: 20 }, input: { minHeight: 190, backgroundColor: '#202841', borderColor: '#343D59', borderWidth: 1, borderRadius: 16, padding: 16, color: '#fff', fontSize: 16 }, button: { minHeight: 52, borderRadius: 14, backgroundColor: '#7559E8', alignItems: 'center', justifyContent: 'center', marginTop: 14 }, disabled: { opacity: 0.7 }, buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 }, error: { color: '#FF9C9C', marginTop: 14, lineHeight: 21 }, result: { backgroundColor: '#202841', borderRadius: 16, padding: 16, marginTop: 22 }, resultTitle: { color: '#C7BCFF', fontWeight: '700', marginBottom: 10, fontSize: 17 }, resultText: { color: '#F4F4FA', lineHeight: 23, fontSize: 15 }, item: { backgroundColor: '#2A334D', borderRadius: 12, padding: 13, marginTop: 10 }, branch: { borderLeftWidth: 2, borderLeftColor: '#9B88FF', paddingLeft: 12, marginTop: 14 }, flowNode: { backgroundColor: '#2A334D', borderRadius: 12, padding: 12, marginTop: 8 }, itemLabel: { color: '#A99BFF', fontSize: 11, fontWeight: '700', letterSpacing: 1 }, itemTitle: { color: '#F4F4FA', fontWeight: '700', lineHeight: 21, marginTop: 4 }, itemText: { color: '#D3D6E2', lineHeight: 21, marginTop: 6 }, linkButton: { marginTop: 15, paddingVertical: 10 }, linkText: { color: '#C7BCFF', fontWeight: '700' } });
