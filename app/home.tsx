import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, ImageSourcePropType } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '../components/Colors';

// --- TIPAGENS ---

interface CategoryChipProps {
  title: string;
  iconName: keyof typeof MaterialCommunityIcons.glyphMap;
}

interface ShopCardProps {
  name: string;
  imageSource: ImageSourcePropType;
}

interface BannerItem {
  id: number;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
}

// --- Componentes ---

const CategoryChip: React.FC<CategoryChipProps> = ({ title, iconName }) => (
  <TouchableOpacity style={styles.chip}>
    <MaterialCommunityIcons name={iconName} size={20} color={Colors.primary} />
    <Text style={styles.chipText}>{title}</Text>
  </TouchableOpacity>
);

const ShopCard: React.FC<ShopCardProps> = ({ name, imageSource }) => (
  <TouchableOpacity style={styles.shopCard}>
    <View style={styles.favoriteBadge}>
      <Ionicons name="heart" size={12} color={Colors.primary} />
    </View>

    <Image source={imageSource} style={styles.shopImage} />
    <Text style={styles.shopName} numberOfLines={1}>{name}</Text>
  </TouchableOpacity>
);

const BannerItemView: React.FC<{ item: BannerItem }> = ({ item }) => (
  <View style={styles.bannerContainer}>
    <Image source={item.image} style={styles.bannerImage} />
    <View style={styles.bannerOverlay}>
      <Text style={styles.bannerTitle}>{item.title}</Text>
      <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
    </View>
  </View>
);

// --- Dados Mock ---

const CATEGORIES: CategoryChipProps[] = [
  { title: 'Hits', iconName: 'fire' },
  { title: 'Promoções', iconName: 'sale' },
  { title: 'Cupons', iconName: 'ticket' },
  { title: 'Ofertas', iconName: 'percent' },
  { title: 'Favoritos', iconName: 'heart' },
  { title: '+ Vendidos', iconName: 'star' },
];

const BANNERS: BannerItem[] = [
  {
    id: 1,
    title: 'Sabor de Casa',
    subtitle: 'Comida Caseira, Pronta para Você',
    image: { uri: 'https://img.freepik.com/fotos-gratis/colegas-de-quarto-medianas-na-cozinha_23-2148903613.jpg?semt=ais_hybrid&w=740&q=80' },
  },
];

const SHOPS: ShopCardProps[] = [
  {
    name: 'A Colheita Urbana',
    imageSource: {
      uri: 'https://i.pinimg.com/474x/45/87/2a/45872aa955d3c1b88d8df178feff123e.jpg',
    },
  },
  {
    name: 'La Trattoria del Nonno',
    imageSource: {
      uri: 'https://img.freepik.com/vetores-premium/modelo-de-design-de-ilustracao-vetorial-de-logotipo-de-icone-de-restaurante_598213-1650.jpg?semt=ais_hybrid&w=740&q=80',
    },
  },
  {
    name: 'Sushi do Sol',
    imageSource: {
      uri: 'https://img.freepik.com/vetores-premium/conceito-de-design-de-logotipo-de-comida-design-de-logotipo-de-restaurante_9850-5039.jpg?semt=ais_hybrid&w=740&q=80',
    },
  },
];


// --- Tela ---

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.locationButton} onPress={() => router.push('/localizacao' as any)}>
          <MaterialCommunityIcons name="map-marker" size={24} color={Colors.white} />
          <Text style={styles.locationText} numberOfLines={1}>R. Leonor Teles, 153</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/notificacoes' as any)}>
          <Ionicons name="notifications-outline" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* CATEGORIAS */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
          {CATEGORIES.map((cat, i) => (
            <CategoryChip
              key={i}
              title={cat.title}
              iconName={cat.iconName}
            />
          ))}
        </ScrollView>

        {/* BANNERS */}
        {BANNERS.map(item => (
          <BannerItemView key={item.id} item={item} />
        ))}

        {/* LOJAS */}
        <Text style={styles.sectionTitle}>Últimas lojas</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.shopsRow}>
          {SHOPS.map((shop, i) => (
            <ShopCard
              key={i}
              name={shop.name}
              imageSource={shop.imageSource}
            />
          ))}
        </ScrollView>

      </ScrollView>
    </View>
  );
}

// --- STYLES ---

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
  },

  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },

  locationText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 5,
  },

  content: {
    paddingBottom: 20,
  },

  chipsRow: {
    paddingHorizontal: 10,
    marginBottom: 20,
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginHorizontal: 5,
  },

  chipText: {
    color: Colors.primary,
    marginLeft: 5,
    fontWeight: 'bold',
    fontSize: 12,
  },

  bannerContainer: {
    marginHorizontal: 20,
    borderRadius: 15,
    overflow: 'hidden',
    height: 180,
    marginBottom: 20,
  },

  bannerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },

  bannerOverlay: {
    padding: 15,
    backgroundColor: 'rgba(0,0,0,0.1)',
    height: '100%',
    justifyContent: 'center',
  },

  bannerTitle: {
    color: Colors.white,
    fontSize: 24,
    fontWeight: 'bold',
  },

  bannerSubtitle: {
    color: Colors.white,
    fontSize: 14,
  },

  sectionTitle: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 15,
  },

  shopsRow: {
    paddingHorizontal: 15,
    marginBottom: 30,
  },

  shopCard: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    width: 100,
    marginHorizontal: 5,
    padding: 5,
    alignItems: 'center',
    height: 120,
  },

  favoriteBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    zIndex: 10,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 10,
    padding: 2,
  },

  shopImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 5,
    marginTop: 10,
  },

  shopName: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
    width: '100%',
  },
});
