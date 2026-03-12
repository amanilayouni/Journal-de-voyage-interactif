import React from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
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

export default function SyncStatusCard({
  isOnline,
  syncStatus,
  syncError,
  lastSyncAt,
  outboxCount,
  onSyncPress,
}) {
  const statusLabel =
    syncStatus === 'syncing'
      ? 'Synchronisation en cours'
      : syncStatus === 'success'
      ? 'Synchronisation OK'
      : syncStatus === 'error'
      ? 'Erreur de synchronisation'
      : 'Synchronisation inactive';

  return (
    <View style={styles.card}>
      <Text style={styles.title}>État réseau & sync</Text>

      <Text style={styles.smallText}>
        Réseau : {isOnline ? 'En ligne' : 'Hors ligne'}
      </Text>

      <Text style={styles.smallText}>Statut : {statusLabel}</Text>

      <Text style={styles.smallText}>
        Éléments en attente : {outboxCount}
      </Text>

      <Text style={styles.smallText}>
        Dernière sync : {lastSyncAt ? formatDateTime(lastSyncAt) : 'Jamais'}
      </Text>

      {syncError ? (
        <Text style={styles.errorText}>{syncError}</Text>
      ) : null}

      <TouchableOpacity
        style={styles.button}
        onPress={onSyncPress}
        disabled={syncStatus === 'syncing'}
      >
        <Text style={styles.buttonText}>
          {syncStatus === 'syncing' ? 'Synchronisation...' : 'Synchroniser maintenant'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.blanc,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: palette.bordure,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: palette.bleuProfond,
    marginBottom: 10,
  },
  smallText: {
    fontSize: 13,
    color: palette.texteDoux,
    lineHeight: 19,
    marginBottom: 4,
  },
  errorText: {
    fontSize: 13,
    color: palette.orangeCoquelicot,
    marginTop: 6,
  },
  button: {
    backgroundColor: palette.bleuProfond,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: palette.blanc,
    fontWeight: '800',
    fontSize: 15,
  },
});