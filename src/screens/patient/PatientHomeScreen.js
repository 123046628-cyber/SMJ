import React, { useContext } from 'react';
import {View, Text, ScrollView, TouchableOpacity, Image,StyleSheet} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { AuthContext } from '../../context/AuthContext';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import Badge from '../../components/common/Badge';

const quickActions = [
  {
    icon: 'person-outline',
    label: 'Datos\npersonales',
    color: '#FCE4EC',
    screen: 'Perfil',
  },
  {
    icon: 'heart-outline',
    label: 'Consejos\nde salud',
    color: '#F3E5F5',
    screen: 'Artículos',
    articleIndex: 0,
  },
  {
    icon: 'fitness-outline',
    label: 'Sobre\nnosotros',
    color: '#E8F5E9',
    screen: null,
  },
  {
    icon: 'medkit-outline',
    label: 'Especialistas',
    color: '#E3F2FD',
    screen: 'Médicos',
  },
  {
    icon: 'book-outline',
    label: 'Artículos\nmédicos',
    color: '#FFF9C4',
    screen: 'Artículos',
  },
  {
    icon: 'calendar-outline',
    label: 'Citas',
    color: '#FCE4EC',
    screen: 'Citas',
  },
];

export default function PatientHomeScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const userName = user?.name || 'Usuario';
  const week = user?.week || '24';

  const getCurrentDate = () => {
  const today = new Date();
  const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  
  const dayName = days[today.getDay()];
  const dayNumber = today.getDate();
  const monthName = months[today.getMonth()];
  
  return `${dayName}, ${dayNumber} ${monthName}`;
    };

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.date}>{getCurrentDate()}</Text>
            <Text style={styles.greeting}>
              Bienvenida/o,{'\n'}{userName}
            </Text>
          </View>
          <View style={styles.bellContainer}>
            <TouchableOpacity style={styles.bellButton}>
              <Ionicons name="notifications-outline" size={20} color={ROSE} />
            </TouchableOpacity>
            <View style={styles.badgeDot}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardDecor} />
          <Text style={styles.cardLabel}>Estado actual</Text>
          <Text style={styles.cardTitle}>Semana {week} de embarazo</Text>
          <View style={styles.cardRow}>
            <View>
              <Text style={styles.cardSmallLabel}>Próxima cita</Text>
              <Text style={styles.cardValue}>28 jul, 10:00am</Text>
            </View>
            <View style={styles.cardDivider} />
            <View>
              <Text style={styles.cardSmallLabel}>Dr. Rodríguez</Text>
              <Text style={styles.cardValue}>Ginecología</Text>
            </View>
          </View>
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Accesos rápidos</Text>
          <View style={styles.grid}>
            {quickActions.map((item, index) => (
  <TouchableOpacity
    key={index}
    style={styles.gridItem}
    onPress={() => {
      if (!item.screen) return;

      if (item.articleIndex !== undefined) {
        navigation.navigate(item.screen, {
          articleIndex: item.articleIndex,
        });
      } else {
        navigation.navigate(item.screen);
      }
    }}
  >
    <View style={[styles.iconCircle, { backgroundColor: item.color }]}>
      <Ionicons name={item.icon} size={22} color={ROSE} />
    </View>
    <Text style={styles.gridLabel}>{item.label}</Text>
  </TouchableOpacity>
))}
          </View>
        </View>

        <View style={styles.articles}>
          <View style={styles.articlesHeader}>
            <Text style={styles.sectionTitle}>Artículos recientes</Text>
            <TouchableOpacity
            onPress={() => navigation.navigate('Artículos')}
            >
            <Text style={styles.seeAll}>Ver todos</Text>
            </TouchableOpacity>
          </View>
          {[
  {
    title: 'Cambios normales durante el primer trimestre',
    time: '6 min',
    tag: 'Embarazo',
    articleIndex: 0,
    image: require('../../../assets/artEmb.png'),
  },
  {
    title: 'Guía completa de lactancia materna',
    time: '10 min',
    tag: 'Lactancia',
    articleIndex: 1,
    image: require('../../../assets/artLac.png'),
  },
].map((article, idx) => (
  <TouchableOpacity
    key={idx}
    style={styles.articleItem}
    onPress={() =>
      navigation.navigate('Artículos', {
        articleIndex: article.articleIndex,
      })
    }
  >
    <Image
      source={article.image}
      style={styles.articleImage}
    />
    <View style={styles.articleContent}>
      <Badge label={article.tag} color="rose" />
      <Text style={styles.articleTitle}>{article.title}</Text>
      <Text style={styles.articleTime}>{article.time} de lectura</Text>
    </View>
  </TouchableOpacity>
))}
          
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PINK_BG,
  },

  scrollContent: {
    paddingBottom: 80,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    paddingVertical: 8,
  },

  date: {
    fontSize: 14,
    color: GRAY,
  },

  greeting: {
    fontSize: 24,
    fontWeight: '900',
    color: PRIMARY_DARK,
    lineHeight: 32,
  },

  bellContainer: {
    marginTop: 4,
  },

  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  badgeDot: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: ROSE,
    justifyContent: 'center',
    alignItems: 'center',
  },

  badgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: 'bold',
  },

  card: {
    marginHorizontal: 24,
    marginVertical: 16,
    borderRadius: 24,
    padding: 20,
    backgroundColor: ROSE,
    overflow: 'hidden',
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.3,
    shadowRadius: 32,
    elevation: 8,
  },

  cardDecor: {
    position: 'absolute',
    top: -16,
    right: -16,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },

  cardLabel: {
    color: '#FCE4EC',
    fontSize: 12,
    fontWeight: '500',
  },

  cardTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 4,
    marginBottom: 12,
  },

  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  cardSmallLabel: {
    color: '#FCE4EC',
    fontSize: 12,
  },

  cardValue: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },

  cardDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },

  quickActions: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1023',
    marginBottom: 12,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  gridItem: {
    width: '30%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 2,
  },

  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  gridLabel: {
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
    color: '#1A1023',
    marginTop: 4,
    lineHeight: 14,
  },

  articles: {
    paddingHorizontal: 24,
  },

  articlesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  seeAll: {
    fontSize: 12,
    fontWeight: '600',
    color: ROSE,
  },

  articleItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    shadowColor: ROSE,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 2,
  },

  articleImage: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: 12,
  },

  articleContent: {
    flex: 1,
  },

  articleTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1023',
    marginTop: 4,
    lineHeight: 18,
  },

  articleTime: {
    fontSize: 12,
    color: GRAY,
    marginTop: 2,
  },
});