import React, {useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
  StatusBar,
} from 'react-native';
import {useStoreStore} from '../store/useStoreStore';
import StoreCard from '../components/StoreCard';
import ErrorView from '../components/ErrorView';
import {Store} from '../../domain/entities/Store';
import useLocation from '../store/useLocation';
import Icon from 'react-native-vector-icons/MaterialIcons';

const StoreListScreen = () => {
  const {stores, isLoading, error, fetchStores, clearError} = useStoreStore();
 const {location, locationReady} = useLocation();

  useEffect(() => {
    if (!locationReady) return;
    if (location) {
      fetchStores(location.latitude, location.longitude);
    } else {
      fetchStores();
    }
  }, [locationReady]);

  // limpia el error y vuelve a llamar a la API
  const handleRetry = () => {
    clearError();
    fetchStores();
  };

  if (error) {
    return <ErrorView message={error} onRetry={handleRetry} />;
  }

  // primera carga (lista vacía + loading)
  if (isLoading && stores.length === 0) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#1A1A1A" />
        <Text style={styles.loadingText}>Buscando tiendas cercanas...</Text>
      </View>
    );
  }

  // carga exitosa
  if (!isLoading && stores.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyIcon}>🏪</Text>
        <Text style={styles.emptyTitle}>Sin tiendas disponibles</Text>
        <Text style={styles.emptySubtitle}>
          No encontramos tiendas cerca de tu ubicación
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

      <FlatList
        data={stores}
        keyExtractor={(item: Store) => item.id.toString()}
        renderItem={({item}) => <StoreCard store={item} />}
        // Pull to refresh: recarga tirando hacia abajo
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={fetchStores}
            tintColor="#02A9AB"
          />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Tiendas cercanas</Text>
            {location && (
              <View style={styles.locationRow}>
                <Icon name="location-on" size={14} color="#02A9AB" />
                <Text style={styles.locationText}>
                  {location.address ?? 'Obteniendo ubicación...'}
                </Text>
              </View>
            )}
            <Text style={styles.headerSubtitle}>
              {stores.length} tienda{stores.length !== 1 ? 's' : ''} encontrada
              {stores.length !== 1 ? 's' : ''}
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: 32,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666666',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
    marginBottom: 4,
  },
  locationText: {
    fontSize: 12,
    color: '#02A9AB',
  },
  listContent: {
    paddingBottom: 24,
  },
});

export default StoreListScreen;
