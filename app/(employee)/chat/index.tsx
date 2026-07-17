import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, FlatList, KeyboardAvoidingView, Platform, TextInput as RNTextInput } from 'react-native';
import { Text, useTheme, Surface, IconButton } from 'react-native-paper';
import { ChatMessage } from '@/src/features/chat/types';
import { Button } from '@/src/components/ui/Button';

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: '1', text: 'Hi there! I am your Invariz Virtual Agent. How can I help you today?', sender: 'agent', timestamp: new Date().toISOString() },
];

const SUGGESTED_TOPICS = [
  'Reset Password',
  'Request Hardware',
  'VPN Issues',
  'Check Ticket Status',
];

export default function ChatScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const theme = useTheme();

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate agent response
    setTimeout(() => {
      const agentMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: `I can help you with "${text}". Let me create a ticket for that or guide you to the right catalog item.`,
        sender: 'agent',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, agentMsg]);
      setIsTyping(false);
    }, 1500);
  };

  useEffect(() => {
    // Scroll to bottom when messages change
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages, isTyping]);

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={[styles.messageRow, isUser ? styles.messageRowUser : styles.messageRowAgent]}>
        {!isUser && (
          <View style={[styles.avatar, { backgroundColor: theme.colors.primary }]}>
            <Text style={{ color: 'white', fontWeight: 'bold' }}>VA</Text>
          </View>
        )}
        <Surface 
          style={[
            styles.messageBubble, 
            isUser ? [styles.messageBubbleUser, { backgroundColor: theme.colors.primary }] : styles.messageBubbleAgent
          ]} 
          elevation={1}
        >
          <Text style={{ color: isUser ? 'white' : '#1A1D26' }}>{item.text}</Text>
        </Surface>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: theme.colors.background }]} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold' }}>Virtual Agent</Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.messageList}
        ListFooterComponent={() => (
          <View>
            {isTyping && (
              <View style={[styles.messageRow, styles.messageRowAgent]}>
                <View style={[styles.avatar, { backgroundColor: theme.colors.primary }]}>
                  <Text style={{ color: 'white', fontWeight: 'bold' }}>VA</Text>
                </View>
                <Surface style={[styles.messageBubble, styles.messageBubbleAgent]} elevation={1}>
                  <Text style={{ color: '#1A1D26' }}>Typing...</Text>
                </Surface>
              </View>
            )}
            {messages.length === 1 && !isTyping && (
              <View style={styles.suggestionsContainer}>
                {SUGGESTED_TOPICS.map(topic => (
                  <Button 
                    key={topic} 
                    mode="outlined" 
                    onPress={() => handleSend(topic)}
                    style={styles.suggestionButton}
                  >
                    {topic}
                  </Button>
                ))}
              </View>
            )}
          </View>
        )}
      />

      <View style={[styles.inputContainer, { backgroundColor: 'white' }]}>
        <RNTextInput
          style={styles.input}
          placeholder="Type your message..."
          value={inputText}
          onChangeText={setInputText}
          multiline
        />
        <IconButton
          icon="send"
          iconColor={theme.colors.primary}
          onPress={() => handleSend(inputText)}
          disabled={!inputText.trim() || isTyping}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: 48,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    alignItems: 'center',
    zIndex: 10,
  },
  messageList: {
    padding: 16,
    paddingBottom: 32,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  messageRowUser: {
    justifyContent: 'flex-end',
  },
  messageRowAgent: {
    justifyContent: 'flex-start',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  messageBubble: {
    padding: 12,
    borderRadius: 16,
    maxWidth: '75%',
  },
  messageBubbleUser: {
    borderBottomRightRadius: 4,
  },
  messageBubbleAgent: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 4,
  },
  suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    paddingLeft: 40,
  },
  suggestionButton: {
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: 'white',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
  },
  input: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
    fontSize: 16,
  },
});
