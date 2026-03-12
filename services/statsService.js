import { formatDayKey } from '../utils/formatters';

export const computeStats = (photos) => {
  if (!photos.length) {
    return {
      totalPhotos: 0,
      uniquePlaces: 0,
      mostActiveDay: 'Aucun',
      latestPhotoDate: 'Aucune',
    };
  }

  const uniquePlaces = new Set(
    photos.map((photo) => {
      if (photo.address) return photo.address;
      if (photo.latitude != null && photo.longitude != null) {
        return `${photo.latitude.toFixed(2)}-${photo.longitude.toFixed(2)}`;
      }
      return 'unknown';
    })
  ).size;

  const counterByDay = {};

  photos.forEach((photo) => {
    const day = formatDayKey(photo.takenAt);
    counterByDay[day] = (counterByDay[day] || 0) + 1;
  });

  const mostActiveDay =
    Object.entries(counterByDay).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Aucun';

  const latestPhotoDate = photos
    .slice()
    .sort((a, b) => new Date(b.takenAt) - new Date(a.takenAt))[0]?.takenAt;

  return {
    totalPhotos: photos.length,
    uniquePlaces,
    mostActiveDay,
    latestPhotoDate,
  };
};