import React, { useCallback, useState } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import colors from '../themes/colors';
import PetCard from '../components/PetCard';
import { Pet } from '../types';
import useCartStore from '../store/cartStore';
import Toast from '../components/Toast';

const MOCK_PETS: Pet[] = [
  {
    id: '1',
    name: 'Max',
    breed: 'Golden Retriever',
    age: '2',
    price: '450',
    image: 'https://images.dog.ceo/breeds/retriever-golden/n0209601_3020.jpg',
  },
  {
    id: '2',
    name: 'Bella',
    breed: 'Bulldog',
    age: '3',
    price: '350',
    image: 'https://images.dog.ceo/breeds/bulldog-french/n02108915_618.jpg',
  },
  {
    id: '3',
    name: 'Charlie',
    breed: 'Poodle',
    age: '1',
    price: '500',
    image: 'https://images.dog.ceo/breeds/poodle-standard/n02113799_2280.jpg',
  },
  {
    id: '4',
    name: 'Luna',
    breed: 'Husky',
    age: '2',
    price: '600',
    image: 'https://images.dog.ceo/breeds/husky/n02110185_10047.jpg',
  },
];

const PetListScreen = () => {
  const addToCart = useCartStore(s => s.addToCart);
  const [toast, setToast] = useState({ visible: false, message: '' });

  const handleAddToCart = useCallback(
    (pet: Pet) => {
      addToCart(pet);
      setToast({ visible: true, message: `${pet.name} added to cart!` });
      setTimeout(() => {
        setToast(prev => ({ ...prev, visible: false }));
      }, 3000);
    },
    [addToCart],
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={MOCK_PETS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <PetCard pet={item} onAddToCart={handleAddToCart} />
        )}
        contentContainerStyle={styles.list}
        ListHeaderComponent={<Text style={styles.heading}>Available Pets</Text>}
      />
      <Toast message={toast.message} type="success" visible={toast.visible} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    paddingVertical: 12,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.black,
    marginHorizontal: 16,
    marginVertical: 8,
  },
});

export default PetListScreen;
