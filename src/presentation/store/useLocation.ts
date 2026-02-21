import {useState, useEffect} from 'react';
import {PermissionsAndroid, Platform} from 'react-native';
import Geolocation from '@react-native-community/geolocation';

interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

const useLocation = () => {
  const [location, setLocation] = useState<Location | null>(null);
  const [locationReady, setLocationReady] = useState(false);

  const getAddress = async (latitude: number, longitude: number) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
        {headers: {'Accept-Language': 'es'}},
      );
      const data = await response.json();
      const suburb = data.address?.suburb || data.address?.neighbourhood || '';
      const city = data.address?.city || data.address?.town || data.address?.village || '';
      return suburb && city ? `${suburb}, ${city}` : city || 'Ubicación encontrada';
    } catch {
      return null;
    }
  };

  useEffect(() => {
    const requestLocation = async () => {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          setLocationReady(true);
          return;
        }
      }

      Geolocation.getCurrentPosition(
        async position => {
          const {latitude, longitude} = position.coords;
          const address = await getAddress(latitude, longitude);
          setLocation({latitude, longitude, address: address ?? undefined});
          setLocationReady(true);
        },
        () => {
          setLocationReady(true);
        },
        {enableHighAccuracy: true, timeout: 10000},
      );
    };

    requestLocation();
  }, []);

  return {location, locationReady};
};

export default useLocation;
