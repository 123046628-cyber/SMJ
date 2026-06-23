import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  TextInput, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { theme } from '../../theme';
import Avatar from '../../components/Avatar';
import BottomSheet from '../../components/BottomSheet';
import PrimaryButton from '../../components/PrimaryButton';

const patients = [
  { name: 'Ana García López', age: 28, week: 24, last: '20 jun 2026', diagnosis: 'Embarazo normal, control prenatal' },
  { name: 'María Torres Ruiz', age: 32, week: 36, last: '18 jun 2026', diagnosis: 'Hipertensión gestacional leve' },
  { name: 'Sofía Mendoza Pérez', age: 25, week: 18, last: '15 jun 2026', diagnosis: 'Control primer trimestre' },
  { name: 'Valentina Cruz Silva', age: 30, week: 12, last: '10 jun 2026', diagnosis: 'Embarazo gemelar en seguimiento' },
];

export default function PatientsScreen() {
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<number | null>(null);
  const [diagnosis, setDiagnosis] = useState('');

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Pacientes</Text>
      </View>

      <View style={styles.searchWrap}>
        <Feather name="search" size={16} color={theme.colors.accent} style={{ marginLeft: 14 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar paciente..."
          placeholderTextColor={theme.colors.mutedFg}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <Avatar name={item.name} size={48} />
              <View style={{ flex: 1 }}>
                <Text style={styles.patientName}>{item.name}</Text>
                <Text style={styles.patientMeta}>
                  {item.age} años • Semana {item.week} • Última cita: {item.last}
                </Text>
                <Text style={styles.diagnosis}>{item.diagnosis}</Text>
              </View>
              <TouchableOpacity style={styles.editBtn}
                onPress={() => { setEditing(index); setDiagnosis(item.diagnosis); }}>
                <Feather name="edit-3" size={14} color={theme.colors.primary} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <BottomSheet visible={editing !== null} onClose={() => setEditing(null)}>
        {editing !== null && (
          <View style={{ gap: 16, paddingBottom: 8 }}>
            <View style={styles.sheetRow}>
              <Avatar name={patients[editing].name} size={40} />
              <View>
                <Text style={styles.sheetName}>{patients[editing].name}</Text>
                <Text style={styles.sheetSub}>Editar diagnóstico</Text>
              </View>
            </View>
            <Text style={styles.fieldLabel}>Diagnóstico / Notas clínicas</Text>
            <TextInput
              style={styles.diagInput}
              value={diagnosis}
              onChangeText={setDiagnosis}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
            <PrimaryButton label="Guardar cambios" onPress={() => setEditing(null)} />
          </View>
        )}
      </BottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingHorizontal: 20, paddingTop: 8, marginBottom: 4 },
  title: { fontSize: 24, fontWeight: '900', color: theme.colors.primaryDeep },
  searchWrap: {
    marginHorizontal: 20, marginBottom: 12, backgroundColor: '#fff',
    borderRadius: theme.radius.lg, flexDirection: 'row', alignItems: 'center',
    borderWidth: 1.5, borderColor: theme.colors.border,
  },
  searchInput: {
    flex: 1, padding: 14, paddingLeft: 10, fontSize: 14, color: theme.colors.foreground,
  },
  list: { paddingHorizontal: 20, gap: 12, paddingBottom: 40 },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 16, ...theme.shadow.card },
  cardRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  patientName: { fontSize: 14, fontWeight: '700', color: theme.colors.foreground },
  patientMeta: { fontSize: 11, color: theme.colors.mutedFg, marginTop: 2 },
  diagnosis: { fontSize: 12, fontWeight: '600', color: theme.colors.primaryDeep, marginTop: 4 },
  editBtn: {
    width: 34, height: 34, borderRadius: 10,
    backgroundColor: theme.colors.inputBg, alignItems: 'center', justifyContent: 'center',
  },
  sheetRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  sheetName: { fontSize: 15, fontWeight: '800', color: theme.colors.foreground },
  sheetSub: { fontSize: 12, color: theme.colors.mutedFg },
  fieldLabel: { fontSize: 12, fontWeight: '700', color: theme.colors.primaryDeep },
  diagInput: {
    backgroundColor: theme.colors.inputBg, borderRadius: theme.radius.md,
    borderWidth: 1.5, borderColor: theme.colors.border, padding: 14,
    fontSize: 14, color: theme.colors.foreground, minHeight: 120,
  },
});
src/screens/doctor/ChatScreen.tsx
import React, { useState, useRef } from 'react';
import {
  View, Text, FlatList, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../theme';
import Avatar from '../../components/Avatar';

const initialMessages = [
  { id: '1', from: 'patient', text: 'Doctora, tengo una pregunta sobre los resultados de mi análisis', time: '10:15 AM' },
  { id: '2', from: 'doctor', text: 'Claro, cuéntame. ¿Qué te preocupa?', time: '10:16 AM' },
  { id: '3', from: 'patient', text: 'El nivel de hierro salió en 10.2. ¿Es normal para la semana 24?', time: '10:17 AM' },
  { id: '4', from: 'doctor', text: 'Está un poco bajo, pero nada alarmante. Vamos a ajustar el suplemento de hierro a 60mg diarios.', time: '10:18 AM' },
  { id: '5', from: 'patient', text: 'Sí, lo tengo. ¿Lo tomo con el desayuno?', time: '10:20 AM' },
  { id: '6', from: 'doctor', text: 'Mejor en ayunas con jugo de naranja para mejor absorción. ¡Estás haciendo todo muy bien! 💪', time: '10:21 AM' },
];

export default function ChatScreen() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const listRef = useRef<FlatList>(null);

  const send = () => {
    if (!input.trim()) return;
    setMessages(m => [...m, { id: String(Date.now()), from: 'doctor', text: input, time: 'Ahora' }]);
    setInput('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Avatar name="Ana García" size={40} />
        <View style={{ flex: 1 }}>
          <Text style={styles.chatName}>Ana García López</Text>
          <View style={styles.onlineRow}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>En línea</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.headerBtn}>
          <Feather name="phone" size={18} color={theme.colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerBtn}>
          <Feather name="video" size={18} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={80}>
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={() => (
            <View style={styles.datePill}>
              <Text style={styles.dateText}>Hoy, 23 de junio</Text>
            </View>
          )}
          renderItem={({ item }) => {
            const isDoctor = item.from === 'doctor';
            return (
              <View style={[styles.bubbleWrap, isDoctor && styles.bubbleRight]}>
                {!isDoctor && <Avatar name="Ana" size={28} />}
                {isDoctor ? (
                  <LinearGradient
                    colors={[theme.colors.primary, theme.colors.primaryDark]}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                    style={[styles.bubble, styles.bubbleDoctorShape]}
                  >
                    <Text style={styles.bubbleTextDoctor}>{item.text}</Text>
                    <Text style={styles.bubbleTimeDoctor}>{item.time}</Text>
                  </LinearGradient>
                ) : (
                  <View style={[styles.bubble, styles.bubblePatientShape]}>
                    <Text style={styles.bubbleTextPatient}>{item.text}</Text>
                    <Text style={styles.bubbleTimePatient}>{item.time}</Text>
                  </View>
                )}
              </View>
            );
          }}
        />

        {/* Typing indicator */}
        <View style={styles.typingRow}>
          {[0, 1, 2].map(i => (
            <View key={i} style={[styles.typingDot, { opacity: 0.4 + i * 0.2 }]} />
          ))}
          <Text style={styles.typingText}>Ana está escribiendo...</Text>
        </View>

        {/* Input */}
        <View style={styles.inputBar}>
          <TouchableOpacity style={{ padding: 4 }}>
            <Feather name="paperclip" size={20} color="#C4A8B4" />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Escribe un mensaje..."
            placeholderTextColor={theme.colors.mutedFg}
            onSubmitEditing={send}
            returnKeyType="send"
          />
          <TouchableOpacity style={{ padding: 4 }}>
            <Feather name="smile" size={20} color="#C4A8B4" />
          </TouchableOpacity>
          <TouchableOpacity onPress={send}
            style={[styles.sendBtn, input.trim() ? styles.sendBtnActive : styles.sendBtnInactive]}>
            <Feather name="send" size={16} color={input.trim() ? '#fff' : '#C4A8B4'} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 16, paddingVertical: 10,
    backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: theme.colors.border,
  },
  chatName: { fontSize: 15, fontWeight: '700', color: theme.colors.foreground },
  onlineRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 1 },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#4CAF50' },
  onlineText: { fontSize: 11, color: theme.colors.mutedFg },
  headerBtn: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: theme.colors.inputBg, alignItems: 'center', justifyContent: 'center',
  },
  messageList: { padding: 16, gap: 12, paddingBottom: 8 },
  datePill: {
    alignSelf: 'center', backgroundColor: theme.colors.muted,
    borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, marginBottom: 8,
  },
  dateText: { fontSize: 11, color: theme.colors.mutedFg },
  bubbleWrap: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  bubbleRight: { flexDirection: 'row-reverse' },
  bubble: { maxWidth: '75%', padding: 12, paddingBottom: 8 },
  bubbleDoctorShape: { borderRadius: 18, borderBottomRightRadius: 4 },
  bubblePatientShape: {
    borderRadius: 18, borderBottomLeftRadius: 4,
    backgroundColor: '#fff',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  bubbleTextDoctor: { color: '#fff', fontSize: 14, lineHeight: 20 },
  bubbleTimeDoctor: { color: 'rgba(255,255,255,0.65)', fontSize: 10, marginTop: 4, alignSelf: 'flex-end' },
  bubbleTextPatient: { color: theme.colors.foreground, fontSize: 14, lineHeight: 20 },
  bubbleTimePatient: { color: theme.colors.mutedFg, fontSize: 10, marginTop: 4, alignSelf: 'flex-end' },
  typingRow: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 20, paddingBottom: 4,
  },
  typingDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: theme.colors.accent },
  typingText: { fontSize: 11, color: theme.colors.mutedFg },
  inputBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 14, paddingVertical: 10,
    backgroundColor: '#fff', marginHorizontal: 12, marginBottom: 12,
    borderRadius: 20,
    shadowColor: theme.colors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 16, elevation: 4,
  },
  input: { flex: 1, fontSize: 14, color: theme.colors.foreground, paddingVertical: 4 },
  sendBtn: {
    width: 36, height: 36, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  sendBtnActive: { backgroundColor: theme.colors.primary },
  sendBtnInactive: { backgroundColor: theme.colors.muted },
});
