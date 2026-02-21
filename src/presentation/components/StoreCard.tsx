import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import {Store} from '../../domain/entities/Store';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface Props {
  store: Store;
}

const StoreCard = ({store}: Props) => {

  console.log(store.bannerUrl);
  
  return (
    <View style={styles.card}>
      {/* Banner */}
       <View style={styles.bannerContainer}>
        {store.bannerUrl ? (
          <Image
            source={{uri: store.bannerUrl}}
            style={styles.banner}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.bannerPlaceholder} />
        )}
        <View style={[styles.badge, store.isOpen ? styles.badgeOpen : styles.badgeClosed]}>
          <Text style={[styles.badgeText, store.isOpen && styles.badgeTextOpen]}>
            {store.isOpen ? 'Abierto' : 'Cerrado'}
          </Text>
        </View>
      </View>

      <View style={styles.info}>
        {/* Nombre */}
        <Text style={styles.name}>{store.name}</Text>

       <View style={styles.row}>
          <Icon name="place" size={14} color="#999999" />
          <Text style={styles.distance}>{store.distanceInKm} km</Text>
        </View>

        {/* Horario de la tienda */}
        <View style={styles.row}>
          <Icon name="schedule" size={14} color="#999999" />
          <Text style={styles.schedule}>
            {store.openTime} / {store.closeTime}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    overflow: 'hidden',
  },
  banner: {
    width: '100%',
    height: 120,
  },
  bannerPlaceholder: {
    width: '100%',
    height: 120,
    backgroundColor: '#E8E8E8',
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 4,
    gap: 4,
  },
  distance: {
    fontSize: 14,
    color: '#999999',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeOpen: {
    backgroundColor: '#02A9AB',
  },
  badgeClosed: {
    backgroundColor: '#FCE8E6',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  badgeTextOpen: {
    color: '#FFFFFF',
  },
  schedule: {
    fontSize: 12,
    color: '#999999',
    marginTop: 2,
  },
  bannerContainer: {
    position: 'relative',
  },
});

export default StoreCard;
