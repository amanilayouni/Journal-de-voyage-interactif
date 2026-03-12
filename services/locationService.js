import * as Location from 'expo-location';

export const getCurrentLocationWithAddress = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync();

  if (status !== 'granted') {
    throw new Error('Permission de localisation refusée.');
  }

  const position = await Location.getCurrentPositionAsync({});
  const { latitude, longitude } = position.coords;

  let address = '';

  try {
    const places = await Location.reverseGeocodeAsync({
      latitude,
      longitude,
    });

    if (places?.length) {
      const place = places[0];
      address = [place.city, place.region, place.country]
        .filter(Boolean)
        .join(', ');
    }
  } catch (error) {
    address = '';
  }

  return { latitude, longitude, address };
};

export const getCurrentCoords = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync();

  if (status !== 'granted') {
    throw new Error('Permission de localisation refusée.');
  }

  const position = await Location.getCurrentPositionAsync({});
  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  };
};