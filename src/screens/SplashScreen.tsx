import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { supabase } from '../services/supabase';

type Props = NativeStackScreenProps<any, 'Splash'>;

export function SplashScreen({ navigation }: Props) {
  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    const { data: { session } } = await supabase.auth.getSession();

    if (session) {
      navigation.replace('Home');
    } else {
      navigation.replace('Auth');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MENTIS</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2B2B2B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Poppins_800ExtraBold',
    fontSize: 40,
    color: '#FFFFFF',
    letterSpacing: 2,
  },
});
