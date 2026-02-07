import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { colors } from '../theme/colors';

type Message = { id: string; text: string; isUser: boolean };

const SUGGESTIONS = [
  'What should I do during an earthquake?',
  'Where is my nearest safety zone?',
  'How does PREDATOR detect hazards?',
  'Is my area safe right now?',
];

export default function ChatbotScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      text: "Hi! I'm your PREDATOR AI safety guide. I can help you navigate the app, answer safety questions, and provide personalized advice. How can I assist you?",
      isUser: false,
    },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), text: text.trim(), isUser: true };
    setMessages((m) => [...m, userMsg]);
    setInput('');

    // Simulate NLP response
    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(text),
        isUser: false,
      };
      setMessages((m) => [...m, botMsg]);
    }, 600);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <View style={styles.header}>
        <Text style={styles.title}>AI Safety Guide</Text>
        <Text style={styles.subtitle}>NLP-powered • Multilingual • Location-aware</Text>
      </View>

      <ScrollView
        style={styles.messages}
        contentContainerStyle={styles.messagesContent}
        ref={(r) => r?.scrollToEnd({ animated: true })}
      >
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[styles.bubble, msg.isUser ? styles.bubbleUser : styles.bubbleBot]}
          >
            <Text style={[styles.bubbleText, msg.isUser && styles.bubbleTextUser]}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.suggestions}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {SUGGESTIONS.map((s) => (
            <TouchableOpacity key={s} style={styles.suggestionChip} onPress={() => sendMessage(s)}>
              <Text style={styles.suggestionText}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Ask a safety question..."
          placeholderTextColor={colors.text.muted}
          value={input}
          onChangeText={setInput}
          onSubmitEditing={() => sendMessage(input)}
          returnKeyType="send"
        />
        <TouchableOpacity style={styles.sendBtn} onPress={() => sendMessage(input)}>
          <Text style={styles.sendBtnText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

function getBotResponse(q: string): string {
  const lower = q.toLowerCase();
  if (lower.includes('earthquake'))
    return 'During an earthquake: 1) Drop, Cover, Hold. 2) Stay away from windows. 3) If outdoors, move to open area. 4) Follow PREDATOR alerts for nearest safe zones.';
  if (lower.includes('safety zone') || lower.includes('nearest'))
    return 'Use the Hazard Map to find your nearest safety zone. I can also show evacuation routes when you enable location.';
  if (lower.includes('detect') || lower.includes('how'))
    return 'PREDATOR uses multi-modal sensors (MQ-2, MQ-7, BMP-280, etc.) and Edge AI processing under 20ms. Physics, chemistry, and electronics work together for accurate detection.';
  if (lower.includes('safe') || lower.includes('area'))
    return 'Based on current data, your region shows normal metrics. Check the Home dashboard for real-time readings. I\'ll alert you instantly if any hazard is detected.';
  return 'I\'m here to help with safety questions. Try asking about earthquakes, floods, or how to use the app.';
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background.primary },
  header: { padding: 20, paddingBottom: 12 },
  title: { fontSize: 24, fontWeight: '800', color: colors.text.primary },
  subtitle: { fontSize: 12, color: colors.text.muted, marginTop: 4 },
  messages: { flex: 1 },
  messagesContent: { padding: 20, paddingBottom: 10 },
  bubble: {
    maxWidth: '85%',
    padding: 14,
    borderRadius: 16,
    marginBottom: 12,
    alignSelf: 'flex-start',
  },
  bubbleUser: {
    alignSelf: 'flex-end',
    backgroundColor: colors.accent.primary,
  },
  bubbleBot: {
    backgroundColor: colors.background.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  bubbleText: { color: colors.text.primary, fontSize: 15 },
  bubbleTextUser: { color: colors.text.primary },
  suggestions: { paddingHorizontal: 20, paddingVertical: 8 },
  suggestionChip: {
    backgroundColor: colors.background.card,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  suggestionText: { color: colors.text.secondary, fontSize: 13 },
  inputRow: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
  },
  input: {
    flex: 1,
    backgroundColor: colors.background.card,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: colors.text.primary,
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  sendBtn: {
    backgroundColor: colors.accent.primary,
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 12,
  },
  sendBtnText: { color: colors.text.primary, fontWeight: '700', fontSize: 16 },
});
