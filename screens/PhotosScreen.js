import React, { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePhotos } from '../state/PhotoContext';
import { getCurrentCoords } from '../services/locationService';
import { filterPhotos } from '../utils/filters';
import PhotoCard from '../components/PhotoCard';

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

export default function PhotosScreen({ navigation }) {
  const { photos, selectedDate, setSelectedDate } = usePhotos();
  const [keyword, setKeyword] = useState('');
  const [radiusKm, setRadiusKm] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    const loadLocation = async () => {
      try {
        const coords = await getCurrentCoords();
        setUserLocation(coords);
      } catch (error) {
        setUserLocation(null);
      }
    };

    loadLocation();
  }, []);

  useEffect(() => {
    setVisibleCount(6);
  }, [keyword, radiusKm, selectedDate, photos.length]);

  const filteredPhotos = useMemo(() => {
    return filterPhotos(photos, {
      selectedDate,
      keyword,
      radiusKm,
      userLocation,
    });
  }, [photos, selectedDate, keyword, radiusKm, userLocation]);

  const visiblePhotos = filteredPhotos.slice(0, visibleCount);

  const renderHeader = () => (
    <>
      <View style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <View style={styles.heroIcon}>
            <Ionicons name="images-outline" size={28} color={palette.blanc} />
          </View>

          <View style={styles.heroBadge}>
            <Ionicons name="funnel-outline" size={14} color={palette.bleuProfond} />
            <Text style={styles.heroBadgeText}>Filtres actifs</Text>
          </View>
        </View>

        <Text style={styles.pageTitle}>Liste / Galerie</Text>
        <Text style={styles.pageSubtitle}>
          Recherche tes souvenirs par mot-clé, date ou rayon géographique.
        </Text>
      </View>

      <View style={styles.filtersCard}>
        <Text style={styles.sectionTitle}>Filtres</Text>

        <View style={styles.inputWrapper}>
          <Ionicons name="search-outline" size={18} color={palette.marronNoisette} />
          <TextInput
            style={styles.input}
            placeholder="Recherche par titre, note, lieu..."
            placeholderTextColor={palette.texteDoux}
            value={keyword}
            onChangeText={setKeyword}
          />
        </View>

        <View style={styles.inputWrapper}>
          <Ionicons name="navigate-outline" size={18} color={palette.vertSauge} />
          <TextInput
            style={styles.input}
            placeholder="Rayon en km autour de ma position (ex: 10)"
            placeholderTextColor={palette.texteDoux}
            value={radiusKm}
            onChangeText={setRadiusKm}
            keyboardType="numeric"
          />
        </View>

        
      </View>

      <View style={styles.resultsHeader}>
        <View>
          <Text style={styles.resultsEyebrow}>Résultats</Text>
          <Text style={styles.resultsTitle}>
            {filteredPhotos.length} photo(s) trouvée(s)
          </Text>
        </View>

        <View style={styles.resultsBadge}>
          <Text style={styles.resultsBadgeText}>{filteredPhotos.length}</Text>
        </View>
      </View>
    </>
  );

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.listContent}
      data={visiblePhotos}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={renderHeader}
      renderItem={({ item }) => (
        <PhotoCard
          photo={item}
          onPress={() => navigation.navigate('PhotoDetail', { photoId: item.id })}
        />
      )}
      onEndReached={() => {
        if (visibleCount < filteredPhotos.length) {
          setVisibleCount((prev) => prev + 6);
        }
      }}
      onEndReachedThreshold={0.4}
      ListEmptyComponent={
        <View style={styles.emptyCard}>
          <Ionicons name="image-outline" size={34} color={palette.vertSauge} />
          <Text style={styles.emptyTitle}>Aucune photo trouvée</Text>
          <Text style={styles.emptyText}>
            Aucune photo ne correspond aux filtres sélectionnés.
          </Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.fond,
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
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
  filtersCard: {
    backgroundColor: palette.blanc,
    borderWidth: 1,
    borderColor: palette.bordure,
    borderRadius: 22,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: palette.bleuProfond,
    marginBottom: 14,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.blanc,
    borderWidth: 1,
    borderColor: palette.bordure,
    borderRadius: 16,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    color: palette.texte,
    fontSize: 15,
    paddingVertical: 14,
    marginLeft: 10,
  },
  dateFilterButton: {
    backgroundColor: palette.vertSauge,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  dateFilterText: {
    color: palette.blanc,
    fontWeight: '800',
    fontSize: 14,
    textAlign: 'center',
  },
  resultsHeader: {
    backgroundColor: '#FFF9F1',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F1E1C7',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  resultsEyebrow: {
    color: palette.marronNoisette,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 4,
    letterSpacing: 0.8,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: palette.bleuProfond,
  },
  resultsBadge: {
    minWidth: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: palette.jauneAmbre,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  resultsBadgeText: {
    color: palette.blanc,
    fontSize: 16,
    fontWeight: '800',
  },
  emptyCard: {
    backgroundColor: palette.blanc,
    borderRadius: 22,
    paddingVertical: 28,
    paddingHorizontal: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: palette.bordure,
    marginTop: 10,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: palette.bleuProfond,
    marginTop: 12,
    marginBottom: 6,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: palette.texteDoux,
    textAlign: 'center',
    lineHeight: 20,
  },
});