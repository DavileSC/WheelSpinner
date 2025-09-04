import React from 'react';
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useGameStore, OptionItem } from '../store/gameStore';

type Props = NativeStackScreenProps<RootStackParamList, 'ListSelect'>;

const ListSelectScreen: React.FC<Props> = ({ navigation }) => {
  const { options, setOptions, listsHistory, saveListSnapshot, loadListSnapshot, resetGameRuntime, players } = useGameStore();
  const [value, setValue] = React.useState('');

  const addOption = () => {
    const v = value.trim();
    if (!v) return;
    const o: OptionItem = { id: Math.random().toString(36).slice(2), label: v };
    setOptions([...(options || []), o]);
    setValue('');
  };

  const removeOption = (id: string) => setOptions(options.filter(o => o.id !== id));

  const startGame = () => {
    resetGameRuntime();
    navigation.navigate('Game');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>¿Con qué lista vas a jugar?</Text>

      <View style={styles.row}>
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder="Nueva opción"
          style={styles.input}
          onSubmitEditing={addOption}
          returnKeyType="done"
        />
        <Pressable style={styles.btn} onPress={addOption}><Text style={styles.btnText}>Añadir</Text></Pressable>
      </View>

      <FlatList
        data={options}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item.label}</Text>
            <Pressable onPress={() => removeOption(item.id)} style={styles.remove}><Text style={styles.removeText}>Quitar</Text></Pressable>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Añade opciones o carga una lista</Text>}
      />

      <View style={{ height: 16 }} />

      <Text style={styles.subtitle}>Historial de listas</Text>
      <FlatList
        data={listsHistory}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <Pressable style={styles.historyItem} onPress={() => loadListSnapshot(item.id)}>
            <Text style={styles.historyName}>{item.name}</Text>
            <Text style={styles.historySub}>{new Date(item.createdAt).toLocaleString()}</Text>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Aún no hay historial</Text>}
      />

      <View style={{ height: 16 }} />

      <View style={styles.footerRow}>
        <Pressable style={[styles.smallBtn, { backgroundColor: '#6b7280' }]} onPress={() => saveListSnapshot('Lista')}>
          <Text style={styles.smallBtnText}>Guardar lista</Text>
        </Pressable>
        <Pressable
          style={[styles.smallBtn, { backgroundColor: '#111827' }]}
          disabled={options.length === 0 || players.length === 0}
          onPress={startGame}
        >
          <Text style={styles.smallBtnText}>Empezar</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default ListSelectScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '800', marginBottom: 8 },
  subtitle: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, paddingHorizontal: 12, height: 42, marginRight: 8 },
  btn: { backgroundColor: '#111827', borderRadius: 10, paddingHorizontal: 12, height: 42, alignItems: 'center', justifyContent: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
  item: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#e5e7eb' },
  itemText: { fontSize: 15 },
  remove: { backgroundColor: '#fee2e2', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  removeText: { color: '#991b1b', fontWeight: '700' },
  empty: { color: '#6b7280', paddingVertical: 8 },
  historyItem: { paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#e5e7eb' },
  historyName: { fontWeight: '700' },
  historySub: { color: '#6b7280', fontSize: 12 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between' },
  smallBtn: { flex: 1, marginRight: 8, paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  smallBtnText: { color: '#fff', fontWeight: '700' },
});
