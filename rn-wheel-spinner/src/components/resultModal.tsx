import React from 'react';
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import type { WheelOption } from '../types';


type Props = {
visible: boolean;
option?: WheelOption | null;
onClose: () => void;
};


export const ResultModal: React.FC<Props> = ({ visible, option, onClose }) => {
return (
<Modal visible={visible} transparent animationType="fade">
<View style={styles.backdrop}>
<View style={styles.card}>
<Text style={styles.title}>¡Ha salido!</Text>
<Text style={styles.option}>{option?.label}</Text>
<Pressable onPress={onClose} style={styles.btn}>
<Text style={styles.btnText}>Aceptar</Text>
</Pressable>
</View>
</View>
</Modal>
);
};


const styles = StyleSheet.create({
backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
card: { backgroundColor: '#fff', padding: 20, borderRadius: 16, width: '80%', alignItems: 'center' },
title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
option: { fontSize: 22, fontWeight: '800', marginBottom: 16 },
btn: { backgroundColor: '#111827', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
btnText: { color: '#fff', fontWeight: '700' },
});