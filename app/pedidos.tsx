import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  StyleProp,
  ActivityIndicator,
} from 'react-native';

import { Colors } from '../components/Colors'; 

type Variant = 'solid' | 'text' | 'outline';

interface CustomButtonProps {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'solid',
  disabled = false,
  loading = false,
  style,
}) => {

  const getVariantStyle = (): ViewStyle => {
    switch (variant) {
      case 'outline':
        return styles.outline;
      case 'text':
        return styles.textButton;
      default:
        return styles.solid;
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.base,
        getVariantStyle(),
        style, // ✅ aceita array e StyleProp corretamente
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'solid' ? Colors.white : Colors.primary} />
      ) : (
        <Text
          style={[
            styles.text,
            variant !== 'solid' && styles.textPrimary,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  solid: {
    backgroundColor: Colors.primary,
  },

  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.primary,
  },

  textButton: {
    backgroundColor: 'transparent',
  },

  text: {
    color: Colors.white,
    fontWeight: '600',
    fontSize: 15,
  },

  textPrimary: {
    color: Colors.primary,
  },
});
