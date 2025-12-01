import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  SafeAreaView,
} from 'react-native';

import { CustomButton } from '../components/Button';
import { router } from 'expo-router';
import { Colors } from '../components/Colors';

const BACKGROUND_IMAGE = {
  uri: 'https://png.pngtree.com/thumb_back/fh260/background/20190221/ourmid/pngtree-food-western-food-simple-poster-background-image_25130.jpg'
};

const BOWL_ICON = {
  uri: 'https://images.vexels.com/media/users/3/262571/isolated/preview/75b083e8a7273994d6b1f23db5650b1b-refeicao-de-ramen-de-comida.png'
};

export default function LoginScreen() {

  const handleEmailLogin = () => {
    router.push('/email'); 
  };

  const handlePhoneLogin = () => {
    router.push('/phone'); 
  };

  return (
    <ImageBackground source={BACKGROUND_IMAGE} style={styles.background}>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>

          <Image source={BOWL_ICON} style={styles.bowlIcon} />

          <Text style={styles.questionText}>
            Como deseja continuar?
          </Text>

          <CustomButton
            title="Email"
            onPress={handleEmailLogin}
            variant="solid"
            style={styles.button}
          />

        <View style={[styles.button, styles.secondaryButton]}>
  <CustomButton
    title="Celular"
    onPress={handlePhoneLogin}
    variant="solid"
  />
   </View>

        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },

  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  content: {
    backgroundColor: Colors.white,
    padding: 20,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    alignItems: 'center',
  },

  bowlIcon: {
    width: 80,
    height: 80,
    position: 'absolute',
    top: -40,
  },

  questionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 50,
    marginBottom: 20,
  },

  button: {
    width: '100%',
    marginBottom: 15,
  },

  secondaryButton: {
    backgroundColor: Colors.secondary,
  },
});
