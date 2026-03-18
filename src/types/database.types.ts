/**
 * Supabase Database types — DressRental project
 * Regenerate: Supabase MCP → generate_typescript_types (project_id: axszosvzxxuzciukyigq)
 */
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          last_login: string | null
          role: Database['public']['Enums']['admin_role']
          status: Database['public']['Enums']['admin_status']
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          last_login?: string | null
          role?: Database['public']['Enums']['admin_role']
          status?: Database['public']['Enums']['admin_status']
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          last_login?: string | null
          role?: Database['public']['Enums']['admin_role']
          status?: Database['public']['Enums']['admin_status']
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      inventory_items: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          product_id: string
          size: Database['public']['Enums']['item_size']
          sku: string
          status: Database['public']['Enums']['inventory_status']
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          product_id: string
          size: Database['public']['Enums']['item_size']
          sku: string
          status?: Database['public']['Enums']['inventory_status']
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          product_id?: string
          size?: Database['public']['Enums']['item_size']
          sku?: string
          status?: Database['public']['Enums']['inventory_status']
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'inventory_items_product_id_fkey'
            columns: ['product_id']
            isOneToOne: false
            referencedRelation: 'products'
            referencedColumns: ['id']
          },
        ]
      }
      product_colors: {
        Row: { color_code: string; id: string; product_id: string }
        Insert: { color_code: string; id?: string; product_id: string }
        Update: { color_code?: string; id?: string; product_id?: string }
        Relationships: [
          {
            foreignKeyName: 'product_colors_product_id_fkey'
            columns: ['product_id']
            isOneToOne: false
            referencedRelation: 'products'
            referencedColumns: ['id']
          },
        ]
      }
      product_images: {
        Row: {
          created_at: string
          id: string
          position: number
          product_id: string
          storage_path: string | null
          url: string
        }
        Insert: {
          created_at?: string
          id?: string
          position?: number
          product_id: string
          storage_path?: string | null
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          position?: number
          product_id?: string
          storage_path?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: 'product_images_product_id_fkey'
            columns: ['product_id']
            isOneToOne: false
            referencedRelation: 'products'
            referencedColumns: ['id']
          },
        ]
      }
      product_tags: {
        Row: { id: string; product_id: string; tag: string }
        Insert: { id?: string; product_id: string; tag: string }
        Update: { id?: string; product_id?: string; tag?: string }
        Relationships: [
          {
            foreignKeyName: 'product_tags_product_id_fkey'
            columns: ['product_id']
            isOneToOne: false
            referencedRelation: 'products'
            referencedColumns: ['id']
          },
        ]
      }
      products: {
        Row: {
          base_period_days: number
          category: string | null
          color_key: string | null
          created_at: string
          deposit: number
          description: string | null
          id: string
          name: string
          price_per_period: number
          sku_prefix: string | null
          status: Database['public']['Enums']['product_status']
          updated_at: string
        }
        Insert: {
          base_period_days?: number
          category?: string | null
          color_key?: string | null
          created_at?: string
          deposit?: number
          description?: string | null
          id?: string
          name: string
          price_per_period?: number
          sku_prefix?: string | null
          status?: Database['public']['Enums']['product_status']
          updated_at?: string
        }
        Update: {
          base_period_days?: number
          category?: string | null
          color_key?: string | null
          created_at?: string
          deposit?: number
          description?: string | null
          id?: string
          name?: string
          price_per_period?: number
          sku_prefix?: string | null
          status?: Database['public']['Enums']['product_status']
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: { [_ in never]: never }
    Functions: {
      get_my_admin_role: { Args: Record<PropertyKey, never>; Returns: Database['public']['Enums']['admin_role'] }
      is_admin_owner: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_admin_owner_or_manager: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_any_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      admin_role: 'owner' | 'manager' | 'staff'
      admin_status: 'active' | 'disabled'
      inventory_status: 'available' | 'rented' | 'washing' | 'maintenance' | 'overdue'
      item_size: 'S' | 'M' | 'L' | 'XL' | 'Freesize'
      product_status: 'draft' | 'active' | 'archived'
    }
    CompositeTypes: { [_ in never]: never }
  }
}

type DefaultSchema = Database['public']

export type Tables<T extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])> = (DefaultSchema['Tables'] &
  DefaultSchema['Views'])[T] extends { Row: infer R }
  ? R
  : never

export type TablesInsert<T extends keyof DefaultSchema['Tables']> = DefaultSchema['Tables'][T] extends {
  Insert: infer I
}
  ? I
  : never

export type TablesUpdate<T extends keyof DefaultSchema['Tables']> = DefaultSchema['Tables'][T] extends {
  Update: infer U
}
  ? U
  : never

export type Enums<T extends keyof DefaultSchema['Enums']> = DefaultSchema['Enums'][T]
