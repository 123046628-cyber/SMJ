import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ROSE, PINK_BG, PRIMARY_DARK, GRAY } from '../../utils/colors';
import StatusBarCustom from '../../components/common/StatusBarCustom';
import Badge from '../../components/common/Badge';
import Avatar from '../../components/common/Avatar';
import { useEffect } from 'react';

const articles = [
  {
    title: 'Cambios normales durante el primer trimestre',
    tag: 'Embarazo',
    time: '6 min',
    image: require('../../../assets/artEmb.png'),
  },
  {
    title: 'Guía completa de lactancia materna',
    tag: 'Lactancia',
    time: '10 min',
    image: require('../../../assets/artLac.png')
  },
  {
    title: 'Señales de alarma que debes conocer',
    tag: 'Salud',
    time: '7 min',
    image: require('../../../assets/artSeña.png')
  },
  {
    title: 'Preparación para el parto natural',
    tag: 'Parto',
    time: '12 min',
    image: require('../../../assets/artPart.png')
  },
];

export default function PatientArticlesScreen({ route }) {
  const initialArticle = route?.params?.articleIndex ?? null;
  const [reading, setReading] = useState(null);

  useEffect(() => {
  if (route?.params?.articleIndex !== undefined) {
    setReading(route.params.articleIndex);
  }
}, [route?.params?.articleIndex]);

  if (reading !== null) {
    const article = articles[reading];
    return (
      <View style={styles.container}>
        <StatusBarCustom />
        <View style={styles.readingHeader}>
          <TouchableOpacity onPress={() => setReading(null)} style={styles.backButton}>
            <Ionicons name="chevron-back" size={20} color={ROSE} />
          </TouchableOpacity>
          <Badge label={article.tag} color="rose" />
        </View>
        <ScrollView contentContainerStyle={styles.readingContent}>
          <Image
            source={article.image}
            style={styles.readingImage}
            />
          <View style={styles.readingBody}>
            <Text style={styles.readingTitle}>{article.title}</Text>
            <View style={styles.authorRow}>
              <Avatar name="Dra. M. Rodríguez" size={32} />
              <View>
                <Text style={styles.authorName}>Dra. María Rodríguez</Text>
                <Text style={styles.authorMeta}>{article.time} de lectura • 23 jun 2026</Text>
              </View>
            </View>
            <Text style={styles.paragraph}>
              Durante el embarazo, el cuerpo atraviesa una serie de cambios fisiológicos importantes que son
              completamente normales. Es esencial conocerlos para distinguirlos de situaciones que requieren
              atención médica inmediata.
            </Text>
            <Text style={styles.paragraph}>
              Los náuseas matutinas, la fatiga y los cambios en los senos son los primeros signos que la mayoría
              de las mujeres experimentan. Estos síntomas suelen mejorar hacia el segundo trimestre cuando los
              niveles hormonales se estabilizan.
            </Text>
            <Text style={styles.paragraph}>
              Es importante mantener una comunicación abierta con tu médico y asistir a todas las citas prenatales
              programadas. La detección temprana de cualquier complicación puede marcar una diferencia significativa
              en los resultados.
            </Text>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBarCustom />
      <View style={styles.header}>
        <Text style={styles.title}>Artículos</Text>
        <Text style={styles.subtitle}>Información médica confiable</Text>
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {articles.map((item, index) => (
          <TouchableOpacity key={index} style={styles.card} onPress={() => setReading(index)}>
            <Image
            source={item.image}
            style={styles.cardImage}
            />
            <View style={styles.cardContent}>
              <View style={styles.cardHeader}>
                <Badge label={item.tag} color="rose" />
                <Text style={styles.cardTime}>{item.time}</Text>
              </View>
              <Text style={styles.cardTitle}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PINK_BG
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 8
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: PRIMARY_DARK
  },
  subtitle: {
    fontSize: 12,
    color: GRAY,
    marginTop: 2
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 80,
    gap: 16
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: ROSE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4
  },
  cardImage: {
    width: '100%',
    height: 160
  },
  cardContent: {
    padding: 16
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4
  },
  cardTime: {
    fontSize: 12,
    color: GRAY
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1023',
    lineHeight: 20
  },
  readingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 12
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2
  },
  readingContent: {
    paddingBottom: 40
  },
  readingImage: {
    width: '100%',
    height: 200
  },
  readingBody: {
    paddingHorizontal: 24,
    paddingTop: 20
  },
  readingTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: PRIMARY_DARK,
    lineHeight: 32,
    marginBottom: 12
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16
  },
  authorName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A1023'
  },
  authorMeta: {
    fontSize: 12,
    color: GRAY
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    color: '#4A3040',
    marginBottom: 16
  },
});