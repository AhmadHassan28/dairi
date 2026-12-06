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
      addresses: {
        Row: {
          area: string
          city: Database["public"]["Enums"]["supported_city"]
          created_at: string
          house_number: string
          id: string
          landmark: string | null
          phone: string
          recipient_name: string
          street: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          area: string
          city: Database["public"]["Enums"]["supported_city"]
          created_at?: string
          house_number: string
          id?: string
          landmark?: string | null
          phone: string
          recipient_name: string
          street: string
          updated_at?: string
          user_id: string
        }
        Update: {
          area?: string
          city?: Database["public"]["Enums"]["supported_city"]
          created_at?: string
          house_number?: string
          id?: string
          landmark?: string | null
          phone?: string
          recipient_name?: string
          street?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      batches: {
        Row: {
          batch_code: string
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          production_or_harvest_date: string
          stock_units: number
          storage_note: string
          updated_at: string
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          batch_code: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          production_or_harvest_date: string
          stock_units?: number
          storage_note?: string
          updated_at?: string
          variant_id: string
        }
        Update: {
          batch_code?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          production_or_harvest_date?: string
          stock_units?: number
          storage_note?: string
          updated_at?: string
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "batches_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "batches_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "variant_availability"
            referencedColumns: ["variant_id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          description: string
          id: string
          image_src: string | null
          is_active: boolean
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          image_src?: string | null
          is_active?: boolean
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          image_src?: string | null
          is_active?: boolean
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      delivery_slot_templates: {
        Row: {
          capacity: number
          cutoff_at: string
          ends_at: string
          id: string
          is_active: boolean
          name: string
          starts_at: string
        }
        ComputedFields: never
        Insert: {
          capacity: number
          cutoff_at: string
          ends_at: string
          id?: string
          is_active?: boolean
          name: string
          starts_at: string
        }
        Update: {
          capacity?: number
          cutoff_at?: string
          ends_at?: string
          id?: string
          is_active?: boolean
          name?: string
          starts_at?: string
        }
        Relationships: []
      }
      delivery_slots: {
        Row: {
          booked_count: number
          city: Database["public"]["Enums"]["supported_city"]
          created_at: string
          id: string
          is_active: boolean
          slot_date: string
          template_id: string
        }
        ComputedFields: never
        Insert: {
          booked_count?: number
          city?: Database["public"]["Enums"]["supported_city"]
          created_at?: string
          id?: string
          is_active?: boolean
          slot_date: string
          template_id: string
        }
        Update: {
          booked_count?: number
          city?: Database["public"]["Enums"]["supported_city"]
          created_at?: string
          id?: string
          is_active?: boolean
          slot_date?: string
          template_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_slots_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "delivery_slot_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      email_outbox: {
        Row: {
          attempts: number
          created_at: string
          event_key: string
          event_type: string
          id: string
          last_error: string | null
          payload: NonNullable<Json>
          sent_at: string | null
          status: string
          to_email: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          event_key: string
          event_type: string
          id?: string
          last_error?: string | null
          payload?: NonNullable<Json>
          sent_at?: string | null
          status?: string
          to_email: string
        }
        Update: {
          attempts?: number
          created_at?: string
          event_key?: string
          event_type?: string
          id?: string
          last_error?: string | null
          payload?: NonNullable<Json>
          sent_at?: string | null
          status?: string
          to_email?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          batch_id: string
          created_at: string
          id: string
          line_total_rupees: number
          option_snapshot: string | null
          order_id: string
          product_id: string
          product_name_snapshot: string
          quantity: number
          size_snapshot: string
          unit_price_rupees: number
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          created_at?: string
          id?: string
          line_total_rupees: number
          option_snapshot?: string | null
          order_id: string
          product_id: string
          product_name_snapshot: string
          quantity: number
          size_snapshot: string
          unit_price_rupees: number
          variant_id: string
        }
        Update: {
          batch_id?: string
          created_at?: string
          id?: string
          line_total_rupees?: number
          option_snapshot?: string | null
          order_id?: string
          product_id?: string
          product_name_snapshot?: string
          quantity?: number
          size_snapshot?: string
          unit_price_rupees?: number
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_items_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "catalog_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "variant_availability"
            referencedColumns: ["variant_id"]
          },
        ]
      }
      orders: {
        Row: {
          address_snapshot: NonNullable<Json>
          city: Database["public"]["Enums"]["supported_city"]
          created_at: string
          delivery_fee_rupees: number
          delivery_slot_id: string | null
          id: string
          idempotency_key: string
          order_number: string
          payload_hash: string
          payment_method: Database["public"]["Enums"]["payment_method"]
          phone: string
          recipient_name: string
          status: Database["public"]["Enums"]["order_status"]
          subtotal_rupees: number
          total_rupees: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          address_snapshot: NonNullable<Json>
          city: Database["public"]["Enums"]["supported_city"]
          created_at?: string
          delivery_fee_rupees: number
          delivery_slot_id?: string | null
          id?: string
          idempotency_key: string
          order_number?: string
          payload_hash: string
          payment_method: Database["public"]["Enums"]["payment_method"]
          phone: string
          recipient_name: string
          status?: Database["public"]["Enums"]["order_status"]
          subtotal_rupees: number
          total_rupees: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          address_snapshot?: NonNullable<Json>
          city?: Database["public"]["Enums"]["supported_city"]
          created_at?: string
          delivery_fee_rupees?: number
          delivery_slot_id?: string | null
          id?: string
          idempotency_key?: string
          order_number?: string
          payload_hash?: string
          payment_method?: Database["public"]["Enums"]["payment_method"]
          phone?: string
          recipient_name?: string
          status?: Database["public"]["Enums"]["order_status"]
          subtotal_rupees?: number
          total_rupees?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_delivery_slot_id_fkey"
            columns: ["delivery_slot_id"]
            isOneToOne: false
            referencedRelation: "available_delivery_slots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_delivery_slot_id_fkey"
            columns: ["delivery_slot_id"]
            isOneToOne: false
            referencedRelation: "delivery_slots"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_webhook_events: {
        Row: {
          event_id: string
          payload_hash: string
          processed_at: string
          provider: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          payload_hash: string
          processed_at?: string
          provider: string
        }
        Update: {
          event_id?: string
          payload_hash?: string
          processed_at?: string
          provider?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount_rupees: number
          created_at: string
          id: string
          method: Database["public"]["Enums"]["payment_method"]
          order_id: string
          receipt_path: string | null
          status: Database["public"]["Enums"]["payment_status"]
          updated_at: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          amount_rupees: number
          created_at?: string
          id?: string
          method: Database["public"]["Enums"]["payment_method"]
          order_id: string
          receipt_path?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          amount_rupees?: number
          created_at?: string
          id?: string
          method?: Database["public"]["Enums"]["payment_method"]
          order_id?: string
          receipt_path?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          option_label: string | null
          option_value: string | null
          price_rupees: number
          product_id: string
          size: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          option_label?: string | null
          option_value?: string | null
          price_rupees: number
          product_id: string
          size: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          option_label?: string | null
          option_value?: string | null
          price_rupees?: number
          product_id?: string
          size?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: string
          created_at: string
          description: string
          fulfillment_zone: Database["public"]["Enums"]["fulfillment_zone"]
          id: string
          image_alt: string
          image_src: string | null
          infant_warning: string | null
          ingredients: string
          is_active: boolean
          name: string
          origin_or_process_note: string
          shelf_life: string
          short_tagline: string
          slug: string
          storage_short: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          created_at?: string
          description?: string
          fulfillment_zone: Database["public"]["Enums"]["fulfillment_zone"]
          id?: string
          image_alt?: string
          image_src?: string | null
          infant_warning?: string | null
          ingredients?: string
          is_active?: boolean
          name: string
          origin_or_process_note?: string
          shelf_life?: string
          short_tagline?: string
          slug: string
          storage_short?: string
          updated_at?: string
        }
        Update: {
          category_id?: string
          created_at?: string
          description?: string
          fulfillment_zone?: Database["public"]["Enums"]["fulfillment_zone"]
          id?: string
          image_alt?: string
          image_src?: string | null
          infant_warning?: string | null
          ingredients?: string
          is_active?: boolean
          name?: string
          origin_or_process_note?: string
          shelf_life?: string
          short_tagline?: string
          slug?: string
          storage_short?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      store_settings: {
        Row: {
          integer_value: number | null
          setting_key: string
          text_value: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          integer_value?: number | null
          setting_key: string
          text_value?: string | null
          updated_at?: string
        }
        Update: {
          integer_value?: number | null
          setting_key?: string
          text_value?: string | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      available_delivery_slots: {
        Row: {
          booked_count: number | null
          capacity: number | null
          city: Database["public"]["Enums"]["supported_city"] | null
          cutoff_at: string | null
          ends_at: string | null
          id: string | null
          is_open: boolean | null
          remaining_capacity: number | null
          slot_date: string | null
          starts_at: string | null
          template_name: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      catalog_batches: {
        Row: {
          batch_code: string | null
          expires_at: string | null
          id: string | null
          production_or_harvest_date: string | null
          storage_note: string | null
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          batch_code?: string | null
          expires_at?: string | null
          id?: string | null
          production_or_harvest_date?: string | null
          storage_note?: string | null
          variant_id?: string | null
        }
        Update: {
          batch_code?: string | null
          expires_at?: string | null
          id?: string | null
          production_or_harvest_date?: string | null
          storage_note?: string | null
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "batches_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "batches_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "variant_availability"
            referencedColumns: ["variant_id"]
          },
        ]
      }
      variant_availability: {
        Row: {
          in_stock: boolean | null
          low_stock: boolean | null
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          in_stock?: never
          low_stock?: never
          variant_id?: string | null
        }
        Update: {
          in_stock?: never
          low_stock?: never
          variant_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      cancel_order: { Args: { p_order_id: string }; Returns: undefined }
      create_order: {
        Args: {
          p_address: Json
          p_cart: Json
          p_city: string
          p_delivery_slot_id?: string
          p_idempotency_key: string
          p_payment_method: Database["public"]["Enums"]["payment_method"]
          p_phone: string
          p_recipient_name: string
          p_user_id: string
        }
        Returns: {
          result_delivery_fee_rupees: number
          result_order_id: string
          result_order_number: string
          result_subtotal_rupees: number
          result_total_rupees: number
        }[]
      }
      generate_upcoming_delivery_slots: {
        Args: { p_days?: number }
        Returns: number
      }
      process_payment_webhook: {
        Args: {
          p_amount_rupees: number
          p_event_id: string
          p_order_id: string
          p_order_number: string
          p_payload_hash: string
          p_provider: string
          p_status: Database["public"]["Enums"]["payment_status"]
        }
        Returns: {
          duplicate_event: boolean
          order_id: string
        }[]
      }
    }
    Enums: {
      fulfillment_zone: "lahore_cold_chain" | "nationwide"
      order_status:
        | "pending_confirmation"
        | "pending_payment"
        | "confirmed"
        | "preparing"
        | "out_for_delivery"
        | "delivered"
        | "cancelled"
        | "replacement_requested"
        | "replaced"
      payment_method: "cod" | "bank_transfer_raast"
      payment_status:
        | "pending"
        | "submitted"
        | "verified"
        | "rejected"
        | "refunded"
      supported_city: "Lahore" | "Islamabad" | "Rawalpindi" | "Karachi"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      fulfillment_zone: ["lahore_cold_chain", "nationwide"],
      order_status: [
        "pending_confirmation",
        "pending_payment",
        "confirmed",
        "preparing",
        "out_for_delivery",
        "delivered",
        "cancelled",
        "replacement_requested",
        "replaced",
      ],
      payment_method: ["cod", "bank_transfer_raast"],
      payment_status: [
        "pending",
        "submitted",
        "verified",
        "rejected",
        "refunded",
      ],
      supported_city: ["Lahore", "Islamabad", "Rawalpindi", "Karachi"],
    },
  },
} as const

