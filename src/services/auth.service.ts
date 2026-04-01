import { supabase } from './supabase';

export async function signUp(email: string, password: string, username: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { username } },
  });
  if (error) throw error;

  if (data.user) {
    await supabase.from('users').insert({
      id: data.user.id,
      email,
      username,
    });
  }

  return data;
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function ensureUserProfile(user: { id: string; email?: string; user_metadata?: any }) {
  const { data } = await supabase
    .from('users')
    .select('id')
    .eq('id', user.id)
    .single();

  if (!data) {
    const username = user.user_metadata?.username ?? 'Joueur';
    await supabase.from('users').insert({
      id: user.id,
      email: user.email ?? '',
      username,
    });
  }
}

export async function getUsername(userId: string): Promise<string | null> {
  const { data } = await supabase
    .from('users')
    .select('username')
    .eq('id', userId)
    .single();
  return data?.username ?? null;
}

export function onAuthStateChange(callback: (session: any) => void) {
  return supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
}
