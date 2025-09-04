import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MenuScreen from './src/screens/MenuScreen';
import PlayerSelectScreen from './src/screens/PlayerSelectScreen';
import ListSelectScreen from './src/screens/ListSelectScreen';
import GameScreen from './src/screens/GameScreen';
import ResultsScreen from './src/screens/ResultsScreen';

export type RootStackParamList = {
  Menu: undefined;
  PlayerSelect: undefined;
  ListSelect: undefined;
  Game: undefined;
  Results: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Menu">
        <Stack.Screen name="Menu" component={MenuScreen} options={{ title: 'Wheel Spinner' }} />
        <Stack.Screen name="PlayerSelect" component={PlayerSelectScreen} options={{ title: 'Jugadores' }} />
        <Stack.Screen name="ListSelect" component={ListSelectScreen} options={{ title: 'Listas' }} />
        <Stack.Screen name="Game" component={GameScreen} options={{ title: 'Jugar' }} />
        <Stack.Screen name="Results" component={ResultsScreen} options={{ title: 'Resultados' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
