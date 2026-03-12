import AsyncStorage from '@react-native-async-storage/async-storage';

const PHOTOS_KEY = '@travel_journal_photos';

const readPhotos = async () => {
  const raw = await AsyncStorage.getItem(PHOTOS_KEY);
  return raw ? JSON.parse(raw) : [];
};

const writePhotos = async (photos) => {
  await AsyncStorage.setItem(PHOTOS_KEY, JSON.stringify(photos));
};

export const getPhotos = async () => {
  return await readPhotos();
};

export const createPhoto = async (photo) => {
  const current = await readPhotos();
  const next = [photo, ...current];
  await writePhotos(next);
  return photo;
};

export const updatePhotoById = async (id, updates) => {
  const current = await readPhotos();
  let updatedPhoto = null;

  const next = current.map((photo) => {
    if (photo.id !== id) return photo;
    updatedPhoto = { ...photo, ...updates };
    return updatedPhoto;
  });

  await writePhotos(next);
  return updatedPhoto;
};

export const deletePhotoById = async (id) => {
  const current = await readPhotos();
  const next = current.filter((photo) => photo.id !== id);
  await writePhotos(next);
};

export const clearAllPhotos = async () => {
  await AsyncStorage.removeItem(PHOTOS_KEY);
};