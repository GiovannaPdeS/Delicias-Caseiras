import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import { Colors } from '../components/Colors'; 

export default function SobreScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen 
        options={{
          headerTitle: 'Sobre',
          headerTitleStyle: { color: Colors.white, fontWeight: 'bold' },
          headerStyle: { backgroundColor: Colors.primary },
          headerTintColor: Colors.white,
        }}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Delícias Caseiras</Text>
        <Text style={styles.paragraph}>
          Nossa Proposta: Conectar cozinheiros locais a pessoas que buscam refeições caseiras, saudáveis e regionais, oferecendo praticidade, diversidade e preço.
        </Text>
        
        <Text style={styles.sectionTitle}>Objetivo</Text>
        <Text style={styles.paragraph}>
          Apoiar pequenos empreendedores da gastronomia. Valorizar a culinária artesanal e regional. Oferecer uma alternativa mais nutritiva ao fast food.
        </Text>

        <Text style={styles.sectionTitle}>Para quem?</Text>
        <Text style={styles.paragraph}>
          Quem deseja praticidade sem abrir mão da saúde. Quem gosta de comida com sabor de casa. Quem valoriza cultura e tradição regional.
        </Text>

        <Text style={styles.sectionTitle}>Diferenciais</Text>
        <Text style={styles.paragraph}>
          Foco exclusivo em comida caseira. Entregas rápidas e seguras. Transparência entre cozinheiro e cliente.
        </Text>
        
        <Text style={styles.sectionTitle}>Integrantes do Grupo</Text>
        <Text style={styles.paragraph}>
            Giovanna Pereira de Souza (UI/UX Design)
            Laila Pereira da Silva (Documentação)
            Rafael Levy Barreto Cavalcante (UI/UX Design)
            Victor Carlos Sousa do Nascimento (UI/UX Design)
        </Text>

        <Text style={styles.version}>Versão 1.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
    marginTop: 15,
    marginBottom: 5,
  },
  paragraph: {
    fontSize: 14,
    color: Colors.text,
    lineHeight: 22,
    marginBottom: 10,
  },
  version: {
      fontSize: 14,
      color: Colors.inactive,
      textAlign: 'right',
      marginTop: 20,
  }
});