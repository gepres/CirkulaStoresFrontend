import axios from 'axios';
import {Store} from '../../domain/entities/Store';
import {IStoreRepository} from '../../domain/repositories/IStoreRepository';
import {ENV} from '../config/env';

interface ApiResponse {
  stores: Store[];
}

export class StoreRepository implements IStoreRepository {
  async getStores(latitude: number, longitude: number): Promise<Store[]> {
    const response = await axios.get<ApiResponse>(
      `${ENV.API_BASE_URL}/api/stores`,
      {params: {latitude, longitude}},
    );
    return response.data.stores;
  }
}
