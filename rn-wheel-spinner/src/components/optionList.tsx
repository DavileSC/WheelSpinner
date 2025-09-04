import React from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from 'react-native';
import { useOptionsStore } from '../store/useOptionsStore';

export const OptionList: React.FC = () => {
  const { options, history, addOption, removeOption, reset } = useOptionsStore();
  const [value, setValue] = React.useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Opciones ({options.length})</Text>

      <View style={styles.row}>
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder="Nueva opción"
          style={styles.input}
          returnKeyType="done"
          onSubmitEditing={() => {
            const v = value.trim();
            if (v) {
              addOption(v);
              setValue('');
            }
          }}
        />
        <Pressable
          onPress={() => {
            const v = value.trim();
            if (v) {
              addOption(v);
              setValue('');
            }
          }}
          style={styles.add}
        >
          <Text style={styles.addText}>Añadir</Text>
        </Pressable>
      </View>

      <FlatList
        data={options}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item.label}</Text>
            <Pressable onPress={() => removeOption(item.id)} style={styles.remove}>
              <Text style={styles.removeText}>Eliminar</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Sin opciones disponibles</Text>
        }
        contentContainerStyle={
          options.length === 0 ? { paddingVertical: 8 } : undefined
        }
      />

      <Text style={[styles.heading, { marginTop: 16 }]}>Historial</Text>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.historyItem}>• {item.label}</Text>}
        ListEmptyComponent={<Text style={styles.empty}>Aún no hay resultados</Text>}
        contentContainerStyle={
          history.length === 0 ? { paddingVertical: 8 } : undefined
        }
      />

      <Pressable onPress={reset} style={styles.reset}>
        <Text style={styles.resetText}>Reiniciar</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { },
  heading: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
    marginRight: 8,
  },
  add: {
    backgroundColor: '#111827',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: { color: '#fff', fontWeight: '700' },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e7eb',
  },
  itemText: { fontSize: 15 },
  remove: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#fee2e2',
    borderRadius: 8,
  },
  removeText: { color: '#991b1b', fontWeight: '700' },
  historyItem: { color: '#374151', paddingVertical: 2 },
  reset: {
    marginTop: 12,
    backgroundColor: '#f3f4f6',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  resetText: { fontWeight: '700' },
  empty: { color: '#6b7280' },
});
