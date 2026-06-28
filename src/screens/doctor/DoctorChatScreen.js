import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE, PINK_BG } from '../../utils/colors';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import Avatar from '../../components/common/Avatar';

const initialMessages = [
  { from: 'patient', text: 'Doctora, tengo una pregunta sobre los resultados de mi análisis', time: '10:15 AM' },
  { from: 'doctor', text: 'Claro, cuéntame. ¿Qué te preocupa?', time: '10:16 AM' },
  { from: 'patient', text: 'El nivel de hierro salió en 10.2. ¿Es normal para la semana 24?', time: '10:17 AM' },
  { from: 'doctor', text: 'Está un poco bajo, pero nada alarmante. Vamos a ajustar el suplemento de hierro a 60mg diarios. ¿Lo tienes disponible?', time: '10:18 AM' },
  { from: 'patient', text: 'Sí, lo tengo. ¿Lo tomo con el desayuno?', time: '10:20 AM' },
  { from: 'doctor', text: 'Mejor en ayunas con jugo de naranja para mejor absorción. ¡Y no te preocupes, estás haciendo todo muy bien! 💪', time: '10:21 AM' },
];

export default function DoctorChatScreen() {
  const [msg, setMsg] = useState('');
  const [chat, setChat] = useState(initialMessages);
  const scrollViewRef = useRef();

  const send = () => {
    if (!msg.trim()) return;
    setChat([...chat, { from: 'doctor', text: msg, time: 'Ahora' }]);
    setMsg('');
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.header}>
        <Avatar name="Ana García" size={40} />
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>Ana García López</Text>
          <View style={styles.onlineStatus}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>En línea</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.headerIcon}><Ionicons name="call-outline" size={16} color={ROSE} /></TouchableOpacity>
        <TouchableOpacity style={styles.headerIcon}><Ionicons name="videocam-outline" size={16} color={ROSE} /></TouchableOpacity>
      </View>

      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={styles.chatContent}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        <View style={styles.dateBadge}><Text style={styles.dateText}>Hoy, 23 de junio</Text></View>
        {chat.map((m, i) => (
          <View key={i} style={[styles.messageRow, m.from === 'doctor' ? styles.myMessageRow : styles.otherMessageRow]}>
            {m.from === 'patient' && <Avatar name="Ana" size={28} />}
            <View style={[styles.messageBubble, m.from === 'doctor' ? styles.myBubble : styles.otherBubble]}>
              <Text style={[styles.messageText, m.from === 'doctor' ? styles.myText : styles.otherText]}>{m.text}</Text>
              <Text style={[styles.messageTime, m.from === 'doctor' ? styles.myTime : styles.otherTime]}>{m.time}</Text>
            </View>
          </View>
        ))}
        <View style={styles.typingIndicator}>
          <View style={styles.typingDots}>
            <View style={styles.dot} /><View style={styles.dot} /><View style={styles.dot} />
          </View>
          <Text style={styles.typingText}>Ana está escribiendo...</Text>
        </View>
      </ScrollView>

      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.inputIcon}><Ionicons name="attach-outline" size={18} color="#C4A8B4" /></TouchableOpacity>
        <TextInput style={styles.input} placeholder="Escribe un mensaje..." value={msg} onChangeText={setMsg} onSubmitEditing={send} />
        <TouchableOpacity style={styles.inputIcon}><Ionicons name="happy-outline" size={18} color="#C4A8B4" /></TouchableOpacity>
        <TouchableOpacity style={[styles.sendButton, msg.trim() ? styles.sendActive : styles.sendInactive]} onPress={send}>
          <Ionicons name="send-outline" size={16} color={msg.trim() ? '#fff' : '#C4A8B4'} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PINK_BG,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 8,
  },

  headerInfo: {
    flex: 1,
  },

  headerName: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#1A1023',
  },

  onlineStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
  },

  onlineText: {
    fontSize: 12,
    color: '#9E6B7F',
  },

  headerIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  chatContent: {
    padding: 16,
    paddingBottom: 20,
    gap: 8,
  },

  dateBadge: {
    alignItems: 'center',
    marginBottom: 12,
  },

  dateText: {
    backgroundColor: '#F8E8EE',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 12,
    color: '#9E6B7F',
  },

  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },

  myMessageRow: {
    justifyContent: 'flex-end',
  },

  otherMessageRow: {
    justifyContent: 'flex-start',
  },

  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16,
  },

  myBubble: {
    backgroundColor: ROSE,
    borderBottomRightRadius: 4,
  },

  otherBubble: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },

  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },

  myText: {
    color: '#fff',
  },

  otherText: {
    color: '#1A1023',
  },

  messageTime: {
    fontSize: 10,
    marginTop: 4,
  },

  myTime: {
    color: '#FCE4EC',
  },

  otherTime: {
    color: '#9E6B7F',
  },

  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginLeft: 36,
  },

  typingDots: {
    flexDirection: 'row',
    gap: 4,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F48FB1',
  },

  typingText: {
    fontSize: 12,
    color: '#9E6B7F',
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 80,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },

  inputIcon: {
    padding: 4,
  },

  input: {
    flex: 1,
    paddingVertical: 8,
    fontSize: 14,
    color: '#1A1023',
  },

  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  sendActive: {
    backgroundColor: ROSE,
  },

  sendInactive: {
    backgroundColor: '#F8E8EE',
  },
});