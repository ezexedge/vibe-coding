import { supabase } from '@/lib/supabaseClient';
import { Property } from '@/types/property';

/**
 * PropertyService centralizes all data access for the `properties` table.
 * All methods are static so the class is not used as a singleton.
 */
export class PropertyService {
  /** Fetch all properties */
  static async getAll(): Promise<Property[]> {
    const { data, error } = await supabase.from<Property>('properties').select('*');
    console.log('Supabase getAll response:', { data, error });
    if (error) throw error;
    return data ?? [];
  }

  /** Fetch only featured properties (assumes a boolean column `featured`) */
  static async getFeatured(): Promise<Property[]> {
    const { data, error } = await supabase
      .from<Property>('properties')
      .select('*')
      .eq('featured', true);
    if (error) throw error;
    return data ?? [];
  }

  /** Fetch properties by a custom section identifier.
   *  The table should contain a `section` column (e.g., 'feature-collection').
   */
  static async getBySection(section: string): Promise<Property[]> {
    const { data, error } = await supabase
      .from<Property>('properties')
      .select('*')
      .eq('section', section);
    if (error) throw error;
    return data ?? [];
  }

  /** Fetch properties filtered by property type (House, Apartment, etc.) */
  static async getByType(type: string): Promise<Property[]> {
    const { data, error } = await supabase
      .from<Property>('properties')
      .select('*')
      .eq('property_type', type);
    if (error) throw error;
    return data ?? [];
  }
}
