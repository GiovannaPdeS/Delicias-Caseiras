import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity, ScrollView } from 'react-native';
import { router, Stack } from 'expo-router';
import { CustomButton } from '../components/Button';
import { Colors } from '../components/Colors';
import { Ionicons } from '@expo/vector-icons';

export default function EmailInputScreen() {
  const [email, setEmail] = useState('');
  
  const handleContinue = () => {
  if (email.trim() !== '') {
    router.push('/login/verify-email' as any);
  } else {
    alert('Por favor, digite seu e-mail.');
  }
};
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Stack.Screen options={{ 
  headerTitle: 'Criar Conta (Email)...',
  headerStyle: { backgroundColor: Colors.white },
  headerTintColor: Colors.text,
  headerLeft: () => (
    <TouchableOpacity onPress={() => router.back()}>
      <Ionicons name="chevron-back" size={24} color={Colors.text} />
    </TouchableOpacity>
  ),
}} />

      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>
          Digite seu email:
        </Text>
        
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="email"
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor={Colors.inactive}
        />
        
        <View style={styles.spacer} />

      </ScrollView>
      
      <View style={styles.footer}>
        <CustomButton
          title="Continuar"
          onPress={handleContinue}
          style={styles.button}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 30,
  },
  label: {
    fontSize: 18,
    color: Colors.text,
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: Colors.inactive,
    borderBottomWidth: 1,
    fontSize: 18,
    paddingHorizontal: 0,
    marginBottom: 30,
  },
  spacer: {
    flex: 1, 
  },
  footer: {
    padding: 25,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: Colors.white,
  },
  button: {
  }
});