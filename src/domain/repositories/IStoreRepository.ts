import {Store} from '../entities/Store';

export interface IStoreRepository {
  getStores(latitude: number, longitude: number): Promise<Store[]>;
}