import React, { memo, useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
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
      <Image
        source={
          imgError
            ? { uri: 'https://placedog.net/110/110' }
            : { uri: pet.image }
        }
        style={styles.image}
        onError={() => setImgError(true)}
      />
      <View style={styles.info}>
        <Text style={styles.name}>{pet.name}</Text>
        <Text style={styles.breed}>{pet.breed}</Text>
        <Text style={styles.age}>Age: {pet.age} yrs</Text>
        <View style={styles.row}>
          <Text style={styles.price}>${pet.price}</Text>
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
    backgroundColor: colors.cardBg,
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
  image: {
    width: 110,
    height: 110,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.black,
  },
  breed: {
    fontSize: 13,
    color: colors.gray,
  },
  age: {
    fontSize: 12,
    color: colors.gray,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  cartBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
});

export default memo(PetCard);
