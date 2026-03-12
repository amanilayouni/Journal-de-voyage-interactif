import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  Modal,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { usePhotos } from '../state/PhotoContext';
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

export default function MapScreen({ navigation }) {
  const { photos } = usePhotos();
  const [selectedLocation, setSelectedLocation] = useState(null);

  const photosWithCoords = photos.filter(
    (photo) => photo.latitude != null && photo.longitude != null
  );

  const groupedLocations = useMemo(() => {
    const map = {};

    photosWithCoords.forEach((photo) => {
      // Regroupement par coordonnées arrondies
      const latKey = Number(photo.latitude).toFixed(4);
      const lonKey = Number(photo.longitude).toFixed(4);
      const key = `${latKey}-${lonKey}`;

      if (!map[key]) {
        map[key] = {
          key,
          latitude: photo.latitude,
          longitude: photo.longitude,
          photos: [],
        };
      }

      map[key].photos.push(photo);
    });

    return Object.values(map).map((group) => {
      // On essaie de récupérer une adresse connue parmi les photos du groupe
      const knownAddressPhoto = group.photos.find(
        (photo) =>
          photo.address &&
          photo.address.trim() &&
          photo.address.trim().toLowerCase() !== 'lieu inconnu' &&
          photo.address.trim().toLowerCase() !== 'adresse inconnue'
      );

      return {
        ...group,
        address: knownAddressPhoto?.address || 'Lieu inconnu',
      };
    });
  }, [photosWithCoords]);

  const initialRegion = useMemo(() => {
    if (groupedLocations.length) {
      return {
        latitude: groupedLocations[0].latitude,
        longitude: groupedLocations[0].longitude,
        latitudeDelta: 0.08,
        longitudeDelta: 0.08,
      };
    }

    return {
      latitude: 48.8566,
      longitude: 2.3522,
      latitudeDelta: 8,
      longitudeDelta: 8,
    };
  }, [groupedLocations]);

  return (
    <View style={styles.screen}>
      <View style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <View style={styles.heroIcon}>
            <Ionicons name="map-outline" size={28} color={palette.blanc} />
          </View>

          <View style={styles.heroBadge}>
            <Ionicons name="location-outline" size={14} color={palette.bleuProfond} />
            <Text style={styles.heroBadgeText}>
              {groupedLocations.length} lieu(x)
            </Text>
          </View>
        </View>

        <Text style={styles.pageTitle}>Carte des souvenirs</Text>
        <Text style={styles.pageSubtitle}>
          Explore les photos géolocalisées et retrouve chaque souvenir directement sur la carte.
        </Text>
      </View>

      <View style={styles.mapCard}>
        <MapView style={styles.map} initialRegion={initialRegion}>
          {groupedLocations.map((location) => (
            <Marker
              key={location.key}
              coordinate={{
                latitude: location.latitude,
                longitude: location.longitude,
              }}
              title={location.address}
              description={`${location.photos.length} photo(s)`}
              onPress={() => setSelectedLocation(location)}
            >
              <View style={styles.customMarker}>
                <Ionicons name="location" size={18} color={palette.blanc} />
                {location.photos.length > 1 ? (
                  <View style={styles.markerBadge}>
                    <Text style={styles.markerBadgeText}>
                      {location.photos.length}
                    </Text>
                  </View>
                ) : null}
              </View>
            </Marker>
          ))}
        </MapView>
      </View>

      {!groupedLocations.length && (
        <View style={styles.emptyCard}>
          <Ionicons name="compass-outline" size={32} color={palette.vertSauge} />
          <Text style={styles.emptyTitle}>Aucune photo géolocalisée</Text>
          <Text style={styles.emptyText}>
            Ajoute une photo avec position GPS pour voir apparaître des marqueurs sur la carte.
          </Text>
        </View>
      )}

      <Modal
        visible={!!selectedLocation}
        animationType="slide"
        transparent
        onRequestClose={() => setSelectedLocation(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {selectedLocation && (
              <>
                <View style={styles.modalHandle} />

                <Text style={styles.modalTitle}>
                  {selectedLocation.address}
                </Text>

                <Text style={styles.modalSubtitle}>
                  {selectedLocation.photos.length} photo(s) dans cette localisation
                </Text>

                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.modalScrollContent}
                >
                  {selectedLocation.photos.map((photo) => (
                    <View key={photo.id} style={styles.photoCard}>
                      <Image source={{ uri: photo.uri }} style={styles.modalImage} />

                      <View style={styles.infoCard}>
                        <Text style={styles.photoTitle}>
                          {photo.title || 'Sans titre'}
                        </Text>

                        <View style={styles.infoRow}>
                          <Ionicons
                            name="time-outline"
                            size={18}
                            color={palette.orangeCoquelicot}
                          />
                          <Text style={styles.infoText}>
                            {formatDateTime(photo.takenAt)}
                          </Text>
                        </View>

                        <View style={styles.infoRow}>
                          <Ionicons
                            name="location-outline"
                            size={18}
                            color={palette.vertSauge}
                          />
                          <Text style={styles.infoText}>
                            {photo.address || 'Lieu inconnu'}
                          </Text>
                        </View>
                      </View>

                      <TouchableOpacity
                        style={styles.primaryButton}
                        onPress={() => {
                          navigation.navigate('PhotoDetail', {
                            photoId: photo.id,
                          });
                          setSelectedLocation(null);
                        }}
                      >
                        <Text style={styles.buttonText}>Voir le détail</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </ScrollView>

                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={() => setSelectedLocation(null)}
                >
                  <Text style={styles.buttonText}>Fermer</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.fond,
    padding: 16,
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
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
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
  pageTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: palette.blanc,
    marginBottom: 8,
  },
  pageSubtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: 'rgba(255,255,255,0.82)',
  },
  mapCard: {
    flex: 1,
    borderRadius: 26,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: palette.bordure,
    backgroundColor: palette.blanc,
    marginBottom: 12,
  },
  map: {
    flex: 1,
  },
  customMarker: {
    backgroundColor: palette.orangeCoquelicot,
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: palette.blanc,
  },
  markerBadge: {
    position: 'absolute',
    top: -6,
    right: -8,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: palette.bleuProfond,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  markerBadgeText: {
    color: palette.blanc,
    fontSize: 10,
    fontWeight: '800',
  },
  emptyCard: {
    backgroundColor: palette.blanc,
    borderRadius: 22,
    paddingVertical: 24,
    paddingHorizontal: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: palette.bordure,
    marginTop: 4,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: palette.bleuProfond,
    marginTop: 10,
    marginBottom: 6,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: palette.texteDoux,
    textAlign: 'center',
    lineHeight: 20,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(36, 56, 116, 0.28)',
  },
  modalCard: {
    backgroundColor: palette.blanc,
    padding: 16,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '85%',
  },
  modalHandle: {
    width: 52,
    height: 5,
    borderRadius: 999,
    backgroundColor: '#D8CEC2',
    alignSelf: 'center',
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: palette.bleuProfond,
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 14,
    color: palette.texteDoux,
    marginBottom: 14,
  },
  modalScrollContent: {
    paddingBottom: 12,
  },
  photoCard: {
    marginBottom: 18,
  },
  photoTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: palette.bleuProfond,
    marginBottom: 10,
  },
  modalImage: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    marginBottom: 14,
  },
  infoCard: {
    backgroundColor: '#FFF9F1',
    borderWidth: 1,
    borderColor: '#F1E1C7',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  infoText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: palette.texte,
    lineHeight: 20,
  },
  primaryButton: {
    backgroundColor: palette.orangeCoquelicot,
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 10,
  },
  secondaryButton: {
    backgroundColor: palette.vertSauge,
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: palette.blanc,
    fontWeight: '800',
    fontSize: 15,
  },
});