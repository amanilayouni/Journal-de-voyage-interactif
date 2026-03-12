import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  StyleSheet,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system/legacy';
import { usePhotos } from '../state/PhotoContext';
import { getCurrentLocationWithAddress } from '../services/locationService';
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

export default function CameraScreen({ navigation }) {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const { addPhoto } = usePhotos();

  const handleTakePhoto = async () => {
    if (!cameraRef.current) return;

    try {
      setBusy(true);

      const shot = await cameraRef.current.takePictureAsync({
        quality: 0.7,
        skipProcessing: true,
      });

      const fileName = `photo_${Date.now()}.jpg`;
      const permanentUri = FileSystem.documentDirectory + fileName;

      await FileSystem.copyAsync({
        from: shot.uri,
        to: permanentUri,
      });

      const takenAt = new Date().toISOString();

      let locationData = {
        latitude: null,
        longitude: null,
        address: '',
      };

      try {
        locationData = await getCurrentLocationWithAddress();
      } catch (error) {
        locationData = {
          latitude: null,
          longitude: null,
          address: 'Localisation indisponible',
        };
      }

      setPreview({
        uri: permanentUri,
        takenAt,
        ...locationData,
      });
    } catch (error) {
      Alert.alert('Erreur', "Impossible de prendre la photo.");
    } finally {
      setBusy(false);
    }
  };

  const handleSave = async () => {
    if (!preview) return;

    const validation = validatePhotoInput({ title, note });

    if (!validation.isValid) {
      Alert.alert('Validation', validation.errors.join('\n'));
      return;
    }

    try {
      setBusy(true);

      const photo = {
        id: Date.now().toString(),
        uri: preview.uri,
        title: title.trim(),
        note: note.trim(),
        takenAt: preview.takenAt,
        latitude: preview.latitude,
        longitude: preview.longitude,
        address: preview.address,
      };

      await addPhoto(photo);

      setPreview(null);
      setTitle('');
      setNote('');

      Alert.alert(
        'Succès',
        'Photo enregistrée.'
      );
      navigation.navigate('PhotosTab');
    } catch (error) {
      Alert.alert('Erreur', "Impossible d'enregistrer la photo.");
    } finally {
      setBusy(false);
    }
  };

  if (!permission) {
    return (
      <View style={[styles.centered, { backgroundColor: palette.fond }]}>
        <Text style={[styles.pageTitle, { color: palette.bleuProfond }]}>
          Chargement des permissions caméra...
        </Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={[styles.centered, { backgroundColor: palette.fond }]}>
        <View style={styles.permissionCard}>
          <Ionicons name="camera-outline" size={36} color={palette.bleuProfond} />
          <Text style={styles.permissionTitle}>Permission caméra requise</Text>
          <Text style={styles.permissionText}>
            Autorise la caméra pour capturer tes souvenirs de voyage.
          </Text>

          <TouchableOpacity style={styles.primaryButton} onPress={requestPermission}>
            <Text style={styles.primaryButtonText}>Autoriser la caméra</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (preview) {
    return (
      <ScrollView
        style={[styles.screen, { backgroundColor: palette.fond }]}
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageTitle}>Prévisualisation</Text>
        <Text style={styles.pageSubtitle}>
          Vérifie les informations de la photo avant de l’enregistrer.
        </Text>

        <Image source={{ uri: preview.uri }} style={styles.previewImage} />

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={18} color={palette.orangeCoquelicot} />
            <Text style={styles.infoText}>
              Date : {formatDateTime(preview.takenAt)}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="navigate-outline" size={18} color={palette.vertSauge} />
            <Text style={styles.infoText}>
              Coordonnées :{' '}
              {preview.latitude != null && preview.longitude != null
                ? `${preview.latitude.toFixed(5)}, ${preview.longitude.toFixed(5)}`
                : 'indisponibles'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={18} color={palette.jauneAmbre} />
            <Text style={styles.infoText}>
              Lieu : {preview.address || 'Non trouvé'}
            </Text>
          </View>
        </View>

        <TextInput
          placeholder="Titre"
          placeholderTextColor={palette.texteDoux}
          value={title}
          onChangeText={setTitle}
          style={styles.input}
          maxLength={80}
        />

        <TextInput
          placeholder="Note / souvenir"
          placeholderTextColor={palette.texteDoux}
          value={note}
          onChangeText={setNote}
          style={[styles.input, styles.textarea]}
          multiline
          maxLength={300}
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          disabled={busy}
        >
          <Text style={styles.buttonText}>
            {busy ? 'Enregistrement...' : 'Enregistrer'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setPreview(null)}
        >
          <Text style={styles.buttonText}>Reprendre une photo</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: palette.fond }]}>
      <Text style={styles.pageTitle}>Journal de voyage</Text>
      <Text style={styles.pageSubtitle}>
        Capture une photo, ajoute un titre, récupère la position GPS.
      </Text>

      <View style={styles.cameraWrapper}>
        <CameraView ref={cameraRef} style={styles.camera} facing={facing} />
      </View>

      <TouchableOpacity style={styles.captureButton} onPress={handleTakePhoto}>
        <Text style={styles.buttonText}>
          {busy ? 'Capture...' : 'Prendre une photo'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.switchButton}
        onPress={() => setFacing((prev) => (prev === 'back' ? 'front' : 'back'))}
      >
        <Text style={styles.buttonText}>Changer de caméra</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  scrollContainer: {
    paddingBottom: 28,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 6,
  },
  pageSubtitle: {
    fontSize: 14,
    color: palette.texteDoux,
    lineHeight: 20,
    marginBottom: 16,
  },
  permissionCard: {
    width: '100%',
    backgroundColor: palette.blanc,
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: palette.bordure,
    alignItems: 'center',
  },
  permissionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: palette.bleuProfond,
    marginTop: 14,
    marginBottom: 8,
    textAlign: 'center',
  },
  permissionText: {
    fontSize: 14,
    color: palette.texteDoux,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  cameraWrapper: {
    flex: 1,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: palette.bordure,
    backgroundColor: '#000',
    minHeight: 380,
  },
  camera: {
    flex: 1,
  },
  previewImage: {
    width: '100%',
    height: 320,
    borderRadius: 22,
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: palette.blanc,
    borderWidth: 1,
    borderColor: palette.bordure,
    borderRadius: 20,
    padding: 16,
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
    height: 100,
    textAlignVertical: 'top',
  },
  primaryButton: {
    backgroundColor: palette.bleuProfond,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    width: '100%',
  },
  captureButton: {
    backgroundColor: palette.orangeCoquelicot,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  switchButton: {
    backgroundColor: palette.vertSauge,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: palette.orangeCoquelicot,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: palette.vertSauge,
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