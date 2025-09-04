import React from 'react';
import { View, StyleSheet, Text, Pressable, Alert } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { Wheel } from '../components/wheel';
import { useNavigation } from '@react-navigation/native';

const GameScreen: React.FC = () => {
  const nav = useNavigation<any>();
  const { options, players, assignToCurrentPlayer, assignments } = useGameStore();
  const [remaining, setRemaining] = React.useState(options);

  React.useEffect(() => {
    setRemaining(options);
  }, [options]);

  const onFinishSpin = (picked: any) => {
    // asigna a jugador actual
    assignToCurrentPlayer(picked);
    // quita opción
    setRemaining((prev) => prev.filter((o) => o.id !== picked.id));

    // Si ya no quedan opciones -> fin de partida
    if (remaining.length - 1 === 0) {
      setTimeout(() => nav.navigate('Results'), 250);
    }
  };

  if (players.length === 0 || options.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={{ textAlign: 'center', marginBottom: 12 }}>
          Faltan jugadores u opciones.
        </Text>
        <Pressable onPress={() => nav.goBack()} style={styles.backBtn}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>Volver</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.subtitle}>
        Turno de: {players[assignments.length % players.length]?.name}
      </Text>

      <Wheel
        options={remaining}
        onFinish={(picked) => {
          onFinishSpin(picked);
          // el Wheel ya muestra popup propio; si prefieres centralizar aquí, puedes quitar el modal interno
        }}
      />

      <Text style={styles.info}>Quedan {remaining.length} opciones</Text>
    </View>
  );
};

export default GameScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, alignItems: 'center' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  backBtn: { backgroundColor: '#111827', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 10 },
  subtitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  info: { marginTop: 12, color: '#6b7280' },
});
