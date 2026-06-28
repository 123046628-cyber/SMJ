import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { doctors } from '../../data/mockData';

export default function PatientSpecialistsScreen() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = doctors.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.header}>
        <Text style={styles.title}>Especialistas</Text>
        <Text style={styles.subtitle}>{filtered.length} médicos disponibles</Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={16} color="#F48FB1" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar especialista..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor={GRAY}
        />
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.map((doctor, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => setSelected(index)}
          >
            <Avatar name={doctor.name} size={56} />
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.cardName}>{doctor.name}</Text>
                  <Text style={styles.cardSpecialty}>{doctor.specialty}</Text>
                </View>
                <Badge
                  label={doctor.available ? 'Disponible' : 'No disponible'}
                  color={doctor.available ? 'green' : 'gray'}
                />
              </View>
              <View style={styles.cardFooter}>
                <View style={styles.rating}>
                  <Ionicons name="star" size={12} color="#FFB300" />
                  <Text style={styles.ratingText}>{doctor.rating}</Text>
                  <Text style={styles.reviews}>({doctor.reviews} reseñas)</Text>
                </View>
                <TouchableOpacity style={styles.contactButton}>
                  <Text style={styles.contactText}>Contactar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {selected !== null && (
        <View style={styles.overlay}>
          <TouchableOpacity style={styles.overlayBg} onPress={() => setSelected(null)} />
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <Avatar name={doctors[selected].name} size={64} />
              <View style={styles.sheetInfo}>
                <Text style={styles.sheetName}>{doctors[selected].name}</Text>
                <Text style={styles.sheetSpecialty}>{doctors[selected].specialty}</Text>
                <View style={styles.sheetRating}>
                  <Ionicons name="star" size={12} color="#FFB300" />
                  <Text style={styles.sheetRatingText}>{doctors[selected].rating}</Text>
                  <Text style={styles.sheetReviews}>({doctors[selected].reviews} reseñas)</Text>
                </View>
              </View>
            </View>
            <View style={styles.sheetActions}>
              {[
                { icon: 'call-outline', label: 'Llamar' },
                { icon: 'videocam-outline', label: 'Video' },
                { icon: 'chatbubble-outline', label: 'Chat' },
              ].map((action, idx) => (
                <TouchableOpacity key={idx} style={styles.actionButton}>
                  <Ionicons name={action.icon} size={18} color={ROSE} />
                  <Text style={styles.actionLabel}>{action.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Button title="Solicitar cita" onPress={() => setSelected(null)} />
            <TouchableOpacity onPress={() => setSelected(null)} style={styles.closeSheet}>
              <Text style={styles.closeText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PINK_BG,
  },

  header: {
    paddingHorizontal: 24,
    paddingVertical: 8,
  },

  title: {
    fontSize: 28,
    fontWeight: '900',
    color: PRIMARY_DARK,
  },

  subtitle: {
    fontSize: 12,
    color: GRAY,
    marginTop: 2,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 24,
    marginVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(216,27,96,0.12)',
  },

  searchIcon: {
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: '#1A1023',
  },

  list: {
    paddingHorizontal: 24,
    paddingBottom: 80,
    gap: 12,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 2,
    alignItems: 'center',
  },

  cardContent: {
    flex: 1,
    marginLeft: 12,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  cardName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1023',
  },

  cardSpecialty: {
    fontSize: 12,
    color: GRAY,
    marginTop: 2,
  },

  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },

  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A1023',
  },

  reviews: {
    fontSize: 12,
    color: GRAY,
  },

  contactButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: ROSE,
  },

  contactText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    zIndex: 50,
  },

  overlayBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(26,16,35,0.5)',
  },

  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    gap: 16,
  },

  sheetHandle: {
    width: 48,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E0E0E0',
    alignSelf: 'center',
    marginBottom: 8,
  },

  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  sheetInfo: {
    flex: 1,
  },

  sheetName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1023',
  },

  sheetSpecialty: {
    fontSize: 14,
    color: GRAY,
  },

  sheetRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },

  sheetRatingText: {
    fontSize: 12,
    fontWeight: '600',
  },

  sheetReviews: {
    fontSize: 12,
    color: GRAY,
  },

  sheetActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  actionButton: {
    alignItems: 'center',
    backgroundColor: '#FFF0F4',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 20,
    gap: 4,
  },

  actionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: PRIMARY_DARK,
  },

  closeSheet: {
    alignItems: 'center',
    paddingVertical: 8,
  },

  closeText: {
    fontSize: 14,
    fontWeight: '600',
    color: GRAY,
  },
});