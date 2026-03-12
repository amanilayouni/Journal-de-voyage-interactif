import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { formatDateTime } from '../utils/formatters';

const palette = {
  bleuProfond: '#243874',
  vertSauge: '#5B9B8B',
  orangeCoquelicot: '#F26445',
  jauneAmbre: '#DDAA4E',
  marronNoisette: '#9C744B',
  fond: '#F8F5F0',
  blanc: '#FFFFFF',
  texte: '#2F2A24',
  texteDoux: '#7A6E63',
  bordure: '#E8DED2',
};

export default function PhotoCard({ photo, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <View style={styles.row}>
        <Image source={{ uri: photo.uri }} style={styles.thumbnail} />
        <View style={styles.content}>
          <Text style={styles.title}>{photo.title || 'Sans titre'}</Text>
          <Text style={styles.metaText}>{formatDateTime(photo.takenAt)}</Text>
          <Text numberOfLines={1} style={styles.metaText}>
            {photo.address || 'Adresse inconnue'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.blanc,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: palette.bordure,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    width: 82,
    height: 82,
    borderRadius: 14,
    marginRight: 12,
    backgroundColor: palette.bordure,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: palette.bleuProfond,
    marginBottom: 4,
  },
  metaText: {
    fontSize: 13,
    color: palette.texteDoux,
    lineHeight: 18,
  },
});