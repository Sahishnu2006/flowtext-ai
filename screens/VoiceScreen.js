import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AudioModule, RecordingPresets, setAudioModeAsync, useAudioRecorder, useAudioRecorderState } from 'expo-audio';
import * as FileSystem from 'expo-file-system/legacy';
import { flowtext } from '../sdk/flowtext';

export default function VoiceScreen() {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const recorderState = useAudioRecorderState(recorder);
  const [transcript, setTranscript] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => () => { if (recorderState.isRecording) recorder.stop().catch(() => {}); }, []);

  const toggleRecording = async () => {
    setMessage('');
    try {
      if (recorderState.isRecording) {
        await recorder.stop();
        if (!recorder.uri) throw new Error('Recording file was not created. Please try again.');
        setBusy(true);
        const audio = await FileSystem.readAsStringAsync(recorder.uri, { encoding: FileSystem.EncodingType.Base64 });
        const mimeType = recorder.uri.endsWith('.webm') ? 'audio/webm' : 'audio/mp4';
        const result = await flowtext.transcribe(audio, { mimeType });
        setTranscript(result.text || result.transcript || '');
        if (!result.text && !result.transcript) setMessage('The transcription service returned no text.');
      } else {
        const permission = await AudioModule.requestRecordingPermissionsAsync();
        if (!permission.granted) { setMessage('Microphone permission is required to record audio.'); return; }
        await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true });
        await recorder.prepareToRecordAsync();
        recorder.record();
      }
    } catch (error) {
      setMessage(error.message || 'Could not record or transcribe audio.');
      if (recorderState.isRecording) await recorder.stop().catch(() => {});
    } finally { setBusy(false); }
  };

  return <LinearGradient colors={['#10172A', '#171E35', '#29214A']} style={styles.background}><ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
    <Text style={styles.eyebrow}>VOICE TO TEXT</Text><Text style={styles.title}>Capture your thoughts</Text><Text style={styles.hint}>Record a voice note and send it securely to your configured transcription API.</Text>
    <TouchableOpacity onPress={toggleRecording} disabled={busy} accessibilityRole="button" style={[styles.button, recorderState.isRecording && styles.stop, busy && styles.disabled]}>{busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>{recorderState.isRecording ? 'Stop and transcribe' : 'Start recording'}</Text>}</TouchableOpacity>
    <Text style={styles.label}>Transcript</Text><TextInput value={transcript} onChangeText={setTranscript} placeholder="Your transcript will appear here..." placeholderTextColor="#8E96AC" multiline textAlignVertical="top" style={styles.input} />
    {!!message && <Text accessibilityRole="alert" style={styles.error}>{message}</Text>}
  </ScrollView></LinearGradient>;
}
const styles = StyleSheet.create({ background: { flex: 1 }, content: { padding: 22, paddingTop: 58 }, eyebrow: { color: '#A99BFF', fontSize: 12, fontWeight: '700', letterSpacing: 2 }, title: { color: '#F6F5FF', fontSize: 30, fontWeight: '800', marginTop: 10 }, hint: { color: '#B8BED0', fontSize: 15, lineHeight: 22, marginTop: 8, marginBottom: 22 }, button: { minHeight: 58, borderRadius: 16, backgroundColor: '#7559E8', justifyContent: 'center', alignItems: 'center' }, stop: { backgroundColor: '#C44562' }, disabled: { opacity: 0.7 }, buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 }, label: { color: '#D8D9E5', fontWeight: '700', marginTop: 24, marginBottom: 9 }, input: { minHeight: 210, backgroundColor: '#202841', borderColor: '#343D59', borderWidth: 1, borderRadius: 16, padding: 16, color: '#fff', fontSize: 16 }, error: { color: '#FF9C9C', marginTop: 15, lineHeight: 21 } });
