import axios from 'axios';
import {Store} from '../../domain/entities/Store';
import {IStoreRepository} from '../../domain/repositories/IStoreRepository';

const BASE_URL = 'http://10.0.2.2:5050';

interface ApiResponse {
  stores: Store[];
}


export class StoreRepository implements IStoreRepository {
  async getStores(latitude: number, longitude: number): Promise<Store[]> {
    const response = await axios.get<ApiResponse>(`${BASE_URL}/api/stores`, {
      params: {latitude, longitude},
    });
    return response.data.stores;
  }
}