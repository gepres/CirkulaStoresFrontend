

export interface Store {
  id: number;
  name: string;
  bannerUrl: string | null;
  latitude: number;
  longitude: number;
  openTime: string;
  closeTime: string;
  distanceInKm: number;
  isOpen: boolean;
}