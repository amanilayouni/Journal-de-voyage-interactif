import React, { useMemo } from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Ionicons } from '@expo/vector-icons';
import { usePhotos } from '../state/PhotoContext';
import { formatDayKey } from '../utils/formatters';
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

export default function CalendarScreen({ navigation }) {
  const { photos, selectedDate, setSelectedDate } = usePhotos();

  const markedDates = useMemo(() => {
    const marks = {};

    photos.forEach((photo) => {
      const day = formatDayKey(photo.takenAt);
      marks[day] = {
        ...(marks[day] || {}),
        marked: true,
        dotColor: palette.vertSauge,
      };
    });

    if (selectedDate) {
      marks[selectedDate] = {
        ...(marks[selectedDate] || {}),
        marked: true,
        dotColor: palette.blanc,
        selected: true,
        selectedColor: palette.bleuProfond,
      };
    }

    return marks;
  }, [photos, selectedDate]);

  const filteredPhotos = useMemo(() => {
    if (!selectedDate) return [];
    return photos
      .filter((photo) => formatDayKey(photo.takenAt) === selectedDate)
      .sort((a, b) => new Date(b.takenAt) - new Date(a.takenAt));
  }, [photos, selectedDate]);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <View style={styles.heroIcon}>
            <Ionicons name="calendar-clear-outline" size={28} color={palette.blanc} />
          </View>

          <View style={styles.heroMiniBadge}>
            <Ionicons name="images-outline" size={14} color={palette.bleuProfond} />
            <Text style={styles.heroMiniBadgeText}>{photos.length} photo(s)</Text>
          </View>
        </View>

        <Text style={styles.heroTitle}>Calendrier de voyage</Text>
        <Text style={styles.heroSubtitle}>
          Retrouve tes souvenirs par date, revisite chaque moment et explore tes photos
          enregistrées au fil du temps.
        </Text>

        <View style={styles.heroTags}>
          <View style={[styles.tag, { backgroundColor: 'rgba(255,255,255,0.16)' }]}>
            <Text style={styles.tagText}>
              {selectedDate ? `Date active : ${selectedDate}` : 'Aucun filtre actif'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.calendarCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionEyebrow}>Organisation</Text>
          <Text style={styles.sectionTitle}>Choisir une date</Text>
          <Text style={styles.sectionSubtitle}>
            Les jours marqués indiquent la présence d’au moins une photo.
          </Text>
        </View>

        <Calendar
          markedDates={markedDates}
          onDayPress={(day) => setSelectedDate(day.dateString)}
          theme={{
            backgroundColor: palette.blanc,
            calendarBackground: palette.blanc,
            textSectionTitleColor: palette.marronNoisette,
            selectedDayBackgroundColor: palette.bleuProfond,
            selectedDayTextColor: palette.blanc,
            todayTextColor: palette.orangeCoquelicot,
            dayTextColor: palette.texte,
            textDisabledColor: '#C9BCAF',
            dotColor: palette.vertSauge,
            selectedDotColor: palette.blanc,
            arrowColor: palette.jauneAmbre,
            monthTextColor: palette.bleuProfond,
            indicatorColor: palette.bleuProfond,
            textDayFontWeight: '600',
            textMonthFontWeight: '800',
            textDayHeaderFontWeight: '700',
            textDayFontSize: 15,
            textMonthFontSize: 18,
            textDayHeaderFontSize: 13,
          }}
          style={styles.calendar}
        />
      </View>

      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={[styles.actionButton, styles.clearButton]}
          onPress={() => setSelectedDate('')}
        >
          <Ionicons name="close-circle-outline" size={18} color={palette.blanc} />
          <Text style={styles.actionText}>Retirer le filtre</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.listButton]}
          onPress={() => navigation.navigate('PhotosTab')}
        >
          <Ionicons name="grid-outline" size={18} color={palette.blanc} />
          <Text style={styles.actionText}>Ouvrir la liste</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.resultsCard}>
        <View style={styles.resultsHeader}>
          <View>
            <Text style={styles.resultsEyebrow}>Souvenirs</Text>
            <Text style={styles.resultsTitle}>
              {selectedDate ? `Photos du ${selectedDate}` : 'Sélectionne une date'}
            </Text>
            <Text style={styles.resultsSubtitle}>
              {selectedDate
                ? `${filteredPhotos.length} photo(s) trouvée(s)`
                : 'Appuie sur un jour du calendrier pour afficher les souvenirs.'}
            </Text>
          </View>

          <View style={styles.resultsBadge}>
            <Text style={styles.resultsBadgeText}>{filteredPhotos.length}</Text>
          </View>
        </View>
      </View>

      {filteredPhotos.length ? (
        filteredPhotos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            onPress={() => navigation.navigate('PhotoDetail', { photoId: photo.id })}
          />
        ))
      ) : (
        <View style={styles.emptyCard}>
          <View style={styles.emptyIcon}>
            <Ionicons name="leaf-outline" size={26} color={palette.vertSauge} />
          </View>
          <Text style={styles.emptyTitle}>
            {selectedDate ? 'Aucune photo pour cette date' : 'Aucune date sélectionnée'}
          </Text>
          <Text style={styles.emptyText}>
            {selectedDate
              ? 'Essaie un autre jour marqué pour retrouver un souvenir.'
              : 'Choisis une date dans le calendrier pour afficher les photos associées.'}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.fond,
    padding: 16,
  },
  container: {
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
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.16)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroMiniBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.jauneAmbre,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    gap: 6,
    alignSelf: 'flex-start',
  },
  heroMiniBadgeText: {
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
    marginBottom: 16,
  },
  heroTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tag: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tagText: {
    color: palette.blanc,
    fontSize: 12,
    fontWeight: '700',
  },
  calendarCard: {
    backgroundColor: palette.blanc,
    borderRadius: 26,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: palette.bordure,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionEyebrow: {
    color: palette.vertSauge,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 4,
    letterSpacing: 0.8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: palette.bleuProfond,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: palette.texteDoux,
    lineHeight: 19,
  },
  calendar: {
    borderRadius: 18,
    overflow: 'hidden',
  },
  actionsRow: {
    gap: 12,
    marginBottom: 18,
  },
  actionButton: {
    borderRadius: 18,
    paddingVertical: 15,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  clearButton: {
    backgroundColor: palette.orangeCoquelicot,
  },
  listButton: {
    backgroundColor: palette.vertSauge,
  },
  actionText: {
    color: palette.blanc,
    fontWeight: '800',
    fontSize: 15,
  },
  resultsCard: {
    marginBottom: 12,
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
    marginBottom: 4,
  },
  resultsSubtitle: {
    fontSize: 13,
    color: palette.texteDoux,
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
    borderRadius: 24,
    paddingVertical: 28,
    paddingHorizontal: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: palette.bordure,
    marginTop: 6,
  },
  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#EEF7F4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: palette.bleuProfond,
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