import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Colors } from '../components/Colors'; 

interface CustomButtonProps {
  title: string;
  onPress: () => void;

  // ✅ AGORA SUPORTA 'outline'
  variant?: 'solid' | 'text' | 'outline';

  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'solid',
  style,
  textStyle,
}) => {

  const isText = variant === 'text';
  const isOutline = variant === 'outline';

  return (
    <TouchableOpacity
      style={[
        styles.buttonBase,

        // ✅ escolhe estilo conforme o variant
        isText && styles.textButton,
        isOutline && styles.outlineButton,
        variant === 'solid' && styles.solidButton,

        style,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.textBase,
          isText && styles.textButtonText,
          isOutline && styles.outlineButtonText,
          variant === 'solid' && styles.solidButtonText,

          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonBase: {
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ✅ BOTÃO SÓLIDO
  solidButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },

  solidButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },

  // ✅ BOTÃO TEXTO
  textButton: {
    backgroundColor: 'transparent',
    paddingVertical: 5,
    paddingHorizontal: 10,
  },

  textButtonText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: 'bold',
  },

  // ✅ BOTÃO OUTLINE (NOVO)
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.primary,
    paddingVertical: 12,
  },

  outlineButtonText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Base
  textBase: {
    textAlign: 'center',
  },
});
