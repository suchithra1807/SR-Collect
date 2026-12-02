import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import type { CollectionKey, Product } from '@/lib/types';

/** The storefront only displays products actually published in Supabase. */
export async function fetchProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as unknown as Product[];
}

export async function fetchProduct(id: string): Promise<Product | null> {
  if (!isSupabaseConfigured) return null;
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .eq('is_active', true)
    .maybeSingle();
  if (error) throw error;
  return (data as unknown as Product) ?? null;
}

export async function fetchCustomizableProducts(collection: CollectionKey): Promise<Product[]> {
  const all = await fetchProducts();
  return all.filter((product) => product.collection === collection && product.is_customizable);
}
