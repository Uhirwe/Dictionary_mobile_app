import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import SearchScreen from '../screens/SearchScreen';
import HistoryScreen from '../screens/HistoryScreen';
import WordDetailsScreen from '../screens/WordDetailsScreen';
import { APP_NAME, COLORS } from '../utils/constants';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

/**
 * Root stack navigator with drawer and word details screens.
 */
const RootNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={DrawerNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="WordDetails"
        component={WordDetailsScreen}
        options={{
          title: 'Word Details',
          headerStyle: { backgroundColor: COLORS.primary },
          headerTintColor: COLORS.surface,
          headerTitleStyle: { fontWeight: '600' },
        }}
      />
    </Stack.Navigator>
  );
};

/**
 * Drawer navigator with Search and History screens.
 */
const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Search"
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary,
        },
        headerTintColor: COLORS.surface,
        headerTitleStyle: {
          fontWeight: '600',
        },
        drawerStyle: {
          backgroundColor: COLORS.drawerBackground,
        },
        drawerActiveTintColor: COLORS.drawerActive,
        drawerInactiveTintColor: COLORS.drawerInactive,
        drawerActiveBackgroundColor: 'rgba(255, 255, 255, 0.15)',
        drawerLabelStyle: {
          fontSize: 16,
          marginLeft: -8,
        },
      }}
    >
      <Drawer.Screen
        name="Search"
        component={SearchScreen}
        options={{
          title: 'Search Dictionary',
          drawerLabel: 'Search Dictionary',
          drawerIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="book-search" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="History"
        component={HistoryScreen}
        options={{
          title: 'Search History',
          drawerLabel: 'Search History',
          drawerIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="history" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
};

export { RootNavigator, DrawerNavigator };
export default RootNavigator;
