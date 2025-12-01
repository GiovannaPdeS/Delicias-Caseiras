import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { Colors } from '../components/Colors';

export default function CancelarPedidoScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerTitle: 'Suporte' }} />
      <Text style={styles.question}>Como cancelar um pedido?</Text>
      <Text style={styles.answer}>Você pode cancelar até **5 minutos após a confirmação do pedido**.</Text>
      {}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    padding: 20,
    paddingTop: 30,
  },
  question: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 20,
  },
  answer: {
    fontSize: 18,
    color: Colors.white,
    lineHeight: 28,
  }
});