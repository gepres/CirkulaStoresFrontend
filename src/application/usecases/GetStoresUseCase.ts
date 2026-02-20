import {Store} from '../../domain/entities/Store';
import {IStoreRepository} from '../../domain/repositories/IStoreRepository';


export class GetStoresUseCase {
  constructor(private readonly repository: IStoreRepository) {}

  async execute(latitude: number, longitude: number): Promise<Store[]> {
    return this.repository.getStores(latitude, longitude);
  }
}
