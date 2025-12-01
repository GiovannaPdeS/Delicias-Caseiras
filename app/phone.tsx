import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  SafeAreaView,
} from 'react-native';

import { CustomButton } from '../components/Button';
import { Colors } from '../components/Colors';
import { router } from 'expo-router';

export default function PhoneLoginScreen() {

  const handleConfirmPhone = () => {
    router.push('/home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        <Text style={styles.title}>
          Login por celular
        </Text>

        <Text style={styles.subtitle}>
          Informe seu número para continuar
        </Text>

        <TextInput
          style={styles.input}
          placeholder="(99) 99999-9999"
          keyboardType="phone-pad"
          // placeholderTextColor não depende de Colors.gray agora:
          placeholderTextColor="#888888"
        />

        <CustomButton
          title="Continuar"
          onPress={handleConfirmPhone}
          variant="solid"
          style={styles.button}
        />

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: 'center',
  },

  content: {
    padding: 24,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#6b6b6b', // cor substituta para texto secundário
    marginBottom: 20,
    textAlign: 'center',
  },

  input: {
    width: '100%',
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d0d0d0', // substituto para Colors.gray
    paddingHorizontal: 12,
    fontSize: 16,
    marginBottom: 20,
    color: Colors.text,
  },

  button: {
    width: '100%',
  },
});
