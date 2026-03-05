import React, { memo, useState } from 'react';
import { View, Text, Image, StyleSheet, Platform } from 'react-native';
import { Pet } from '../types';
import Button from './Button';
import colors from '../themes/colors';

type Props = {
  pet: Pet;
  onAddToCart: (pet: Pet) => void;
};

const PetCard = ({ pet, onAddToCart }: Props) => {
  const [imgError, setImgError] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <Image
          source={
            imgError
              ? { uri: 'https://placedog.net/200/200' }
              : { uri: pet.image }
          }
          style={styles.image}
          onError={() => setImgError(true)}
          resizeMode="cover"
        />
        <View style={styles.priceContainer}>
          <Text style={styles.priceText}>${pet.price}</Text>
        </View>
      </View>
      <View style={styles.infoContainer}>
        <View>
          <Text style={styles.name} numberOfLines={1}>
            {pet.name}
          </Text>
          <Text style={styles.breed} numberOfLines={1}>
            {pet.breed}
          </Text>
          <View style={styles.ageBadge}>
            <Text style={styles.ageText}>{pet.age} years old</Text>
          </View>
        </View>

        <View style={styles.actionRow}>
          <Button
            label="Add to Cart"
            onPress={() => onAddToCart(pet)}
            style={styles.cartBtn}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    marginHorizontal: 16,
    marginVertical: 10,
    flexDirection: 'row',
    padding: 10,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
      },
      android: {
        elevation: 5,
      },
    }),
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  imageWrapper: {
    position: 'relative',
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 16,
    backgroundColor: colors.lightGray,
  },
  priceContainer: {
    position: 'absolute',
    top: -5,
    left: -5,
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  priceText: {
    color: colors.white,
    fontWeight: '800',
    fontSize: 12,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.black,
    marginBottom: 4,
  },
  breed: {
    fontSize: 14,
    color: colors.gray,
    fontWeight: '500',
    marginBottom: 6,
  },
  ageBadge: {
    backgroundColor: 'rgba(255, 107, 53, 0.1)', // Subtle primary color background
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  ageText: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  cartBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    height: 38,
    borderRadius: 12,
    minWidth: 110,
  },
});

export default memo(PetCard);
