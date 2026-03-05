import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import colors from '../themes/colors';
import useCartStore from '../store/cartStore';

const CartScreen = () => {
  const { items, removeFromCart, getTotal } = useCartStore();
  const [imgError, setImgError] = useState(false);

  const handleRemove = (id: string) => {
    removeFromCart(id);
  };

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>🛒 Your cart is empty</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image
              source={
                imgError
                  ? { uri: 'https://placedog.net/110/110' }
                  : { uri: item.image }
              }
              style={styles.image}
              onError={() => setImgError(true)}
            />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.breed}>{item.breed}</Text>
              <Text style={styles.qty}>Qty: {item.quantity}</Text>
              <Text style={styles.price}>
                ${(parseFloat(item.price) * item.quantity).toFixed(2)}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.removeBtn}
              onPress={() => handleRemove(item.id)}
            >
              <Text style={styles.removeText}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
        ListHeaderComponent={<Text style={styles.heading}>Cart</Text>}
      />
      <View style={styles.footer}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalAmount}>${getTotal().toFixed(2)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: 16,
    paddingBottom: 100,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: colors.gray,
  },
  item: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
  image: {
    width: 90,
    height: 90,
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-around',
  },
  name: {
    fontWeight: '700',
    fontSize: 15,
    color: colors.black,
  },
  breed: {
    fontSize: 12,
    color: colors.gray,
  },
  qty: {
    fontSize: 12,
    color: colors.gray,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  removeBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  removeText: { fontSize: 16, color: colors.error, fontWeight: '700' },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: colors.border,
    elevation: 8,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.black,
    marginHorizontal: 16,
    marginVertical: 8,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.black,
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
});

export default CartScreen;
