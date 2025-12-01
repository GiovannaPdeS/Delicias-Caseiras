import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { Stack } from 'expo-router';
import { Colors } from '../components/Colors'; 

export default function ConfigScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <Stack.Screen 
                options={{
                    headerTitle: 'Configuração',
                    headerTitleStyle: { color: Colors.white, fontWeight: 'bold' },
                    headerStyle: { backgroundColor: Colors.primary },
                    headerTintColor: Colors.white,
                }} 
            />

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Configurações</Text>

                {/* Opções do Menu */}
                <TouchableOpacity style={styles.menuItem}>
                    <Text style={styles.menuText}>Visor</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <Text style={styles.menuText}>Limpar histórico de busca</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <Text style={styles.menuText}>Sobre</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <Text style={styles.menuText}>Sair</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#9C2A2F', 
    },
    scrollContent: {
        padding: 20,
        backgroundColor: '#FFF', 
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        minHeight: '100%',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2F2F2F', 
        textAlign: 'center',
        marginBottom: 30,
    },
    menuItem: {
        backgroundColor: Colors.primary,  
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderRadius: 10,
        marginBottom: 10,
    },
    menuText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFF',  
    },
});
