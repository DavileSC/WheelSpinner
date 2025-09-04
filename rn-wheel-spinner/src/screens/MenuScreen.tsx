// src/screens/MenuScreen.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet, Alert, BackHandler, Platform } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Menu'>;

const MenuScreen: React.FC<Props> = ({ navigation }) => {
  const confirmExit = () => {
    Alert.alert(
      'Salir',
      '¿Seguro que quieres cerrar la aplicación?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Salir',
          style: 'destructive',
          onPress: () => {
            if (Platform.OS === 'android') {
              BackHandler.exitApp();
            } else {
              Alert.alert('No disponible', 'iOS no permite cerrar la app desde el código.');
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wheel Spinner</Text>

      <Pressable style={styles.button} onPress={() => navigation.navigate('PlayerSelect')}>
        <Text style={styles.buttonText}>Jugar</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => navigation.navigate('ListSelect')}>
        <Text style={styles.buttonText}>Editar listas</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => navigation.navigate('Settings')}>
        <Text style={styles.buttonText}>Ajustes</Text>
      </Pressable>

      <Pressable style={[styles.button, styles.exitButton]} onPress={confirmExit}>
        <Text style={styles.buttonText}>Salir</Text>
      </Pressable>
    </View>
  );
};

export default MenuScreen;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 40 },
  button: {
    backgroundColor: '#111827',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginBottom: 20,
    width: 200,
    alignItems: 'center',
  },
  exitButton: { backgroundColor: '#991b1b' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
