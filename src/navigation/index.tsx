import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import colors from '../themes/colors';
import PetListScreen from '../screens/PetListScreen';
import { Text } from 'react-native';
import CartScreen from '../screens/CartScreen';
import AddPetScreen from '../screens/AddPetScreen';
import useCartStore from '../store/cartStore';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  const cartCount = useCartStore(s => s.items.length);
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.gray,
          headerShown: false,
        }}
      >
        <Tab.Screen
          name="Pets"
          component={PetListScreen}
          options={{
            tabBarLabel: 'Pets',
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>🐾</Text>,
          }}
        />
        <Tab.Screen
          name="Add Pet"
          component={AddPetScreen}
          options={{
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>➕</Text>,
          }}
        />
        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            tabBarBadge: cartCount > 0 ? cartCount : undefined,
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>🛒</Text>,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
