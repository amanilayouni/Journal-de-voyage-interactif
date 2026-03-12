import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePhotos } from '../state/PhotoContext';
import { formatDateTime } from '../utils/formatters';
import { validatePhotoInput } from '../utils/validators';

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

export default function PhotoDetailScreen({ route, navigation }) {
  const { photoId } = route.params;
  const { photos, updatePhoto, removePhoto } = usePhotos();

  const photo = useMemo(
    () => photos.find((item) => item.id === photoId),
    [photos, photoId]
  );

  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (photo) {
      setTitle(photo.title || '');
      setNote(photo.note || '');
    }
  }, [photo]);

  if (!photo) {
    return (
      <ScrollView style={styles.screen}>
        <Text style={styles.pageTitle}>Photo introuvable</Text>
      </ScrollView>
    );
  }

  const handleSave = async () => {
    const validation = validatePhotoInput({ title, note });

    if (!validation.isValid) {
      Alert.alert('Validation', validation.errors.join('\n'));
      return;
    }

    await updatePhoto(photo.id, {
      title: title.trim(),
      note: note.trim(),
    });

    Alert.alert(
      'Succès',
      'Photo mise à jour.'
    );
  };

  const handleDelete = () => {
    Alert.alert('Suppression', 'Supprimer cette photo ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          await removePhoto(photo.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <View style={styles.heroIcon}>
            <Ionicons name="image-outline" size={28} color={palette.blanc} />
          </View>

          <View style={styles.heroBadge}>
            <Ionicons name="sparkles-outline" size={14} color={palette.bleuProfond} />
            <Text style={styles.heroBadgeText}>Souvenir enregistré</Text>
          </View>
        </View>

        <Text style={styles.pageTitleWhite}>Détail de la photo</Text>
        <Text style={styles.pageSubtitleWhite}>
          Consulte les informations du souvenir et modifie son contenu si nécessaire.
        </Text>
      </View>

      <Image source={{ uri: photo.uri }} style={styles.image} />

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Informations</Text>

        <View style={styles.infoRow}>
          <Ionicons name="time-outline" size={18} color={palette.orangeCoquelicot} />
          <Text style={styles.infoText}>Date : {formatDateTime(photo.takenAt)}</Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={18} color={palette.vertSauge} />
          <Text style={styles.infoText}>Lieu : {photo.address || 'Inconnu'}</Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="navigate-outline" size={18} color={palette.jauneAmbre} />
          <Text style={styles.infoText}>
            Coordonnées :{' '}
            {photo.latitude != null && photo.longitude != null
              ? `${photo.latitude.toFixed(5)}, ${photo.longitude.toFixed(5)}`
              : 'indisponibles'}
          </Text>
        </View>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.sectionTitle}>Modifier</Text>

        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Titre"
          placeholderTextColor={palette.texteDoux}
          maxLength={80}
        />

        <TextInput
          style={[styles.input, styles.textarea]}
          value={note}
          onChangeText={setNote}
          placeholder="Note"
          placeholderTextColor={palette.texteDoux}
          multiline
          maxLength={300}
        />
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.buttonText}>Enregistrer les modifications</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.buttonText}>Supprimer la photo</Text>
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
  pageTitleWhite: {
    fontSize: 26,
    fontWeight: '800',
    color: palette.blanc,
    marginBottom: 8,
  },
  pageSubtitleWhite: {
    fontSize: 14,
    lineHeight: 21,
    color: 'rgba(255,255,255,0.82)',
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: palette.bleuProfond,
  },
  image: {
    width: '100%',
    height: 320,
    borderRadius: 24,
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: palette.blanc,
    borderWidth: 1,
    borderColor: palette.bordure,
    borderRadius: 22,
    padding: 16,
    marginBottom: 16,
  },
  formCard: {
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
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  infoText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: palette.texte,
    lineHeight: 20,
  },
  input: {
    backgroundColor: palette.blanc,
    borderWidth: 1,
    borderColor: palette.bordure,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 12,
    color: palette.texte,
    fontSize: 15,
  },
  textarea: {
    height: 110,
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: palette.vertSauge,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  deleteButton: {
    backgroundColor: palette.orangeCoquelicot,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: palette.blanc,
    fontWeight: '800',
    fontSize: 15,
  },
});