import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { signIn, signUp } from '../services/auth.service';

type Props = NativeStackScreenProps<any, 'Auth'>;

export function AuthScreen({ navigation }: Props) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  async function handleSubmit() {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    if (!isLogin && !username.trim()) {
      Alert.alert('Error', 'Please choose a username.');
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        await signIn(email.trim(), password);
      } else {
        await signUp(email.trim(), password, username.trim());
      }
      navigation.replace('Home');
    } catch (error: any) {
      Alert.alert('Error', error.message ?? 'An error occurred.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Mentis.</Text>
        <Text style={styles.subtitle}>
          {isLogin
            ? 'Log in to start your daily challenge.'
            : 'Sign up to start your daily challenge.'}
        </Text>

        <Text style={styles.label}>Email adress</Text>
        <TextInput
          style={[styles.input, focusedField === 'email' && styles.inputFocused]}
          placeholder="name@example.com"
          placeholderTextColor="#6A6A6A"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          onFocus={() => setFocusedField('email')}
          onBlur={() => setFocusedField(null)}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={[styles.input, focusedField === 'password' && styles.inputFocused]}
          placeholder="Zafgrsbdjdk8891*"
          placeholderTextColor="#6A6A6A"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          onFocus={() => setFocusedField('password')}
          onBlur={() => setFocusedField(null)}
        />

        {!isLogin && (
          <>
            <Text style={styles.label}>Username</Text>
            <TextInput
              style={[styles.input, focusedField === 'username' && styles.inputFocused]}
              placeholder="Baguettestory88"
              placeholderTextColor="#6A6A6A"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              onFocus={() => setFocusedField('username')}
              onBlur={() => setFocusedField(null)}
            />
          </>
        )}

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>
            {loading ? '...' : 'Continue'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setIsLogin(!isLogin)}
          style={styles.toggle}
          activeOpacity={0.7}
        >
          <Text style={styles.toggleText}>
            {isLogin ? 'Create my account' : 'Log in'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2B2B2B',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 32,
    paddingTop: 100,
  },
  title: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 42,
    color: '#FFFFFF',
  },
  subtitle: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 15,
    color: '#8A8A8A',
    marginTop: 4,
    marginBottom: 36,
  },
  label: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 14,
    color: '#9A9A9A',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    fontFamily: 'Poppins_400Regular',
    backgroundColor: '#383838',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 16,
    fontSize: 15,
    color: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  inputFocused: {
    borderColor: '#8A8A8A',
  },
  button: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 40,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontFamily: 'Poppins_600SemiBold',
    color: '#2B2B2B',
    fontSize: 16,
  },
  toggle: {
    marginTop: 20,
    alignItems: 'center',
    paddingBottom: 40,
  },
  toggleText: {
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
    fontSize: 15,
  },
});
