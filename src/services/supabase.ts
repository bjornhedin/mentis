import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://jpfjngocqdzersivodrv.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpwZmpuZ29jcWR6ZXJzaXZvZHJ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAwMjI4NDYsImV4cCI6MjA4NTU5ODg0Nn0.A5glnH95GG1t47_k5WXmIq5VNzXnSyaBQv7gSFDMH-8';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
