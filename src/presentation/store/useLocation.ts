import {useState, useEffect} from 'react';
import {PermissionsAndroid, Platform} from 'react-native';
import Geolocation from '@react-native-community/geolocation';

interface Location {
  latitude: number;
  longitude: number;
  city?: string;
}

const useLocation = () => {
  const [location, setLocation] = useState<Location | null>(null);
  const [locationReady, setLocationReady] = useState(false);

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
        position => {
          const {latitude, longitude} = position.coords;
          setLocation({latitude, longitude});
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
