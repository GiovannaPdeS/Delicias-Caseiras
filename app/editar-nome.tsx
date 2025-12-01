import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { Stack, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../components/Colors'; 
import { CustomButton } from '../components/Button';

export default function EditarNomeScreen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const handleSave = () => {
    console.log('Salvar:', firstName, lastName);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Stack.Screen options={{ 
  headerTitle: 'Edição de Dados',
  headerTitleStyle: { color: Colors.white, fontWeight: 'bold' },
  headerStyle: { backgroundColor: Colors.primary },
  headerTintColor: Colors.white,


  headerLeft: () => (
    <TouchableOpacity onPress={() => router.back()}>
      <Ionicons name="chevron-back" size={24} color={Colors.white} />
    </TouchableOpacity>
  ),
}} />

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.whiteCard}>
            <Text style={styles.label}>Nome</Text>
            <TextInput
                style={styles.input}
                value={firstName}
                onChangeText={setFirstName}
                placeholder="Nome"
                placeholderTextColor={Colors.inactive}
            />

            <Text style={styles.label}>Sobrenome</Text>
            <TextInput
                style={styles.input}
                value={lastName}
                onChangeText={setLastName}
                placeholder="Sobrenome"
                placeholderTextColor={Colors.inactive}
            />
        </View>

        <View style={styles.spacer} />
      </ScrollView>
      
      <View style={styles.footer}>
        <CustomButton
          title="Salvar alterações"
          onPress={handleSave}
          style={styles.saveButton}
        />
        <CustomButton
          title="Cancelar"
          onPress={() => router.back()}
          variant="outline"
          style={styles.cancelButton}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  whiteCard: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: Colors.text,
    marginBottom: 5,
    marginTop: 10,
    fontWeight: '600',
  },
  input: {
    height: 50,
    borderColor: Colors.inactive,
    borderBottomWidth: 1,
    fontSize: 16,
    paddingHorizontal: 0,
    marginBottom: 20,
  },
  spacer: {
    flex: 1, 
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: Colors.primary,
  },
  saveButton: {
    marginBottom: 10,
  },
  cancelButton: {
    backgroundColor: Colors.white,
    borderColor: Colors.white,
    borderWidth: 1,
  }
});