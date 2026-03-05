import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Platform,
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
              <Text style={styles.name} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.breed} numberOfLines={1}>
                {item.breed}
              </Text>
              <View style={styles.qtyContainer}>
                <Text style={styles.qty}>Qty: {item.quantity}</Text>
              </View>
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
    paddingBottom: 120,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: colors.gray,
    fontWeight: '500',
    marginTop: 10,
  },
  item: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 18,
    marginBottom: 16,
    padding: 10,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
      },
      android: {
        elevation: 4,
      },
    }),
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  image: {
    width: 85,
    height: 85,
    borderRadius: 14,
    backgroundColor: colors.lightGray,
  },
  info: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  name: {
    fontWeight: '800',
    fontSize: 16,
    color: colors.black,
    marginBottom: 2,
  },
  breed: {
    fontSize: 13,
    color: colors.gray,
    fontWeight: '500',
    marginBottom: 6,
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qty: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '700',
    backgroundColor: 'rgba(255, 107, 53, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
    marginTop: 4,
  },
  removeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(220, 53, 69, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  removeText: {
    fontSize: 14,
    color: colors.error,
    fontWeight: 'bold',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: colors.lightGray,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
      },
      android: {
        elevation: 20,
      },
    }),
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.black,
    marginBottom: 20,
    marginTop: 10,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.black,
  },
});

export default CartScreen;
