import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#1df26d', // Verde neon do seu design
        tabBarInactiveTintColor: '#666',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#022c14', // Fundo escuro igual ao seu corpo do app
          borderTopWidth: 0,
          height: Platform.OS === 'ios' ? 85 : 65,
          paddingBottom: Platform.OS === 'ios' ? 30 : 10,
        },
      }}>
      
      {/* TELA DE LOGIN (Escondida da barra de baixo) */}
      <Tabs.Screen
        name="index"
        options={{
          href: null, // href: null esconde o ícone da barra de baixo!
        }}
      />

      {/* TELA DE REGISTRO (Escondida da barra de baixo) */}
      <Tabs.Screen
        name="registro"
        options={{
          href: null,
        }}
      />

      {/* TELA DE OBJETIVO (Escondida da barra de baixo) */}
      <Tabs.Screen
        name="objetivo"
        options={{
          href: null,
        }}
      />

      {/* TELA HOME (Esta sim aparece!) */}
      <Tabs.Screen
        name="home"
        options={{
          title: 'Início',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />

      {/* TELA EXPLORE (Esta também aparece) */}
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explorar',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}