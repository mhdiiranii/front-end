/**
 * Database types for the Roam Iran Supabase project (`public` schema).
 *
 * The shape matches the output of `supabase gen types typescript` so it can be
 * replaced by the generated file later without touching application code:
 *
 *   npx supabase gen types typescript --project-id <project-ref> --schema public > app/data/database.types.ts
 *
 * NOTE: Table columns, types and foreign keys were verified against the live
 * PostgREST schema using the publishable key. Exact nullability, defaults and
 * check constraints could not be read without secret credentials, so those are
 * inferred. Replace this file with the CLI output above when available; the
 * shape is compatible and application code will not need to change.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14";
  };
  public: {
    Tables: {
      article_media: {
        Row: {
          article_id: string;
          media_id: string;
          position: number;
        };
        Insert: {
          article_id: string;
          media_id: string;
          position: number;
        };
        Update: {
          article_id?: string;
          media_id?: string;
          position?: number;
        };
        Relationships: [
          {
            foreignKeyName: "article_media_article_id_fkey";
            columns: ["article_id"];
            isOneToOne: false;
            referencedRelation: "articles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "article_media_media_id_fkey";
            columns: ["media_id"];
            isOneToOne: false;
            referencedRelation: "media";
            referencedColumns: ["id"];
          },
        ];
      };
      article_places: {
        Row: {
          article_id: string;
          is_primary: boolean;
          place_id: string;
        };
        Insert: {
          article_id: string;
          is_primary?: boolean;
          place_id: string;
        };
        Update: {
          article_id?: string;
          is_primary?: boolean;
          place_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "article_places_article_id_fkey";
            columns: ["article_id"];
            isOneToOne: false;
            referencedRelation: "articles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "article_places_place_id_fkey";
            columns: ["place_id"];
            isOneToOne: false;
            referencedRelation: "places";
            referencedColumns: ["id"];
          },
        ];
      };
      article_sources: {
        Row: {
          accessed_at: string | null;
          article_id: string;
          id: string;
          position: number;
          publisher: string | null;
          title: string;
          url: string;
        };
        Insert: {
          accessed_at?: string | null;
          article_id: string;
          id?: string;
          position: number;
          publisher?: string | null;
          title: string;
          url: string;
        };
        Update: {
          accessed_at?: string | null;
          article_id?: string;
          id?: string;
          position?: number;
          publisher?: string | null;
          title?: string;
          url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "article_sources_article_id_fkey";
            columns: ["article_id"];
            isOneToOne: false;
            referencedRelation: "articles";
            referencedColumns: ["id"];
          },
        ];
      };
      article_topics: {
        Row: {
          article_id: string;
          topic_id: string;
        };
        Insert: {
          article_id: string;
          topic_id: string;
        };
        Update: {
          article_id?: string;
          topic_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "article_topics_article_id_fkey";
            columns: ["article_id"];
            isOneToOne: false;
            referencedRelation: "articles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "article_topics_topic_id_fkey";
            columns: ["topic_id"];
            isOneToOne: false;
            referencedRelation: "topics";
            referencedColumns: ["id"];
          },
        ];
      };
      articles: {
        Row: {
          author_name: string | null;
          body_markdown: string | null;
          cover_media_id: string | null;
          id: string;
          is_featured: boolean;
          published_at: string | null;
          reading_minutes: number | null;
          slug: string;
          status: string;
          summary: string | null;
          title: string;
        };
        Insert: {
          author_name?: string | null;
          body_markdown?: string | null;
          cover_media_id?: string | null;
          id?: string;
          is_featured?: boolean;
          published_at?: string | null;
          reading_minutes?: number | null;
          slug: string;
          status?: string;
          summary?: string | null;
          title: string;
        };
        Update: {
          author_name?: string | null;
          body_markdown?: string | null;
          cover_media_id?: string | null;
          id?: string;
          is_featured?: boolean;
          published_at?: string | null;
          reading_minutes?: number | null;
          slug?: string;
          status?: string;
          summary?: string | null;
          title?: string;
        };
        Relationships: [
          {
            foreignKeyName: "articles_cover_media_fk";
            columns: ["cover_media_id"];
            isOneToOne: false;
            referencedRelation: "media";
            referencedColumns: ["id"];
          },
        ];
      };
      media: {
        Row: {
          alt_text: string | null;
          caption: string | null;
          credit: string | null;
          id: string;
          storage_path: string;
        };
        Insert: {
          alt_text?: string | null;
          caption?: string | null;
          credit?: string | null;
          id?: string;
          storage_path: string;
        };
        Update: {
          alt_text?: string | null;
          caption?: string | null;
          credit?: string | null;
          id?: string;
          storage_path?: string;
        };
        Relationships: [];
      };
      place_gallery: {
        Row: {
          media_id: string;
          place_id: string;
          position: number;
        };
        Insert: {
          media_id: string;
          place_id: string;
          position: number;
        };
        Update: {
          media_id?: string;
          place_id?: string;
          position?: number;
        };
        Relationships: [
          {
            foreignKeyName: "place_gallery_media_id_fkey";
            columns: ["media_id"];
            isOneToOne: false;
            referencedRelation: "media";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "place_gallery_place_id_fkey";
            columns: ["place_id"];
            isOneToOne: false;
            referencedRelation: "places";
            referencedColumns: ["id"];
          },
        ];
      };
      place_topics: {
        Row: {
          place_id: string;
          topic_id: string;
        };
        Insert: {
          place_id: string;
          topic_id: string;
        };
        Update: {
          place_id?: string;
          topic_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "place_topics_place_id_fkey";
            columns: ["place_id"];
            isOneToOne: false;
            referencedRelation: "places";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "place_topics_topic_id_fkey";
            columns: ["topic_id"];
            isOneToOne: false;
            referencedRelation: "topics";
            referencedColumns: ["id"];
          },
        ];
      };
      places: {
        Row: {
          best_season: string | null;
          cover_media_id: string | null;
          id: string;
          is_featured: boolean;
          location: string | null;
          name: string;
          overview_markdown: string | null;
          place_type: string | null;
          province: string | null;
          province_id: string | null;
          region: string | null;
          slug: string;
          status: string;
          subtitle: string | null;
          summary: string | null;
        };
        Insert: {
          best_season?: string | null;
          cover_media_id?: string | null;
          id?: string;
          is_featured?: boolean;
          location?: string | null;
          name: string;
          overview_markdown?: string | null;
          place_type?: string | null;
          province?: string | null;
          province_id?: string | null;
          region?: string | null;
          slug: string;
          status?: string;
          subtitle?: string | null;
          summary?: string | null;
        };
        Update: {
          best_season?: string | null;
          cover_media_id?: string | null;
          id?: string;
          is_featured?: boolean;
          location?: string | null;
          name?: string;
          overview_markdown?: string | null;
          place_type?: string | null;
          province?: string | null;
          province_id?: string | null;
          region?: string | null;
          slug?: string;
          status?: string;
          subtitle?: string | null;
          summary?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "places_cover_media_fk";
            columns: ["cover_media_id"];
            isOneToOne: false;
            referencedRelation: "media";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "places_province_id_fkey";
            columns: ["province_id"];
            isOneToOne: false;
            referencedRelation: "provinces";
            referencedColumns: ["id"];
          },
        ];
      };
      provinces: {
        Row: {
          capital: string;
          id: string;
          name: string;
          name_fa: string;
          slug: string;
        };
        Insert: {
          capital: string;
          id?: string;
          name: string;
          name_fa: string;
          slug: string;
        };
        Update: {
          capital?: string;
          id?: string;
          name?: string;
          name_fa?: string;
          slug?: string;
        };
        Relationships: [];
      };
      topics: {
        Row: {
          cover_media_id: string | null;
          description: string | null;
          id: string;
          name: string;
          slug: string;
        };
        Insert: {
          cover_media_id?: string | null;
          description?: string | null;
          id?: string;
          name: string;
          slug: string;
        };
        Update: {
          cover_media_id?: string | null;
          description?: string | null;
          id?: string;
          name?: string;
          slug?: string;
        };
        Relationships: [
          {
            foreignKeyName: "topics_cover_media_fk";
            columns: ["cover_media_id"];
            isOneToOne: false;
            referencedRelation: "media";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;
