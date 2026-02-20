import {create} from 'zustand';
import {Store} from '../../domain/entities/Store';
import {GetStoresUseCase} from '../../application/usecases/GetStoresUseCase';
import {StoreRepository} from '../../infrastructure/repositories/StoreRepository';

const DEFAULT_LATITUDE = -12.073719;
const DEFAULT_LONGITUDE = -77.052712;


const repository = new StoreRepository();
const getStoresUseCase = new GetStoresUseCase(repository);

// Forma del estado global de tiendas
interface StoreState {
  stores: Store[];
  isLoading: boolean;
  error: string | null;
  fetchStores: (latitude?: number, longitude?: number) => Promise<void>;
  clearError: () => void;
}

export const useStoreStore = create<StoreState>(set => ({
  stores: [],
  isLoading: false,
  error: null,

  // Llama al caso de uso y actualiza el estado global
  fetchStores: async (
    latitude = DEFAULT_LATITUDE,
    longitude = DEFAULT_LONGITUDE,
  ) => {
    set({isLoading: true, error: null});
    try {
      const stores = await getStoresUseCase.execute(latitude, longitude);
      set({stores, isLoading: false});
    } catch (err: unknown) {
      // Manejo de errores tipado: distingue error de red vs error inesperado
      const message =
        err instanceof Error
          ? err.message
          : 'Ocurrió un error al cargar las tiendas';
      set({error: message, isLoading: false});
    }
  },

  clearError: () => set({error: null}),
}));
