import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, Animated } from 'react-native';
import { Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../components/Colors';

interface FAQItemProps {
title: string;
onPress: () => void;
}

export const FAQItem: React.FC<FAQItemProps> = ({ title, onPress }) => {
const scaleValue = React.useRef(new Animated.Value(1)).current;

const handlePressIn = () => {
Animated.spring(scaleValue, {
toValue: 0.97,
useNativeDriver: true,
}).start();
};

const handlePressOut = () => {
Animated.spring(scaleValue, {
toValue: 1,
friction: 3,
tension: 40,
useNativeDriver: true,
}).start();
};

return (
<Animated.View style={{ transform: [{ scale: scaleValue }] }}> <TouchableOpacity
     style={styles.itemContainer}
     onPress={onPress}
     activeOpacity={0.8}
     onPressIn={handlePressIn}
     onPressOut={handlePressOut}
   > <Text style={styles.itemTitle}>{title}</Text> <Ionicons name="chevron-forward" size={24} color={Colors.primary} /> </TouchableOpacity>
</Animated.View>
);
};

const styles = StyleSheet.create({
itemContainer: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
backgroundColor: Colors.white,
borderRadius: 16,
paddingVertical: 18,
paddingHorizontal: 20,
marginBottom: 16,
shadowColor: '#000',
shadowOffset: { width: 0, height: 4 },
shadowOpacity: 0.1,
shadowRadius: 6,
elevation: 5,
},
itemTitle: {
fontSize: 18,
color: Colors.text,
fontWeight: '600',
flexShrink: 1,
},
});
