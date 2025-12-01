import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, SafeAreaView, FlatList, Image, ImageSourcePropType } from 'react-native';
import { Stack, router } from 'expo-router';
import { Colors } from '../components/Colors'; 
import { Ionicons } from '@expo/vector-icons';


interface SearchChipProps {
  title: string;
  onPress: () => void;
}
const SearchChip: React.FC<SearchChipProps> = ({ title, onPress }) => (
    <TouchableOpacity style={styles.searchChip} onPress={onPress}>
        <Text style={styles.searchChipText}>{title}</Text>
    </TouchableOpacity>
);

interface HistoryItemProps {
  term: string;
  onRemove: () => void;
}
const HistoryItem: React.FC<HistoryItemProps> = ({ term, onRemove }) => (
    <View style={styles.historyItem}>
        <Ionicons name="time-outline" size={16} color={styles.historyText.color} />
        <Text style={styles.historyText}>{term}</Text>
        <TouchableOpacity onPress={onRemove} style={styles.removeButton}>
            <Ionicons name="close-circle-outline" size={18} color={styles.historyText.color} />
        </TouchableOpacity>
    </View>
);

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  shopName: string;
  imageSource: ImageSourcePropType; 
  rating: number; 
  onPress: () => void;
}
const ProductCard: React.FC<ProductCardProps> = ({ id, name, price, shopName, imageSource, rating, onPress }) => (
    <TouchableOpacity style={styles.productCard} onPress={onPress}>
        <Image source={imageSource} style={styles.productImage} />
        <View style={styles.productInfo}>
            <Text style={styles.productName}>{name}</Text>
            <Text style={styles.shopName}>{shopName}</Text>
            <Text style={styles.price}>R$ {price.toFixed(2).replace('.', ',')}</Text>
        </View>
    </TouchableOpacity>
);

// --- DADOS MOCK (Mantidos) ---
const mockChips: SearchChipProps[] = [
    { title: 'Marmitas', onPress: () => {} },
    { title: 'Frangos', onPress: () => {} },
    { title: 'Carnes', onPress: () => {} },
];
const mockHistory: HistoryItemProps[] = [
    { term: 'Macarronada', onRemove: () => {} },
    { term: 'Tacacá', onRemove: () => {} },
];
const mockResults: ProductCardProps[] = [
  {
    id: 1,
    name: 'Frango Ensopado',
    price: 16,
    shopName: 'Quintal da Vovó',
    imageSource: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgzzj5Qp6-FaSE4U-ZB_XM4TaNwjZb69lkIQ&s' },
    rating: 4.5,
    onPress: () => {},
  },
  {
    id: 2,
    name: 'Feijoada',
    price: 14,
    shopName: 'Gula e Sabor',
    imageSource: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8JLC5vs3Lf_dyw16d82iMv6U_Q96L4kBngQ&s' },
    rating: 4.8,
    onPress: () => {},
  },
];


export default function PesquisaScreen() {
    const [searchText, setSearchText] = useState('');

    return (
        <SafeAreaView style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} /> 

            <View style={styles.header}>
                <View style={styles.searchBar}>
                    <Ionicons name="search" size={20} color={Colors.inactive} style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="O que vai pedir hoje?"
                        value={searchText}
                        onChangeText={setSearchText}
                    />
                </View>
                <TouchableOpacity onPress={() => setSearchText('')}>
                    <Text style={styles.cancelText}>Cancelar</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.content}>
                {searchText.length === 0 ? (
                    <View>
                        <Text style={styles.sectionTitle}>Em Alta</Text>
                        <View style={styles.chipContainer}>
                            {mockChips.map((chip, index) => (
                                <SearchChip key={index} title={chip.title} onPress={chip.onPress} />
                            ))}
                        </View>

                        <Text style={styles.sectionTitle}>Buscas Recentes</Text>
                        {mockHistory.map((item, index) => (
                            <HistoryItem key={index} term={item.term} onRemove={item.onRemove} />
                        ))}
                    </View>
                ) : (
                    <View>
                        <Text style={styles.sectionTitle}>Resultados para "{searchText}"</Text>
                        {mockResults.map((product) => (
                             <ProductCard key={product.id} {...product} />
                        ))}
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white, 
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingTop: 10,
        backgroundColor: Colors.primary, 
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.primary,
        borderRadius: 8,
        paddingHorizontal: 10,
        height: 40,
        marginRight: 10,
    },
    searchIcon: {
        marginRight: 5,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: Colors.text,
    },
    cancelText: {
        color: Colors.white,
        fontSize: 16,
    },
    content: {
        flex: 1,
        padding: 15,
        backgroundColor: Colors.white,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.primary,
        marginTop: 15,
        marginBottom: 10,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 10,
    },
    searchChip: {
        backgroundColor: Colors.white, 
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 15,
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: Colors.inactive, 
    },
    searchChipText: {
        color: Colors.text,
        fontSize: 14,
    },
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: Colors.inactive, 
    },
    historyText: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        color: Colors.text,
    },
    removeButton: {
        padding: 5,
    },
    productCard: {
        flexDirection: 'row',
        backgroundColor: Colors.white,
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
        elevation: 2,
    },
    productImage: {
        width: 60,
        height: 60,
        borderRadius: 5,
        marginRight: 10,
    },
    productInfo: {
        flex: 1,
        justifyContent: 'center',
    },
    productName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.text,
    },
    shopName: {
        fontSize: 12,
        color: Colors.inactive,
        marginTop: 2,
    },
    price: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.primary,
        marginTop: 5,
    }
});