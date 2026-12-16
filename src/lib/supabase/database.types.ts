export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      category_rules: {
        Row: {
          account: string
          created_at: string
          id: string
          source_category: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          account: string
          created_at?: string
          id?: string
          source_category: string
          user_id?: string | null
        }
        Update: {
          account?: string
          created_at?: string
          id?: string
          source_category?: string
          user_id?: string | null
        }
        Relationships: []
      }
      expenses: {
        Row: {
          amount_jpy: number
          category: string | null
          confidence: Json | null
          created_at: string
          date: string
          description: string
          id: string
          invoice_number: string | null
          source: string
          source_category: string | null
          status: string
          tax_rate: number | null
          upload_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_jpy: number
          category?: string | null
          confidence?: Json | null
          created_at?: string
          date: string
          description?: string
          id?: string
          invoice_number?: string | null
          source: string
          source_category?: string | null
          status?: string
          tax_rate?: number | null
          upload_id?: string | null
          user_id?: string
        }
        Update: {
          amount_jpy?: number
          category?: string | null
          confidence?: Json | null
          created_at?: string
          date?: string
          description?: string
          id?: string
          invoice_number?: string | null
          source?: string
          source_category?: string | null
          status?: string
          tax_rate?: number | null
          upload_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_upload_id_user_id_fkey"
            columns: ["upload_id", "user_id"]
            isOneToOne: false
            referencedRelation: "uploads"
            referencedColumns: ["id", "user_id"]
          },
        ]
      }
      uploads: {
        Row: {
          created_at: string
          file_hash: string
          file_name: string
          id: string
          kind: string
          record_count: number
          status: string
          storage_path: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_hash: string
          file_name: string
          id?: string
          kind: string
          record_count?: number
          status?: string
          storage_path: string
          user_id?: string
        }
        Update: {
          created_at?: string
          file_hash?: string
          file_name?: string
          id?: string
          kind?: string
          record_count?: number
          status?: string
          storage_path?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_category_breakdown: {
        Args: { p_from: string; p_to: string }
        Returns: {
          category: string
          expense_count: number
          total_jpy: number
        }[]
      }
      get_monthly_totals: {
        Args: { p_month: string }
        Returns: {
          expense_count: number
          month: string
          total_jpy: number
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  TableName extends keyof DefaultSchema["Tables"],
> = DefaultSchema["Tables"][TableName]["Row"]

export type TablesInsert<
  TableName extends keyof DefaultSchema["Tables"],
> = DefaultSchema["Tables"][TableName]["Insert"]

export type TablesUpdate<
  TableName extends keyof DefaultSchema["Tables"],
> = DefaultSchema["Tables"][TableName]["Update"]
