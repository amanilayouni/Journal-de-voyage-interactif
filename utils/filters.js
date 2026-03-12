import { formatDayKey } from './formatters';

export const haversineDistanceKm = (lat1, lon1, lat2, lon2) => {
  if (
    lat1 == null ||
    lon1 == null ||
    lat2 == null ||
    lon2 == null
  ) {
    return Infinity;
  }

  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.asin(Math.sqrt(a));
};

export const filterPhotos = (photos, filters) => {
  const { selectedDate, keyword, radiusKm, userLocation } = filters;

  let result = [...photos];

  if (selectedDate) {
    result = result.filter(
      (photo) => formatDayKey(photo.takenAt) === selectedDate
    );
  }

  if (keyword?.trim()) {
    const q = keyword.trim().toLowerCase();
    result = result.filter((photo) => {
      const haystack = [
        photo.title,
        photo.note,
        photo.address,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }

  if (radiusKm && Number(radiusKm) > 0 && userLocation) {
    result = result.filter((photo) => {
      const distance = haversineDistanceKm(
        userLocation.latitude,
        userLocation.longitude,
        photo.latitude,
        photo.longitude
      );
      return distance <= Number(radiusKm);
    });
  }

  return result.sort(
    (a, b) => new Date(b.takenAt) - new Date(a.takenAt)
  );
};