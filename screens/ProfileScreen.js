import React from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePhotos } from '../state/PhotoContext';
import { computeStats } from '../services/statsService';
import { formatOnlyDate } from '../utils/formatters';
import SyncStatusCard from '../components/SyncStatusCard';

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

export default function ProfileScreen() {
  const {
    photos,
    clearAll,
    
  } = usePhotos();

  const stats = computeStats(photos);

  const handleClear = () => {
    Alert.alert(
      'Réinitialiser',
      'Supprimer toutes les photos stockées ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Oui',
          style: 'destructive',
          onPress: async () => {
            await clearAll();
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <View style={styles.profileIconWrapper}>
            <Ionicons name="person-outline" size={34} color={palette.blanc} />
          </View>

          <View style={styles.heroBadge}>
            <Ionicons name="sparkles-outline" size={14} color={palette.bleuProfond} />
            <Text style={styles.heroBadgeText}>Profil voyageur</Text>
          </View>
        </View>

        <Text style={styles.heroTitle}>Profil</Text>
        <Text style={styles.heroSubtitle}>
          Suis les statistiques de tes souvenirs.
        </Text>
      </View>

      <View style={styles.userCard}>
        <View style={styles.userHeader}>
          <View style={styles.userAvatar}>
            <Ionicons name="person-circle-outline" size={48} color={palette.bleuProfond} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.userTitle}>Utilisateur local</Text>
            <Text style={styles.userSubtitle}>Journal de voyage interactif</Text>
          </View>
        </View>

        <View style={styles.userInfoRow}>
          <Ionicons name="albums-outline" size={18} color={palette.vertSauge} />
          <Text style={styles.userInfoText}>Journal de voyage interactif</Text>
        </View>


        <View style={styles.userInfoRow}>
          <Ionicons name="time-outline" size={18} color={palette.jauneAmbre} />
          <Text style={styles.userInfoText}>
            Dernière capture : {formatOnlyDate(stats.latestPhotoDate)}
          </Text>
        </View>
      </View>

      

      <View style={styles.statsHeader}>
        <Text style={styles.statsEyebrow}>Analyse</Text>
        <Text style={styles.statsTitle}>Statistiques</Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#EEF3FF' }]}>
            <Ionicons name="images-outline" size={20} color={palette.bleuProfond} />
          </View>
          <Text style={styles.statValue}>{stats.totalPhotos}</Text>
          <Text style={styles.statLabel}>Nombre de photos</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#EEF7F4' }]}>
            <Ionicons name="location-outline" size={20} color={palette.vertSauge} />
          </View>
          <Text style={styles.statValue}>{stats.uniquePlaces}</Text>
          <Text style={styles.statLabel}>Lieux distincts</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#FFF4ED' }]}>
            <Ionicons name="calendar-outline" size={20} color={palette.orangeCoquelicot} />
          </View>
          <Text style={styles.statValue}>
            {stats.mostActiveDay === 'Aucun'
              ? '—'
              : formatOnlyDate(stats.mostActiveDay)}
          </Text>
          <Text style={styles.statLabel}>Jour le plus actif</Text>
        </View>

        
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={handleClear}
      >
        <Ionicons name="trash-outline" size={18} color={palette.blanc} />
        <Text style={styles.deleteButtonText}>Vider toutes les données</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.fond,
  },
  container: {
    padding: 16,
    paddingBottom: 28,
  },
  heroCard: {
    backgroundColor: palette.bleuProfond,
    borderRadius: 28,
    padding: 20,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileIconWrapper: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.16)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.jauneAmbre,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    gap: 6,
    alignSelf: 'flex-start',
  },
  heroBadgeText: {
    color: palette.bleuProfond,
    fontWeight: '800',
    fontSize: 12,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: palette.blanc,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: 'rgba(255,255,255,0.82)',
  },
  userCard: {
    backgroundColor: palette.blanc,
    borderWidth: 1,
    borderColor: palette.bordure,
    borderRadius: 22,
    padding: 16,
    marginBottom: 16,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  userAvatar: {
    marginRight: 12,
  },
  userTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: palette.bleuProfond,
    marginBottom: 2,
  },
  userSubtitle: {
    fontSize: 13,
    color: palette.texteDoux,
  },
  userInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  userInfoText: {
    marginLeft: 10,
    flex: 1,
    fontSize: 14,
    color: palette.texte,
    lineHeight: 20,
  },
  syncWrapper: {
    marginBottom: 16,
  },
  statsHeader: {
    marginBottom: 12,
  },
  statsEyebrow: {
    color: palette.marronNoisette,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 4,
    letterSpacing: 0.8,
  },
  statsTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: palette.bleuProfond,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: 14,
  },
  statCard: {
    width: '48%',
    backgroundColor: palette.blanc,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: palette.bordure,
    marginBottom: 12,
  },
  statIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: palette.bleuProfond,
    marginBottom: 4,
  },
  statLabel: {
    color: palette.texteDoux,
    fontSize: 13,
    lineHeight: 18,
  },
  deleteButton: {
    backgroundColor: palette.orangeCoquelicot,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  deleteButtonText: {
    color: palette.blanc,
    fontWeight: '800',
    fontSize: 15,
  },
});