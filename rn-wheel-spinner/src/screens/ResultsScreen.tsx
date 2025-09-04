import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { useNavigation } from '@react-navigation/native';

const ResultsScreen: React.FC = () => {
  const nav = useNavigation<any>();
  const { players, assignments } = useGameStore();

  // Agrupar por jugador en orden de jugadores
  const data = players.map((p) => ({
    player: p,
    items: assignments.filter((a) => a.playerId === p.id),
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resultados</Text>

      <FlatList
        data={data}
        keyExtractor={(row) => row.player.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.player}>{item.player.name}</Text>
            {item.items.length === 0 ? (
              <Text style={styles.empty}>—</Text>
            ) : (
              item.items.map((a) => (
                <Text key={a.optionId} style={styles.row}>• {a.optionLabel}</Text>
              ))
            )}
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListEmptyComponent={<Text>No hay resultados.</Text>}
      />

      <Pressable style={styles.btn} onPress={() => nav.navigate('Menu')}>
        <Text style={styles.btnText}>Volver al menú</Text>
      </Pressable>
    </View>
  );
};

export default ResultsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '800', marginBottom: 12 },
  card: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12 },
  player: { fontWeight: '800', marginBottom: 6 },
  row: { paddingVertical: 2 },
  empty: { color: '#6b7280' },
  btn: { marginTop: 16, backgroundColor: '#111827', padding: 14, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
});
