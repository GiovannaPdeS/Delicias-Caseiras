import { Tabs } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

// --- Constantes de Cor ---
const PRIMARY_COLOR = '#8B2C33'; 
const TEXT_COLOR = '#fff';
const INACTIVE_COLOR = '#d9d9d9';

export default function AppLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, 
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: TEXT_COLOR,
        tabBarInactiveTintColor: INACTIVE_COLOR,
      }}
    >
      {}
      <Tabs.Screen
        name="home" 
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
        }}
      />

      {}
      <Tabs.Screen
        name="pesquisa" 
        options={{
          title: 'Buscar',
          tabBarIcon: ({ color }) => (
            <Ionicons name="search" size={24} color={color} />
          ),
        }}
      />

      {}
      <Tabs.Screen
        name="carrinho" 
        options={{
          title: 'Carrinho',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="shopping" size={24} color={color} />
          ),
        }}
      />

      {}
      <Tabs.Screen
        name="pedidos" 
        options={{
          title: 'Pedidos',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="format-list-checks" size={24} color={color} />
          ),
        }}
      />
      
      {}
      <Tabs.Screen
        name="perfil" 
        options={{
          title: 'Conta',
          tabBarIcon: ({ color }) => (
            <Ionicons name="person" size={24} color={color} />
          ),
        }}
      />
      
      {}
      <Tabs.Screen name="welcome" options={{ href: null }} />
      <Tabs.Screen name="login" options={{ href: null }} />
      <Tabs.Screen name="suporte" options={{ href: null }} />
      <Tabs.Screen name="sobre" options={{ href: null }} />
      <Tabs.Screen name="confirmacao" options={{ href: null }} />
      <Tabs.Screen name="modal" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: PRIMARY_COLOR,
    borderTopWidth: 0, 
    height: 60, 
    paddingBottom: 5,
  },
});