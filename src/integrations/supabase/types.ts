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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      account_token_redemptions: {
        Row: {
          created_at: string
          expires_at: number
          token_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: number
          token_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: number
          token_id?: string
          user_id?: string
        }
        Relationships: []
      }
      admin_token_grants: {
        Row: {
          acknowledged: boolean
          created_at: string
          duration_hours: number
          expires_at: string
          granted_at: string
          granted_by: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acknowledged?: boolean
          created_at?: string
          duration_hours?: number
          expires_at?: string
          granted_at?: string
          granted_by: string
          id?: string
          user_id: string
        }
        Update: {
          acknowledged?: boolean
          created_at?: string
          duration_hours?: number
          expires_at?: string
          granted_at?: string
          granted_by?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      allowed_short_uploaders: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      allowed_uploaders: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      anime: {
        Row: {
          banner_image: string | null
          content_rating: string | null
          content_revision: number
          cover_image: string | null
          created_at: string
          description: string | null
          genres: string[] | null
          id: string
          is_crunchyroll: boolean
          is_eng_dub: boolean
          is_featured: boolean | null
          is_muse: boolean
          is_sub_only: boolean
          like_count: number | null
          release_year: number | null
          schedule_day: number | null
          source_material: string | null
          status: string | null
          studio: string | null
          title: string
          total_episodes: number | null
          trailer_url: string | null
          type: string | null
          updated_at: string
          uploader_id: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          banner_image?: string | null
          content_rating?: string | null
          content_revision?: number
          cover_image?: string | null
          created_at?: string
          description?: string | null
          genres?: string[] | null
          id?: string
          is_crunchyroll?: boolean
          is_eng_dub?: boolean
          is_featured?: boolean | null
          is_muse?: boolean
          is_sub_only?: boolean
          like_count?: number | null
          release_year?: number | null
          schedule_day?: number | null
          source_material?: string | null
          status?: string | null
          studio?: string | null
          title: string
          total_episodes?: number | null
          trailer_url?: string | null
          type?: string | null
          updated_at?: string
          uploader_id?: string | null
          view_count?: number | null
        }
        Update: {
          banner_image?: string | null
          content_rating?: string | null
          content_revision?: number
          cover_image?: string | null
          created_at?: string
          description?: string | null
          genres?: string[] | null
          id?: string
          is_crunchyroll?: boolean
          is_eng_dub?: boolean
          is_featured?: boolean | null
          is_muse?: boolean
          is_sub_only?: boolean
          like_count?: number | null
          release_year?: number | null
          schedule_day?: number | null
          source_material?: string | null
          status?: string | null
          studio?: string | null
          title?: string
          total_episodes?: number | null
          trailer_url?: string | null
          type?: string | null
          updated_at?: string
          uploader_id?: string | null
          view_count?: number | null
        }
        Relationships: []
      }
      anime_reviews: {
        Row: {
          anime_id: string
          created_at: string
          id: string
          rating: number
          review_text: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anime_id: string
          created_at?: string
          id?: string
          rating: number
          review_text?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          anime_id?: string
          created_at?: string
          id?: string
          rating?: number
          review_text?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "anime_reviews_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "anime_reviews_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "anime_reviews_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "hub_public_anime"
            referencedColumns: ["id"]
          },
        ]
      }
      clone_platforms: {
        Row: {
          category: string
          created_at: string
          id: string
          is_active: boolean
          logo_url: string | null
          name: string
          sandbox_enabled: boolean
          slug: string
          sort_order: number
          target_url: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name: string
          sandbox_enabled?: boolean
          slug: string
          sort_order?: number
          target_url?: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name?: string
          sandbox_enabled?: boolean
          slug?: string
          sort_order?: number
          target_url?: string
          updated_at?: string
        }
        Relationships: []
      }
      comment_likes: {
        Row: {
          comment_id: string
          created_at: string
          id: string
          is_like: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          id?: string
          is_like?: boolean
          user_id: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          id?: string
          is_like?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comment_likes_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
        ]
      }
      comment_notifications: {
        Row: {
          comment_id: string
          created_at: string
          episode_id: string
          id: string
          is_read: boolean
          replier_id: string
          reply_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          episode_id: string
          id?: string
          is_read?: boolean
          replier_id: string
          reply_id: string
          user_id: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          episode_id?: string
          id?: string
          is_read?: boolean
          replier_id?: string
          reply_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comment_notifications_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comment_notifications_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comment_notifications_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "hub_public_episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comment_notifications_reply_id_fkey"
            columns: ["reply_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
        ]
      }
      comment_reports: {
        Row: {
          admin_notes: string | null
          comment_id: string
          created_at: string
          id: string
          reason: string
          reporter_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          comment_id: string
          created_at?: string
          id?: string
          reason: string
          reporter_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          comment_id?: string
          created_at?: string
          id?: string
          reason?: string
          reporter_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "comment_reports_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
        ]
      }
      comments: {
        Row: {
          content: string
          created_at: string
          episode_id: string
          id: string
          parent_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          episode_id: string
          id?: string
          parent_id?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          episode_id?: string
          id?: string
          parent_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comments_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "hub_public_episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
        ]
      }
      episodes: {
        Row: {
          ai_recap: string | null
          ai_recap_generated_at: string | null
          audio_language: string | null
          captions_url: string | null
          content_revision: number
          created_at: string
          description: string | null
          dub_video_url: string | null
          duration: number | null
          episode_number: number
          external_url: string | null
          id: string
          intro_end_time: number | null
          intro_start_time: number | null
          outro_end_time: number | null
          outro_start_time: number | null
          season_id: string
          short_id: string | null
          sub_video_url: string | null
          thumbnail: string | null
          title: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          ai_recap?: string | null
          ai_recap_generated_at?: string | null
          audio_language?: string | null
          captions_url?: string | null
          content_revision?: number
          created_at?: string
          description?: string | null
          dub_video_url?: string | null
          duration?: number | null
          episode_number: number
          external_url?: string | null
          id?: string
          intro_end_time?: number | null
          intro_start_time?: number | null
          outro_end_time?: number | null
          outro_start_time?: number | null
          season_id: string
          short_id?: never
          sub_video_url?: string | null
          thumbnail?: string | null
          title: string
          video_url?: string | null
        }
        Update: {
          ai_recap?: string | null
          ai_recap_generated_at?: string | null
          audio_language?: string | null
          captions_url?: string | null
          content_revision?: number
          created_at?: string
          description?: string | null
          dub_video_url?: string | null
          duration?: number | null
          episode_number?: number
          external_url?: string | null
          id?: string
          intro_end_time?: number | null
          intro_start_time?: number | null
          outro_end_time?: number | null
          outro_start_time?: number | null
          season_id?: string
          short_id?: never
          sub_video_url?: string | null
          thumbnail?: string | null
          title?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "episodes_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "hub_public_seasons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "episodes_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      featured_hero_lineup: {
        Row: {
          anime_id: string
          created_at: string
          custom_banner_url: string | null
          custom_cover_url: string | null
          custom_title: string | null
          id: string
          is_active: boolean
          position: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anime_id: string
          created_at?: string
          custom_banner_url?: string | null
          custom_cover_url?: string | null
          custom_title?: string | null
          id?: string
          is_active?: boolean
          position: number
          updated_at?: string
        }
        Update: {
          anime_id?: string
          created_at?: string
          custom_banner_url?: string | null
          custom_cover_url?: string | null
          custom_title?: string | null
          id?: string
          is_active?: boolean
          position?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "featured_hero_lineup_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: true
            referencedRelation: "anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "featured_hero_lineup_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: true
            referencedRelation: "anime_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "featured_hero_lineup_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: true
            referencedRelation: "hub_public_anime"
            referencedColumns: ["id"]
          },
        ]
      }
      flox_content: {
        Row: {
          anime_plus_source_type: string | null
          anime_plus_source_url: string | null
          banner_url: string | null
          created_at: string
          description: string | null
          episode_number: number | null
          flox_source_url: string | null
          id: string
          is_featured: boolean
          poster_url: string | null
          season_number: number | null
          sort_order: number
          source_type: string
          source_url: string
          title: string
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          anime_plus_source_type?: string | null
          anime_plus_source_url?: string | null
          banner_url?: string | null
          created_at?: string
          description?: string | null
          episode_number?: number | null
          flox_source_url?: string | null
          id?: string
          is_featured?: boolean
          poster_url?: string | null
          season_number?: number | null
          sort_order?: number
          source_type: string
          source_url: string
          title: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          anime_plus_source_type?: string | null
          anime_plus_source_url?: string | null
          banner_url?: string | null
          created_at?: string
          description?: string | null
          episode_number?: number | null
          flox_source_url?: string | null
          id?: string
          is_featured?: boolean
          poster_url?: string | null
          season_number?: number | null
          sort_order?: number
          source_type?: string
          source_url?: string
          title?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      global_chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "global_chat_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      hub_connections: {
        Row: {
          attempt_count: number
          created_at: string
          delivered_seq: number
          delivered_tx: unknown
          delivery_state: string
          disconnected_at: string | null
          events_delivered: number
          id: string
          last_attempt_at: string | null
          last_error: string | null
          last_success_at: string | null
          lease_until: string | null
          next_attempt_at: string
          previous_secret_ciphertext: string | null
          previous_secret_expires_at: string | null
          secret_ciphertext: string | null
          site_name: string
          site_origin: string
          status: string
          updated_at: string
          webhook_url: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          created_at?: string
          delivered_seq?: number
          delivered_tx: unknown
          delivery_state?: string
          disconnected_at?: string | null
          events_delivered?: number
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          last_success_at?: string | null
          lease_until?: string | null
          next_attempt_at?: string
          previous_secret_ciphertext?: string | null
          previous_secret_expires_at?: string | null
          secret_ciphertext?: string | null
          site_name: string
          site_origin: string
          status?: string
          updated_at?: string
          webhook_url: string
        }
        Update: {
          attempt_count?: number
          created_at?: string
          delivered_seq?: number
          delivered_tx?: unknown
          delivery_state?: string
          disconnected_at?: string | null
          events_delivered?: number
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          last_success_at?: string | null
          lease_until?: string | null
          next_attempt_at?: string
          previous_secret_ciphertext?: string | null
          previous_secret_expires_at?: string | null
          secret_ciphertext?: string | null
          site_name?: string
          site_origin?: string
          status?: string
          updated_at?: string
          webhook_url?: string
        }
        Relationships: []
      }
      hub_content_events: {
        Row: {
          action: string
          anime_id: string | null
          created_at: string
          entity_id: string
          entity_type: string
          event_id: string
          revision: number
          season_id: string | null
          seq: number
          tx_id: unknown
        }
        ComputedFields: never
        Insert: {
          action: string
          anime_id?: string | null
          created_at?: string
          entity_id: string
          entity_type: string
          event_id?: string
          revision: number
          season_id?: string | null
          seq?: number
          tx_id?: unknown
        }
        Update: {
          action?: string
          anime_id?: string | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          event_id?: string
          revision?: number
          season_id?: string | null
          seq?: number
          tx_id?: unknown
        }
        Relationships: []
      }
      hub_rate_events: {
        Row: {
          bucket: string
          created_at: string
          id: number
        }
        ComputedFields: never
        Insert: {
          bucket: string
          created_at?: string
          id?: number
        }
        Update: {
          bucket?: string
          created_at?: string
          id?: number
        }
        Relationships: []
      }
      hub_runtime: {
        Row: {
          dispatch_url: string
          id: number
          kick_secret: string
          last_kick_at: string | null
          last_pruned_at: string | null
          pruned_seq: number | null
          pruned_tx: unknown
        }
        ComputedFields: never
        Insert: {
          dispatch_url: string
          id: number
          kick_secret: string
          last_kick_at?: string | null
          last_pruned_at?: string | null
          pruned_seq?: number | null
          pruned_tx?: unknown
        }
        Update: {
          dispatch_url?: string
          id?: number
          kick_secret?: string
          last_kick_at?: string | null
          last_pruned_at?: string | null
          pruned_seq?: number | null
          pruned_tx?: unknown
        }
        Relationships: []
      }
      hub_used_nonces: {
        Row: {
          connection_id: string
          created_at: string
          nonce: string
        }
        ComputedFields: never
        Insert: {
          connection_id: string
          created_at?: string
          nonce: string
        }
        Update: {
          connection_id?: string
          created_at?: string
          nonce?: string
        }
        Relationships: []
      }
      notification_queue: {
        Row: {
          anime_id: string | null
          body: string
          created_at: string
          delivered_via: string
          episode_id: string | null
          id: string
          image_url: string | null
          is_read: boolean
          link: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anime_id?: string | null
          body: string
          created_at?: string
          delivered_via?: string
          episode_id?: string | null
          id?: string
          image_url?: string | null
          is_read?: boolean
          link?: string | null
          title: string
          user_id: string
        }
        Update: {
          anime_id?: string | null
          body?: string
          created_at?: string
          delivered_via?: string
          episode_id?: string | null
          id?: string
          image_url?: string | null
          is_read?: boolean
          link?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      partner_api_keys: {
        Row: {
          allowed_domain: string | null
          created_at: string
          domain: string | null
          id: string
          is_active: boolean
          key_hash: string
          last_used_at: string | null
          name: string
        }
        ComputedFields: never
        Insert: {
          allowed_domain?: string | null
          created_at?: string
          domain?: string | null
          id?: string
          is_active?: boolean
          key_hash: string
          last_used_at?: string | null
          name: string
        }
        Update: {
          allowed_domain?: string | null
          created_at?: string
          domain?: string | null
          id?: string
          is_active?: boolean
          key_hash?: string
          last_used_at?: string | null
          name?: string
        }
        Relationships: []
      }
      partner_fetch_log: {
        Row: {
          anime_id: string
          fetch_count: number
          first_fetched_at: string
          id: string
          last_fetched_at: string
          partner_key_id: string
        }
        ComputedFields: never
        Insert: {
          anime_id: string
          fetch_count?: number
          first_fetched_at?: string
          id?: string
          last_fetched_at?: string
          partner_key_id: string
        }
        Update: {
          anime_id?: string
          fetch_count?: number
          first_fetched_at?: string
          id?: string
          last_fetched_at?: string
          partner_key_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_fetch_log_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_fetch_log_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_fetch_log_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "hub_public_anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_fetch_log_partner_key_id_fkey"
            columns: ["partner_key_id"]
            isOneToOne: false
            referencedRelation: "partner_api_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_resubmissions: {
        Row: {
          anime_id: string
          delivered_at: string | null
          id: string
          partner_key_id: string
          requested_at: string
        }
        ComputedFields: never
        Insert: {
          anime_id: string
          delivered_at?: string | null
          id?: string
          partner_key_id: string
          requested_at?: string
        }
        Update: {
          anime_id?: string
          delivered_at?: string | null
          id?: string
          partner_key_id?: string
          requested_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_resubmissions_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_resubmissions_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_resubmissions_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "hub_public_anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_resubmissions_partner_key_id_fkey"
            columns: ["partner_key_id"]
            isOneToOne: false
            referencedRelation: "partner_api_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      pin_lock_credentials: {
        Row: {
          failed_attempts: number
          iterations: number
          locked_until: string | null
          pin_hash: string
          pin_length: number
          pin_salt: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          failed_attempts?: number
          iterations: number
          locked_until?: string | null
          pin_hash: string
          pin_length: number
          pin_salt: string
          updated_at?: string
          user_id: string
        }
        Update: {
          failed_attempts?: number
          iterations?: number
          locked_until?: string | null
          pin_hash?: string
          pin_length?: number
          pin_salt?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pin_lock_sessions: {
        Row: {
          created_at: string
          expires_at: string
          token_hash: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          token_hash: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          token_hash?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          id: string
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          id: string
          updated_at?: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      push_runtime: {
        Row: {
          id: number
          webhook_secret: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          webhook_secret?: string
        }
        Update: {
          id?: number
          webhook_secret?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          updated_at: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          updated_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      recap_analytics: {
        Row: {
          completed: boolean
          context: string
          created_at: string
          duration_seconds: number
          episode_id: string
          id: string
          opened_at: string
          user_id: string | null
          watch_party_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          context?: string
          created_at?: string
          duration_seconds?: number
          episode_id: string
          id?: string
          opened_at?: string
          user_id?: string | null
          watch_party_id?: string | null
        }
        Update: {
          completed?: boolean
          context?: string
          created_at?: string
          duration_seconds?: number
          episode_id?: string
          id?: string
          opened_at?: string
          user_id?: string | null
          watch_party_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recap_analytics_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recap_analytics_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "hub_public_episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recap_analytics_watch_party_id_fkey"
            columns: ["watch_party_id"]
            isOneToOne: false
            referencedRelation: "watch_parties"
            referencedColumns: ["id"]
          },
        ]
      }
      request_rate_limits: {
        Row: {
          action: string
          expires_at: string
          key_hash: string
          request_count: number
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          action: string
          expires_at: string
          key_hash: string
          request_count?: number
          window_started_at: string
        }
        Update: {
          action?: string
          expires_at?: string
          key_hash?: string
          request_count?: number
          window_started_at?: string
        }
        Relationships: []
      }
      seasons: {
        Row: {
          anime_id: string
          content_revision: number
          created_at: string
          id: string
          is_sub_only: boolean
          is_upcoming: boolean
          release_date: string | null
          season_number: number
          title: string | null
        }
        ComputedFields: never
        Insert: {
          anime_id: string
          content_revision?: number
          created_at?: string
          id?: string
          is_sub_only?: boolean
          is_upcoming?: boolean
          release_date?: string | null
          season_number: number
          title?: string | null
        }
        Update: {
          anime_id?: string
          content_revision?: number
          created_at?: string
          id?: string
          is_sub_only?: boolean
          is_upcoming?: boolean
          release_date?: string | null
          season_number?: number
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "seasons_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seasons_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seasons_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "hub_public_anime"
            referencedColumns: ["id"]
          },
        ]
      }
      sent_push_log: {
        Row: {
          episode_id: string
          id: string
          sent_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          episode_id: string
          id?: string
          sent_at?: string
          user_id: string
        }
        Update: {
          episode_id?: string
          id?: string
          sent_at?: string
          user_id?: string
        }
        Relationships: []
      }
      shadow_flix_content: {
        Row: {
          banner_url: string | null
          created_at: string
          description: string | null
          episode_number: number | null
          genre: string | null
          genres: string[] | null
          id: string
          is_featured: boolean
          season_number: number | null
          sort_order: number
          thumbnail_url: string | null
          title: string
          updated_at: string
          uploaded_by: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          banner_url?: string | null
          created_at?: string
          description?: string | null
          episode_number?: number | null
          genre?: string | null
          genres?: string[] | null
          id?: string
          is_featured?: boolean
          season_number?: number | null
          sort_order?: number
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          uploaded_by: string
          video_url?: string | null
        }
        Update: {
          banner_url?: string | null
          created_at?: string
          description?: string | null
          episode_number?: number | null
          genre?: string | null
          genres?: string[] | null
          id?: string
          is_featured?: boolean
          season_number?: number | null
          sort_order?: number
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          uploaded_by?: string
          video_url?: string | null
        }
        Relationships: []
      }
      shadow_flix_continue_watching: {
        Row: {
          created_at: string
          duration: number
          episode_id: string
          id: string
          position: number
          series_title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration?: number
          episode_id: string
          id?: string
          position?: number
          series_title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          duration?: number
          episode_id?: string
          id?: string
          position?: number
          series_title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      shadow_flix_player_preferences: {
        Row: {
          created_at: string
          id: string
          theme_key: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          theme_key?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          theme_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shadow_flix_player_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      shadow_flix_sessions: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          last_used_at: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          last_used_at?: string
          token_hash: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          last_used_at?: string
          token_hash?: string
        }
        Relationships: []
      }
      shared_collection_likes: {
        Row: {
          collection_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          collection_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          collection_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shared_collection_likes_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "shared_collections"
            referencedColumns: ["id"]
          },
        ]
      }
      shared_collections: {
        Row: {
          anime_ids: string[]
          created_at: string
          description: string | null
          id: string
          likes: number
          share_token: string
          title: string
          updated_at: string
          user_id: string
          views: number
        }
        ComputedFields: never
        Insert: {
          anime_ids?: string[]
          created_at?: string
          description?: string | null
          id?: string
          likes?: number
          share_token?: string
          title: string
          updated_at?: string
          user_id: string
          views?: number
        }
        Update: {
          anime_ids?: string[]
          created_at?: string
          description?: string | null
          id?: string
          likes?: number
          share_token?: string
          title?: string
          updated_at?: string
          user_id?: string
          views?: number
        }
        Relationships: []
      }
      shorts: {
        Row: {
          created_at: string
          description: string | null
          duration: number
          end_time: number
          episode_id: string | null
          id: string
          start_time: number
          tags: string[] | null
          thumbnail: string | null
          title: string
          updated_at: string
          uploader_id: string
          video_url: string
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          duration: number
          end_time?: number
          episode_id?: string | null
          id?: string
          start_time?: number
          tags?: string[] | null
          thumbnail?: string | null
          title: string
          updated_at?: string
          uploader_id: string
          video_url: string
          view_count?: number | null
        }
        Update: {
          created_at?: string
          description?: string | null
          duration?: number
          end_time?: number
          episode_id?: string | null
          id?: string
          start_time?: number
          tags?: string[] | null
          thumbnail?: string | null
          title?: string
          updated_at?: string
          uploader_id?: string
          video_url?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "shorts_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shorts_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "hub_public_episodes"
            referencedColumns: ["id"]
          },
        ]
      }
      shorts_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          short_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          short_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          short_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shorts_comments_short_id_fkey"
            columns: ["short_id"]
            isOneToOne: false
            referencedRelation: "shorts"
            referencedColumns: ["id"]
          },
        ]
      }
      shorts_likes: {
        Row: {
          created_at: string
          id: string
          short_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          short_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          short_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shorts_likes_short_id_fkey"
            columns: ["short_id"]
            isOneToOne: false
            referencedRelation: "shorts"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          created_at: string
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      token_usage: {
        Row: {
          expires_at: number | null
          id: string
          token_id: string
          used_at: string
          user_agent: string | null
          user_id: string | null
          user_ip: string | null
        }
        ComputedFields: never
        Insert: {
          expires_at?: number | null
          id?: string
          token_id: string
          used_at?: string
          user_agent?: string | null
          user_id?: string | null
          user_ip?: string | null
        }
        Update: {
          expires_at?: number | null
          id?: string
          token_id?: string
          used_at?: string
          user_agent?: string | null
          user_id?: string | null
          user_ip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "token_usage_token_id_fkey"
            columns: ["token_id"]
            isOneToOne: false
            referencedRelation: "unlock_tokens"
            referencedColumns: ["id"]
          },
        ]
      }
      top_trending_lineup: {
        Row: {
          anime_id: string
          created_at: string
          custom_banner_url: string | null
          custom_cover_url: string | null
          custom_title: string | null
          id: string
          is_active: boolean
          position: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anime_id: string
          created_at?: string
          custom_banner_url?: string | null
          custom_cover_url?: string | null
          custom_title?: string | null
          id?: string
          is_active?: boolean
          position?: number
          updated_at?: string
        }
        Update: {
          anime_id?: string
          created_at?: string
          custom_banner_url?: string | null
          custom_cover_url?: string | null
          custom_title?: string | null
          id?: string
          is_active?: boolean
          position?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "top_trending_lineup_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: true
            referencedRelation: "anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "top_trending_lineup_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: true
            referencedRelation: "anime_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "top_trending_lineup_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: true
            referencedRelation: "hub_public_anime"
            referencedColumns: ["id"]
          },
        ]
      }
      trending_banner_lineup: {
        Row: {
          anime_id: string
          created_at: string
          custom_banner_url: string | null
          custom_cover_url: string | null
          custom_title: string | null
          id: string
          is_active: boolean
          position: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anime_id: string
          created_at?: string
          custom_banner_url?: string | null
          custom_cover_url?: string | null
          custom_title?: string | null
          id?: string
          is_active?: boolean
          position?: number
          updated_at?: string
        }
        Update: {
          anime_id?: string
          created_at?: string
          custom_banner_url?: string | null
          custom_cover_url?: string | null
          custom_title?: string | null
          id?: string
          is_active?: boolean
          position?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "trending_banner_lineup_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: true
            referencedRelation: "anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trending_banner_lineup_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: true
            referencedRelation: "anime_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trending_banner_lineup_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: true
            referencedRelation: "hub_public_anime"
            referencedColumns: ["id"]
          },
        ]
      }
      unlock_tokens: {
        Row: {
          created_at: string
          created_by: string | null
          duration_hours: number
          id: string
          is_active: boolean
          once_per_account: boolean
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          duration_hours?: number
          id?: string
          is_active?: boolean
          once_per_account?: boolean
          token?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          duration_hours?: number
          id?: string
          is_active?: boolean
          once_per_account?: boolean
          token?: string
        }
        Relationships: []
      }
      upload_codes: {
        Row: {
          code: string
          created_at: string
          id: string
          used_at: string | null
          used_by: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          used_at?: string | null
          used_by?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          used_at?: string | null
          used_by?: string | null
        }
        Relationships: []
      }
      upload_locks: {
        Row: {
          code: string
          created_at: string
          email: string
          unlocked_at: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          email: string
          unlocked_at?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          email?: string
          unlocked_at?: string | null
        }
        Relationships: []
      }
      uploader_applications: {
        Row: {
          admin_notes: string | null
          created_at: string
          id: string
          reason: string
          sample_work: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          id?: string
          reason: string
          sample_work?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          id?: string
          reason?: string
          sample_work?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_bans: {
        Row: {
          banned_at: string
          created_at: string
          expires_at: string
          id: string
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          banned_at?: string
          created_at?: string
          expires_at: string
          id?: string
          reason?: string
          user_id: string
        }
        Update: {
          banned_at?: string
          created_at?: string
          expires_at?: string
          id?: string
          reason?: string
          user_id?: string
        }
        Relationships: []
      }
      user_favorites: {
        Row: {
          anime_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anime_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          anime_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_favorites_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_favorites_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_favorites_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "hub_public_anime"
            referencedColumns: ["id"]
          },
        ]
      }
      user_genre_preferences: {
        Row: {
          genre: string
          id: string
          updated_at: string
          user_id: string
          watch_count: number | null
        }
        ComputedFields: never
        Insert: {
          genre: string
          id?: string
          updated_at?: string
          user_id: string
          watch_count?: number | null
        }
        Update: {
          genre?: string
          id?: string
          updated_at?: string
          user_id?: string
          watch_count?: number | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      video_conversions: {
        Row: {
          audio_channels: number | null
          audio_codec: string | null
          audio_sample_rate: number | null
          compatibility_details: Json | null
          container_format: string | null
          conversion_completed_at: string | null
          conversion_progress: number | null
          conversion_stage: string | null
          conversion_started_at: string | null
          created_at: string
          episode_id: string | null
          error_message: string | null
          estimated_seconds_remaining: number | null
          file_size_bytes: number | null
          hls_path: string | null
          hls_url: string | null
          id: string
          ios_compatible: boolean | null
          ios_file_size_bytes: number | null
          ios_ready_path: string | null
          ios_ready_url: string | null
          is_10bit: boolean | null
          is_hevc: boolean | null
          max_retries: number | null
          needs_conversion: boolean | null
          original_path: string | null
          original_url: string
          pixel_format: string | null
          retry_count: number | null
          status: string
          subtitle_format: string | null
          updated_at: string
          video_codec: string | null
          video_profile: string | null
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          audio_channels?: number | null
          audio_codec?: string | null
          audio_sample_rate?: number | null
          compatibility_details?: Json | null
          container_format?: string | null
          conversion_completed_at?: string | null
          conversion_progress?: number | null
          conversion_stage?: string | null
          conversion_started_at?: string | null
          created_at?: string
          episode_id?: string | null
          error_message?: string | null
          estimated_seconds_remaining?: number | null
          file_size_bytes?: number | null
          hls_path?: string | null
          hls_url?: string | null
          id?: string
          ios_compatible?: boolean | null
          ios_file_size_bytes?: number | null
          ios_ready_path?: string | null
          ios_ready_url?: string | null
          is_10bit?: boolean | null
          is_hevc?: boolean | null
          max_retries?: number | null
          needs_conversion?: boolean | null
          original_path?: string | null
          original_url: string
          pixel_format?: string | null
          retry_count?: number | null
          status?: string
          subtitle_format?: string | null
          updated_at?: string
          video_codec?: string | null
          video_profile?: string | null
          worker_id?: string | null
        }
        Update: {
          audio_channels?: number | null
          audio_codec?: string | null
          audio_sample_rate?: number | null
          compatibility_details?: Json | null
          container_format?: string | null
          conversion_completed_at?: string | null
          conversion_progress?: number | null
          conversion_stage?: string | null
          conversion_started_at?: string | null
          created_at?: string
          episode_id?: string | null
          error_message?: string | null
          estimated_seconds_remaining?: number | null
          file_size_bytes?: number | null
          hls_path?: string | null
          hls_url?: string | null
          id?: string
          ios_compatible?: boolean | null
          ios_file_size_bytes?: number | null
          ios_ready_path?: string | null
          ios_ready_url?: string | null
          is_10bit?: boolean | null
          is_hevc?: boolean | null
          max_retries?: number | null
          needs_conversion?: boolean | null
          original_path?: string | null
          original_url?: string
          pixel_format?: string | null
          retry_count?: number | null
          status?: string
          subtitle_format?: string | null
          updated_at?: string
          video_codec?: string | null
          video_profile?: string | null
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "video_conversions_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: true
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_conversions_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: true
            referencedRelation: "hub_public_episodes"
            referencedColumns: ["id"]
          },
        ]
      }
      video_embeds: {
        Row: {
          created_at: string
          created_by: string | null
          episode_id: string | null
          error_message: string | null
          id: string
          last_verified_at: string | null
          playback_type: string | null
          playback_url: string | null
          status: string
          token: string
          updated_at: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          episode_id?: string | null
          error_message?: string | null
          id?: string
          last_verified_at?: string | null
          playback_type?: string | null
          playback_url?: string | null
          status?: string
          token: string
          updated_at?: string
          view_count?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          episode_id?: string | null
          error_message?: string | null
          id?: string
          last_verified_at?: string | null
          playback_type?: string | null
          playback_url?: string | null
          status?: string
          token?: string
          updated_at?: string
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "video_embeds_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_embeds_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "hub_public_episodes"
            referencedColumns: ["id"]
          },
        ]
      }
      watch_history: {
        Row: {
          anime_id: string
          completed: boolean | null
          completed_at: string | null
          duration: number | null
          episode_id: string
          id: string
          last_position: number | null
          progress: number | null
          user_id: string
          watched_at: string
        }
        ComputedFields: never
        Insert: {
          anime_id: string
          completed?: boolean | null
          completed_at?: string | null
          duration?: number | null
          episode_id: string
          id?: string
          last_position?: number | null
          progress?: number | null
          user_id: string
          watched_at?: string
        }
        Update: {
          anime_id?: string
          completed?: boolean | null
          completed_at?: string | null
          duration?: number | null
          episode_id?: string
          id?: string
          last_position?: number | null
          progress?: number | null
          user_id?: string
          watched_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "watch_history_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watch_history_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watch_history_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "hub_public_anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watch_history_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watch_history_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "hub_public_episodes"
            referencedColumns: ["id"]
          },
        ]
      }
      watch_later: {
        Row: {
          created_at: string
          episode_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          episode_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          episode_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "watch_later_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watch_later_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "hub_public_episodes"
            referencedColumns: ["id"]
          },
        ]
      }
      watch_parties: {
        Row: {
          anime_id: string
          anime_title: string
          code: string
          created_at: string
          episode_id: string
          episode_number: number
          host_id: string
          id: string
          is_active: boolean
          is_playing: boolean
          playback_time: number
          recap_is_playing: boolean | null
          recap_position_seconds: number | null
          recap_started_at: string | null
          season_number: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anime_id: string
          anime_title: string
          code: string
          created_at?: string
          episode_id: string
          episode_number: number
          host_id: string
          id?: string
          is_active?: boolean
          is_playing?: boolean
          playback_time?: number
          recap_is_playing?: boolean | null
          recap_position_seconds?: number | null
          recap_started_at?: string | null
          season_number?: number
          updated_at?: string
        }
        Update: {
          anime_id?: string
          anime_title?: string
          code?: string
          created_at?: string
          episode_id?: string
          episode_number?: number
          host_id?: string
          id?: string
          is_active?: boolean
          is_playing?: boolean
          playback_time?: number
          recap_is_playing?: boolean | null
          recap_position_seconds?: number | null
          recap_started_at?: string | null
          season_number?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "watch_parties_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watch_parties_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watch_parties_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "hub_public_anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watch_parties_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "episodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watch_parties_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "hub_public_episodes"
            referencedColumns: ["id"]
          },
        ]
      }
      watch_party_members: {
        Row: {
          id: string
          joined_at: string
          party_id: string
          user_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          joined_at?: string
          party_id: string
          user_id: string
          username?: string | null
        }
        Update: {
          id?: string
          joined_at?: string
          party_id?: string
          user_id?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "watch_party_members_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "watch_parties"
            referencedColumns: ["id"]
          },
        ]
      }
      watch_party_messages: {
        Row: {
          created_at: string
          id: string
          is_host: boolean
          message: string
          party_id: string
          user_id: string
          username: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_host?: boolean
          message: string
          party_id: string
          user_id: string
          username: string
        }
        Update: {
          created_at?: string
          id?: string
          is_host?: boolean
          message?: string
          party_id?: string
          user_id?: string
          username?: string
        }
        Relationships: [
          {
            foreignKeyName: "watch_party_messages_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "watch_parties"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      anime_public: {
        Row: {
          banner_image: string | null
          cover_image: string | null
          created_at: string | null
          description: string | null
          genres: string[] | null
          id: string | null
          is_eng_dub: boolean | null
          is_featured: boolean | null
          is_sub_only: boolean | null
          like_count: number | null
          release_year: number | null
          status: string | null
          title: string | null
          type: string | null
          updated_at: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          banner_image?: string | null
          cover_image?: string | null
          created_at?: string | null
          description?: string | null
          genres?: string[] | null
          id?: string | null
          is_eng_dub?: boolean | null
          is_featured?: boolean | null
          is_sub_only?: boolean | null
          like_count?: number | null
          release_year?: number | null
          status?: string | null
          title?: string | null
          type?: string | null
          updated_at?: string | null
          view_count?: number | null
        }
        Update: {
          banner_image?: string | null
          cover_image?: string | null
          created_at?: string | null
          description?: string | null
          genres?: string[] | null
          id?: string | null
          is_eng_dub?: boolean | null
          is_featured?: boolean | null
          is_sub_only?: boolean | null
          like_count?: number | null
          release_year?: number | null
          status?: string | null
          title?: string | null
          type?: string | null
          updated_at?: string | null
          view_count?: number | null
        }
        Relationships: []
      }
      hub_public_anime: {
        Row: {
          banner_image: string | null
          content_rating: string | null
          content_revision: number | null
          cover_image: string | null
          created_at: string | null
          description: string | null
          genres: string[] | null
          id: string | null
          is_crunchyroll: boolean | null
          is_eng_dub: boolean | null
          is_featured: boolean | null
          is_muse: boolean | null
          is_sub_only: boolean | null
          like_count: number | null
          release_year: number | null
          schedule_day: number | null
          source_material: string | null
          status: string | null
          studio: string | null
          title: string | null
          total_episodes: number | null
          trailer_url: string | null
          type: string | null
          updated_at: string | null
          uploader_id: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          banner_image?: string | null
          content_rating?: string | null
          content_revision?: number | null
          cover_image?: string | null
          created_at?: string | null
          description?: string | null
          genres?: string[] | null
          id?: string | null
          is_crunchyroll?: boolean | null
          is_eng_dub?: boolean | null
          is_featured?: boolean | null
          is_muse?: boolean | null
          is_sub_only?: boolean | null
          like_count?: number | null
          release_year?: number | null
          schedule_day?: number | null
          source_material?: string | null
          status?: string | null
          studio?: string | null
          title?: string | null
          total_episodes?: number | null
          trailer_url?: string | null
          type?: string | null
          updated_at?: string | null
          uploader_id?: string | null
          view_count?: number | null
        }
        Update: {
          banner_image?: string | null
          content_rating?: string | null
          content_revision?: number | null
          cover_image?: string | null
          created_at?: string | null
          description?: string | null
          genres?: string[] | null
          id?: string | null
          is_crunchyroll?: boolean | null
          is_eng_dub?: boolean | null
          is_featured?: boolean | null
          is_muse?: boolean | null
          is_sub_only?: boolean | null
          like_count?: number | null
          release_year?: number | null
          schedule_day?: number | null
          source_material?: string | null
          status?: string | null
          studio?: string | null
          title?: string | null
          total_episodes?: number | null
          trailer_url?: string | null
          type?: string | null
          updated_at?: string | null
          uploader_id?: string | null
          view_count?: number | null
        }
        Relationships: []
      }
      hub_public_episodes: {
        Row: {
          ai_recap: string | null
          ai_recap_generated_at: string | null
          anime_id: string | null
          audio_language: string | null
          captions_url: string | null
          content_revision: number | null
          created_at: string | null
          description: string | null
          duration: number | null
          episode_number: number | null
          external_url: string | null
          id: string | null
          intro_end_time: number | null
          intro_start_time: number | null
          outro_end_time: number | null
          outro_start_time: number | null
          season_id: string | null
          short_id: string | null
          sub_video_url: string | null
          thumbnail: string | null
          title: string | null
          video_url: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "episodes_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "hub_public_seasons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "episodes_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seasons_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seasons_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seasons_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "hub_public_anime"
            referencedColumns: ["id"]
          },
        ]
      }
      hub_public_seasons: {
        Row: {
          anime_id: string | null
          content_revision: number | null
          created_at: string | null
          id: string | null
          is_upcoming: boolean | null
          release_date: string | null
          season_number: number | null
          title: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "seasons_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seasons_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "anime_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seasons_anime_id_fkey"
            columns: ["anime_id"]
            isOneToOne: false
            referencedRelation: "hub_public_anime"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      claim_conversion_jobs: {
        Args: { _limit?: number; _worker_id: string }
        Returns: {
          audio_channels: number | null
          audio_codec: string | null
          audio_sample_rate: number | null
          compatibility_details: Json | null
          container_format: string | null
          conversion_completed_at: string | null
          conversion_progress: number | null
          conversion_stage: string | null
          conversion_started_at: string | null
          created_at: string
          episode_id: string | null
          error_message: string | null
          estimated_seconds_remaining: number | null
          file_size_bytes: number | null
          hls_path: string | null
          hls_url: string | null
          id: string
          ios_compatible: boolean | null
          ios_file_size_bytes: number | null
          ios_ready_path: string | null
          ios_ready_url: string | null
          is_10bit: boolean | null
          is_hevc: boolean | null
          max_retries: number | null
          needs_conversion: boolean | null
          original_path: string | null
          original_url: string
          pixel_format: string | null
          retry_count: number | null
          status: string
          subtitle_format: string | null
          updated_at: string
          video_codec: string | null
          video_profile: string | null
          worker_id: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "video_conversions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      consume_rate_limit: {
        Args: {
          _action: string
          _key_hash: string
          _limit: number
          _window_seconds: number
        }
        Returns: {
          allowed: boolean
          remaining: number
          retry_after: number
        }[]
      }
      end_watch_party: { Args: { party_uuid: string }; Returns: boolean }
      get_my_active_token_access: {
        Args: Record<PropertyKey, never>
        Returns: {
          expires_at: number
          token_id: string
        }[]
      }
      get_token_duration: { Args: { _token_id: string }; Returns: number }
      get_token_metadata: {
        Args: Record<PropertyKey, never>
        Returns: {
          duration_hours: number
          issuer_email: string
          token_created_at: string
          token_expires_at: number
          token_used_at: string
        }[]
      }
      get_token_system_status: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      home_latest_catalogue: { Args: Record<PropertyKey, never>; Returns: Json }
      hub_claim_connections: {
        Args: { _lease_seconds?: number; _limit?: number }
        Returns: {
          attempt_count: number
          created_at: string
          delivered_seq: number
          delivered_tx: unknown
          delivery_state: string
          disconnected_at: string | null
          events_delivered: number
          id: string
          last_attempt_at: string | null
          last_error: string | null
          last_success_at: string | null
          lease_until: string | null
          next_attempt_at: string
          previous_secret_ciphertext: string | null
          previous_secret_expires_at: string | null
          secret_ciphertext: string | null
          site_name: string
          site_origin: string
          status: string
          updated_at: string
          webhook_url: string
        }[]
        SetofOptions: {
          from: "*"
          to: "hub_connections"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      hub_create_connection: {
        Args: {
          _ciphertext: string
          _site_name: string
          _site_origin: string
          _webhook_url: string
        }
        Returns: {
          delivered_seq: number
          delivered_tx: string
          id: string
        }[]
      }
      hub_events_after: {
        Args: { _limit?: number; _seq: number; _tx: string }
        Returns: {
          action: string
          anime_id: string
          created_at: string
          entity_id: string
          entity_type: string
          event_id: string
          revision: number
          season_id: string
          seq: number
          tx_id: string
        }[]
      }
      hub_head: {
        Args: Record<PropertyKey, never>
        Returns: {
          oldest_seq: number
          oldest_tx: string
          seq: number
          tx_id: string
        }[]
      }
      hub_prune: { Args: { _retention_days?: number }; Returns: number }
      hub_rate_check: {
        Args: { _bucket: string; _max: number; _window_seconds: number }
        Returns: boolean
      }
      hub_record_delivery_failure: {
        Args: { _error: string; _id: string; _max_attempts?: number }
        Returns: undefined
      }
      hub_record_delivery_success: {
        Args: { _count: number; _id: string; _seq: number; _tx: string }
        Returns: undefined
      }
      hub_release_connection: { Args: { _id: string }; Returns: undefined }
      hub_set_connection_cursor: {
        Args: { _id: string; _seq: number; _tx: string }
        Returns: undefined
      }
      hub_use_nonce: {
        Args: { _connection_id: string; _nonce: string }
        Returns: boolean
      }
      is_allowed_short_uploader: {
        Args: { _user_id: string }
        Returns: boolean
      }
      is_flox_admin: { Args: { _user_id: string }; Returns: boolean }
      is_party_member: {
        Args: { _party_id: string; _user_id: string }
        Returns: boolean
      }
      is_upload_locked: { Args: Record<PropertyKey, never>; Returns: boolean }
      mark_continue_watching_done: {
        Args: {
          _anime_id: string
          _duration?: number
          _episode_id: string
          _last_position?: number
        }
        Returns: {
          action: string
          completed_history_id: string
          next_episode_id: string
          next_episode_number: number
          next_history_id: string
          next_season_id: string
          next_season_number: number
        }[]
      }
      pin_session_ok: { Args: Record<PropertyKey, never>; Returns: boolean }
      recover_stuck_conversions: {
        Args: { _stale_minutes?: number }
        Returns: {
          failed: number
          requeued: number
        }[]
      }
      redeem_unlock_token: {
        Args: { _token: string; _user_agent?: string; _user_id?: string }
        Returns: {
          duration_hours: number
          expires_at: number
          id: string
        }[]
      }
      unlock_my_upload: { Args: { _code: string }; Returns: boolean }
      upsert_watch_progress: {
        Args: {
          _anime_id: string
          _completed?: boolean
          _duration?: number
          _episode_id: string
          _last_position?: number
          _progress: number
        }
        Returns: string
      }
      verify_unlock_token: {
        Args: { _token: string }
        Returns: {
          duration_hours: number
          id: string
          is_active: boolean
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "viewer" | "uploader"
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
      app_role: ["admin", "viewer", "uploader"],
    },
  },
} as const
