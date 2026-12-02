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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      admin_audit_log: {
        Row: {
          action: string
          created_at: string
          edge_function: string
          id: string
          ip_address: string | null
          payload: Json | null
          resource: string | null
          status_code: number | null
          user_agent: string | null
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          edge_function: string
          id?: string
          ip_address?: string | null
          payload?: Json | null
          resource?: string | null
          status_code?: number | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          edge_function?: string
          id?: string
          ip_address?: string | null
          payload?: Json | null
          resource?: string | null
          status_code?: number | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_consolidation_reports: {
        Row: {
          common_media_sources: NonNullable<Json>
          company_name: string
          consensus_score: number | null
          created_at: string
          divergences: NonNullable<Json>
          full_analysis: string | null
          id: string
          main_coincidences: NonNullable<Json>
          media_ranking: NonNullable<Json>
          models_analyzed: string[]
          temporal_patterns: NonNullable<Json>
          ticker: string | null
          total_sources_found: number | null
          week_end: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          common_media_sources?: NonNullable<Json>
          company_name: string
          consensus_score?: number | null
          created_at?: string
          divergences?: NonNullable<Json>
          full_analysis?: string | null
          id?: string
          main_coincidences?: NonNullable<Json>
          media_ranking?: NonNullable<Json>
          models_analyzed?: string[]
          temporal_patterns?: NonNullable<Json>
          ticker?: string | null
          total_sources_found?: number | null
          week_end: string
          week_start: string
        }
        Update: {
          common_media_sources?: NonNullable<Json>
          company_name?: string
          consensus_score?: number | null
          created_at?: string
          divergences?: NonNullable<Json>
          full_analysis?: string | null
          id?: string
          main_coincidences?: NonNullable<Json>
          media_ranking?: NonNullable<Json>
          models_analyzed?: string[]
          temporal_patterns?: NonNullable<Json>
          ticker?: string | null
          total_sources_found?: number | null
          week_end?: string
          week_start?: string
        }
        Relationships: []
      }
      api_cost_config: {
        Row: {
          id: string
          input_cost_per_million: number
          model: string
          output_cost_per_million: number
          provider: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          input_cost_per_million: number
          model: string
          output_cost_per_million: number
          provider: string
          updated_at?: string
        }
        Update: {
          id?: string
          input_cost_per_million?: number
          model?: string
          output_cost_per_million?: number
          provider?: string
          updated_at?: string
        }
        Relationships: []
      }
      api_usage_logs: {
        Row: {
          action_type: string
          batch_id: string | null
          created_at: string
          edge_function: string
          estimated_cost_usd: number
          id: string
          input_tokens: number
          metadata: Json | null
          model: string
          output_tokens: number
          pipeline_stage: string | null
          provider: string
          session_id: string | null
          ticker: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          batch_id?: string | null
          created_at?: string
          edge_function: string
          estimated_cost_usd?: number
          id?: string
          input_tokens?: number
          metadata?: Json | null
          model: string
          output_tokens?: number
          pipeline_stage?: string | null
          provider: string
          session_id?: string | null
          ticker?: string | null
          user_id?: string | null
        }
        Update: {
          action_type?: string
          batch_id?: string | null
          created_at?: string
          edge_function?: string
          estimated_cost_usd?: number
          id?: string
          input_tokens?: number
          metadata?: Json | null
          model?: string
          output_tokens?: number
          pipeline_stage?: string | null
          provider?: string
          session_id?: string | null
          ticker?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      app_config: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      audit_results: {
        Row: {
          auto_checks: NonNullable<Json>
          created_at: string
          datapack: Json | null
          error: string | null
          family: string
          id: string
          latency_ms: number | null
          metadata: Json | null
          output: string | null
          query_id: string
          question: string
          run_id: string
        }
        ComputedFields: never
        Insert: {
          auto_checks?: NonNullable<Json>
          created_at?: string
          datapack?: Json | null
          error?: string | null
          family: string
          id?: string
          latency_ms?: number | null
          metadata?: Json | null
          output?: string | null
          query_id: string
          question: string
          run_id: string
        }
        Update: {
          auto_checks?: NonNullable<Json>
          created_at?: string
          datapack?: Json | null
          error?: string | null
          family?: string
          id?: string
          latency_ms?: number | null
          metadata?: Json | null
          output?: string | null
          query_id?: string
          question?: string
          run_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_results_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "audit_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_runs: {
        Row: {
          completed_queries: number
          created_at: string
          failed_queries: number
          finished_at: string | null
          id: string
          notes: string | null
          started_at: string
          status: string
          total_queries: number
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          completed_queries?: number
          created_at?: string
          failed_queries?: number
          finished_at?: string | null
          id?: string
          notes?: string | null
          started_at?: string
          status?: string
          total_queries?: number
          triggered_by?: string | null
        }
        Update: {
          completed_queries?: number
          created_at?: string
          failed_queries?: number
          finished_at?: string | null
          id?: string
          notes?: string | null
          started_at?: string
          status?: string
          total_queries?: number
          triggered_by?: string | null
        }
        Relationships: []
      }
      audit_scores: {
        Row: {
          dimension: string
          id: string
          note: string | null
          result_id: string
          score: number
          scored_at: string
          scored_by: string | null
        }
        ComputedFields: never
        Insert: {
          dimension: string
          id?: string
          note?: string | null
          result_id: string
          score: number
          scored_at?: string
          scored_by?: string | null
        }
        Update: {
          dimension?: string
          id?: string
          note?: string | null
          result_id?: string
          score?: number
          scored_at?: string
          scored_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_scores_result_id_fkey"
            columns: ["result_id"]
            isOneToOne: false
            referencedRelation: "audit_results"
            referencedColumns: ["id"]
          },
        ]
      }
      by_metric: {
        Row: {
          contrib_points_chatgpt: number
          contrib_points_delta: number
          contrib_points_perplexity: number
          contrib_share_chatgpt: number
          contrib_share_perplexity: number
          evaluation_id: string
          id: number
          label: string
          metric: string
          score_chatgpt: number
          score_delta_abs: number
          score_delta_pct: number
          score_perplexity: number
          weight: number
        }
        ComputedFields: never
        Insert: {
          contrib_points_chatgpt: number
          contrib_points_delta: number
          contrib_points_perplexity: number
          contrib_share_chatgpt: number
          contrib_share_perplexity: number
          evaluation_id: string
          id?: number
          label: string
          metric: string
          score_chatgpt: number
          score_delta_abs: number
          score_delta_pct: number
          score_perplexity: number
          weight: number
        }
        Update: {
          contrib_points_chatgpt?: number
          contrib_points_delta?: number
          contrib_points_perplexity?: number
          contrib_share_chatgpt?: number
          contrib_share_perplexity?: number
          evaluation_id?: string
          id?: number
          label?: string
          metric?: string
          score_chatgpt?: number
          score_delta_abs?: number
          score_delta_pct?: number
          score_perplexity?: number
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "by_metric_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "evaluation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "by_metric_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "v_evaluation_composite"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_guard_alerts: {
        Row: {
          created_at: string
          dominant_guard_type: string | null
          guard_queries: number
          guard_ratio: number
          id: string
          total_queries: number
          window_end: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dominant_guard_type?: string | null
          guard_queries: number
          guard_ratio: number
          id?: string
          total_queries: number
          window_end: string
          window_start: string
        }
        Update: {
          created_at?: string
          dominant_guard_type?: string | null
          guard_queries?: number
          guard_ratio?: number
          id?: string
          total_queries?: number
          window_end?: string
          window_start?: string
        }
        Relationships: []
      }
      chat_history: {
        Row: {
          answer: string | null
          created_at: string | null
          id: string
          question: string
          result: Json | null
          session_id: string
          sql_query: string | null
        }
        ComputedFields: never
        Insert: {
          answer?: string | null
          created_at?: string | null
          id?: string
          question: string
          result?: Json | null
          session_id: string
          sql_query?: string | null
        }
        Update: {
          answer?: string | null
          created_at?: string | null
          id?: string
          question?: string
          result?: Json | null
          session_id?: string
          sql_query?: string | null
        }
        Relationships: []
      }
      chat_intelligence_sessions: {
        Row: {
          analysis_type: string | null
          company: string | null
          content: string
          conversation_id: string | null
          created_at: string | null
          depth_level: string | null
          documents_found: number | null
          drumroll_question: Json | null
          id: string
          metadata: Json | null
          question_category: string | null
          refined_question: string | null
          refinement_confidence: number | null
          role: string
          session_id: string
          structured_data_found: number | null
          suggested_questions: Json | null
          user_id: string | null
          week: string | null
        }
        ComputedFields: never
        Insert: {
          analysis_type?: string | null
          company?: string | null
          content: string
          conversation_id?: string | null
          created_at?: string | null
          depth_level?: string | null
          documents_found?: number | null
          drumroll_question?: Json | null
          id?: string
          metadata?: Json | null
          question_category?: string | null
          refined_question?: string | null
          refinement_confidence?: number | null
          role: string
          session_id: string
          structured_data_found?: number | null
          suggested_questions?: Json | null
          user_id?: string | null
          week?: string | null
        }
        Update: {
          analysis_type?: string | null
          company?: string | null
          content?: string
          conversation_id?: string | null
          created_at?: string | null
          depth_level?: string | null
          documents_found?: number | null
          drumroll_question?: Json | null
          id?: string
          metadata?: Json | null
          question_category?: string | null
          refined_question?: string | null
          refinement_confidence?: number | null
          role?: string
          session_id?: string
          structured_data_found?: number | null
          suggested_questions?: Json | null
          user_id?: string | null
          week?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_intelligence_sessions_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "user_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_logs: {
        Row: {
          coverage_report: Json | null
          created_at: string
          duration_ms: number | null
          error_message: string | null
          guard_reason: string | null
          guard_type: string | null
          id: string
          intent: string | null
          models_used: string[] | null
          question: string
          response_type: string
          scope_audit: Json | null
          scope_contract: Json | null
          session_id: string | null
          ticker: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          coverage_report?: Json | null
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          guard_reason?: string | null
          guard_type?: string | null
          id?: string
          intent?: string | null
          models_used?: string[] | null
          question: string
          response_type: string
          scope_audit?: Json | null
          scope_contract?: Json | null
          session_id?: string | null
          ticker?: string | null
          user_id?: string | null
        }
        Update: {
          coverage_report?: Json | null
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          guard_reason?: string | null
          guard_type?: string | null
          id?: string
          intent?: string | null
          models_used?: string[] | null
          question?: string
          response_type?: string
          scope_audit?: Json | null
          scope_contract?: Json | null
          session_id?: string | null
          ticker?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      chat_response_feedback: {
        Row: {
          created_at: string
          feedback_comment: string | null
          id: string
          included_in_vector_store: boolean | null
          message_content: string
          message_index: number
          metadata: Json | null
          rating: string
          session_id: string
          user_id: string | null
          user_question: string | null
          vector_store_included_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feedback_comment?: string | null
          id?: string
          included_in_vector_store?: boolean | null
          message_content: string
          message_index: number
          metadata?: Json | null
          rating: string
          session_id: string
          user_id?: string | null
          user_question?: string | null
          vector_store_included_at?: string | null
        }
        Update: {
          created_at?: string
          feedback_comment?: string | null
          id?: string
          included_in_vector_store?: boolean | null
          message_content?: string
          message_index?: number
          metadata?: Json | null
          rating?: string
          session_id?: string
          user_id?: string | null
          user_question?: string | null
          vector_store_included_at?: string | null
        }
        Relationships: []
      }
      chat_vector_memory: {
        Row: {
          created_at: string | null
          embedding: string | null
          id: string
          mensaje_usuario: string
          metadata: Json | null
          respuesta_bot: string | null
          session_id: string
          sql_generado: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          embedding?: string | null
          id?: string
          mensaje_usuario: string
          metadata?: Json | null
          respuesta_bot?: string | null
          session_id: string
          sql_generado?: string | null
        }
        Update: {
          created_at?: string | null
          embedding?: string | null
          id?: string
          mensaje_usuario?: string
          metadata?: Json | null
          respuesta_bot?: string | null
          session_id?: string
          sql_generado?: string | null
        }
        Relationships: []
      }
      client_companies: {
        Row: {
          billing_address: string | null
          billing_city: string | null
          billing_country: string | null
          billing_metadata: Json | null
          billing_name: string | null
          billing_postal_code: string | null
          company_name: string
          contact_email: string | null
          contact_phone: string | null
          contract_end: string | null
          contract_start: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          monthly_fee: number | null
          notes: string | null
          plan_type: string | null
          tax_id: string | null
          ticker: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          billing_address?: string | null
          billing_city?: string | null
          billing_country?: string | null
          billing_metadata?: Json | null
          billing_name?: string | null
          billing_postal_code?: string | null
          company_name: string
          contact_email?: string | null
          contact_phone?: string | null
          contract_end?: string | null
          contract_start?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          monthly_fee?: number | null
          notes?: string | null
          plan_type?: string | null
          tax_id?: string | null
          ticker?: string | null
          updated_at?: string | null
        }
        Update: {
          billing_address?: string | null
          billing_city?: string | null
          billing_country?: string | null
          billing_metadata?: Json | null
          billing_name?: string | null
          billing_postal_code?: string | null
          company_name?: string
          contact_email?: string | null
          contact_phone?: string | null
          contract_end?: string | null
          contract_start?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          monthly_fee?: number | null
          notes?: string | null
          plan_type?: string | null
          tax_id?: string | null
          ticker?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      competitor_relationships: {
        Row: {
          competitor_ticker: string
          confidence_score: number | null
          created_at: string | null
          id: string
          notes: string | null
          relationship_type: string | null
          source_ticker: string
          updated_at: string | null
          validated_by: string | null
        }
        ComputedFields: never
        Insert: {
          competitor_ticker: string
          confidence_score?: number | null
          created_at?: string | null
          id?: string
          notes?: string | null
          relationship_type?: string | null
          source_ticker: string
          updated_at?: string | null
          validated_by?: string | null
        }
        Update: {
          competitor_ticker?: string
          confidence_score?: number | null
          created_at?: string | null
          id?: string
          notes?: string | null
          relationship_type?: string | null
          source_ticker?: string
          updated_at?: string | null
          validated_by?: string | null
        }
        Relationships: []
      }
      consensus_health_studies: {
        Row: {
          categorical_agreement: Json | null
          created_at: string
          created_by: string | null
          hypothesis_verdict: string
          id: string
          mann_whitney: NonNullable<Json>
          metrics_breakdown: Json | null
          n_samples: number
          n_tickers: number
          n_weeks: number
          notes: string | null
          period_end: string
          period_start: string
          range_by_polarity: NonNullable<Json>
          range_by_theme: Json | null
          spearman: NonNullable<Json>
          state_distribution: NonNullable<Json>
          theme_tags_available: boolean
          top_crisis_cases: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          categorical_agreement?: Json | null
          created_at?: string
          created_by?: string | null
          hypothesis_verdict: string
          id?: string
          mann_whitney: NonNullable<Json>
          metrics_breakdown?: Json | null
          n_samples: number
          n_tickers: number
          n_weeks: number
          notes?: string | null
          period_end: string
          period_start: string
          range_by_polarity: NonNullable<Json>
          range_by_theme?: Json | null
          spearman: NonNullable<Json>
          state_distribution: NonNullable<Json>
          theme_tags_available?: boolean
          top_crisis_cases?: NonNullable<Json>
        }
        Update: {
          categorical_agreement?: Json | null
          created_at?: string
          created_by?: string | null
          hypothesis_verdict?: string
          id?: string
          mann_whitney?: NonNullable<Json>
          metrics_breakdown?: Json | null
          n_samples?: number
          n_tickers?: number
          n_weeks?: number
          notes?: string | null
          period_end?: string
          period_start?: string
          range_by_polarity?: NonNullable<Json>
          range_by_theme?: Json | null
          spearman?: NonNullable<Json>
          state_distribution?: NonNullable<Json>
          theme_tags_available?: boolean
          top_crisis_cases?: NonNullable<Json>
        }
        Relationships: []
      }
      contadores: {
        Row: {
          citation_density: number
          evaluation_id: string
          flags: string[]
          id: number
          model_key: string
          num_citas: number
          num_fechas: number
          palabras: number
          temporal_alignment: number
        }
        ComputedFields: never
        Insert: {
          citation_density: number
          evaluation_id: string
          flags?: string[]
          id?: number
          model_key: string
          num_citas: number
          num_fechas: number
          palabras: number
          temporal_alignment: number
        }
        Update: {
          citation_density?: number
          evaluation_id?: string
          flags?: string[]
          id?: number
          model_key?: string
          num_citas?: number
          num_fechas?: number
          palabras?: number
          temporal_alignment?: number
        }
        Relationships: [
          {
            foreignKeyName: "contadores_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "evaluation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contadores_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "v_evaluation_composite"
            referencedColumns: ["id"]
          },
        ]
      }
      corporate_news: {
        Row: {
          article_url: string
          author: string | null
          body_excerpt: string | null
          category: string | null
          created_at: string
          headline: string
          id: string
          lead_paragraph: string | null
          published_date: string | null
          raw_markdown: string | null
          snapshot_date: string
          source_type: string | null
          ticker: string
        }
        ComputedFields: never
        Insert: {
          article_url: string
          author?: string | null
          body_excerpt?: string | null
          category?: string | null
          created_at?: string
          headline: string
          id?: string
          lead_paragraph?: string | null
          published_date?: string | null
          raw_markdown?: string | null
          snapshot_date?: string
          source_type?: string | null
          ticker: string
        }
        Update: {
          article_url?: string
          author?: string | null
          body_excerpt?: string | null
          category?: string | null
          created_at?: string
          headline?: string
          id?: string
          lead_paragraph?: string | null
          published_date?: string | null
          raw_markdown?: string | null
          snapshot_date?: string
          source_type?: string | null
          ticker?: string
        }
        Relationships: []
      }
      corporate_scrape_progress: {
        Row: {
          completed_at: string | null
          created_at: string | null
          error_message: string | null
          id: string
          issuer_name: string | null
          latest_news_date: string | null
          news_found_count: number | null
          result_type: string | null
          retry_count: number | null
          started_at: string | null
          status: string | null
          sweep_id: string
          ticker: string
          updated_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          id?: string
          issuer_name?: string | null
          latest_news_date?: string | null
          news_found_count?: number | null
          result_type?: string | null
          retry_count?: number | null
          started_at?: string | null
          status?: string | null
          sweep_id: string
          ticker: string
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          id?: string
          issuer_name?: string | null
          latest_news_date?: string | null
          news_found_count?: number | null
          result_type?: string | null
          retry_count?: number | null
          started_at?: string | null
          status?: string | null
          sweep_id?: string
          ticker?: string
          updated_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      corporate_snapshots: {
        Row: {
          blog_url: string | null
          ceo_name: string | null
          chairman_name: string | null
          company_description: string | null
          created_at: string | null
          employees_approx: number | null
          error_message: string | null
          extraction_confidence: Json | null
          fiscal_year: string | null
          founded_year: number | null
          headquarters_city: string | null
          headquarters_country: string | null
          id: string
          investor_relations_url: string | null
          last_reported_revenue: string | null
          mission_statement: string | null
          news_articles_count: number | null
          other_executives: Json | null
          pages_scraped: number | null
          president_name: string | null
          press_room_url: string | null
          raw_markdown: string | null
          scrape_status: string | null
          snapshot_date: string
          snapshot_date_only: string
          source_urls: string[] | null
          ticker: string
          vision_statement: string | null
        }
        ComputedFields: never
        Insert: {
          blog_url?: string | null
          ceo_name?: string | null
          chairman_name?: string | null
          company_description?: string | null
          created_at?: string | null
          employees_approx?: number | null
          error_message?: string | null
          extraction_confidence?: Json | null
          fiscal_year?: string | null
          founded_year?: number | null
          headquarters_city?: string | null
          headquarters_country?: string | null
          id?: string
          investor_relations_url?: string | null
          last_reported_revenue?: string | null
          mission_statement?: string | null
          news_articles_count?: number | null
          other_executives?: Json | null
          pages_scraped?: number | null
          president_name?: string | null
          press_room_url?: string | null
          raw_markdown?: string | null
          scrape_status?: string | null
          snapshot_date?: string
          snapshot_date_only?: string
          source_urls?: string[] | null
          ticker: string
          vision_statement?: string | null
        }
        Update: {
          blog_url?: string | null
          ceo_name?: string | null
          chairman_name?: string | null
          company_description?: string | null
          created_at?: string | null
          employees_approx?: number | null
          error_message?: string | null
          extraction_confidence?: Json | null
          fiscal_year?: string | null
          founded_year?: number | null
          headquarters_city?: string | null
          headquarters_country?: string | null
          id?: string
          investor_relations_url?: string | null
          last_reported_revenue?: string | null
          mission_statement?: string | null
          news_articles_count?: number | null
          other_executives?: Json | null
          pages_scraped?: number | null
          president_name?: string | null
          press_room_url?: string | null
          raw_markdown?: string | null
          scrape_status?: string | null
          snapshot_date?: string
          snapshot_date_only?: string
          source_urls?: string[] | null
          ticker?: string
          vision_statement?: string | null
        }
        Relationships: []
      }
      cron_triggers: {
        Row: {
          action: string
          created_at: string | null
          id: string
          params: Json | null
          processed_at: string | null
          result: Json | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string | null
          id?: string
          params?: Json | null
          processed_at?: string | null
          result?: Json | null
          status?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          id?: string
          params?: Json | null
          processed_at?: string | null
          result?: Json | null
          status?: string | null
        }
        Relationships: []
      }
      data_quality_reports: {
        Row: {
          created_at: string | null
          error_type: string | null
          id: string
          model_name: string
          original_error: string | null
          repair_attempts: number | null
          repaired_at: string | null
          status: string
          sweep_id: string
          ticker: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          error_type?: string | null
          id?: string
          model_name: string
          original_error?: string | null
          repair_attempts?: number | null
          repaired_at?: string | null
          status?: string
          sweep_id: string
          ticker: string
          week_start: string
        }
        Update: {
          created_at?: string | null
          error_type?: string | null
          id?: string
          model_name?: string
          original_error?: string | null
          repair_attempts?: number | null
          repaired_at?: string | null
          status?: string
          sweep_id?: string
          ticker?: string
          week_start?: string
        }
        Relationships: []
      }
      documents: {
        Row: {
          content: string | null
          embedding: string | null
          id: number
          metadata: Json | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          embedding?: string | null
          id?: number
          metadata?: Json | null
        }
        Update: {
          content?: string | null
          embedding?: string | null
          id?: number
          metadata?: Json | null
        }
        Relationships: []
      }
      elec29n_acierto_ref: {
        Row: {
          fa: number | null
          fecha: string | null
          fuente: string | null
          id: number
          pp: number | null
          psoe: number | null
          quien: string
          tipo: string
          url: string | null
          vox: number | null
        }
        ComputedFields: never
        Insert: {
          fa?: number | null
          fecha?: string | null
          fuente?: string | null
          id?: number
          pp?: number | null
          psoe?: number | null
          quien: string
          tipo?: string
          url?: string | null
          vox?: number | null
        }
        Update: {
          fa?: number | null
          fecha?: string | null
          fuente?: string | null
          id?: number
          pp?: number | null
          psoe?: number | null
          quien?: string
          tipo?: string
          url?: string | null
          vox?: number | null
        }
        Relationships: []
      }
      elec29n_apuesta: {
        Row: {
          contenido_texto: string
          id: number
          revelar_desde: string
          sellado_at: string
          sha256: string
          vigente: boolean
        }
        ComputedFields: never
        Insert: {
          contenido_texto: string
          id?: number
          revelar_desde?: string
          sellado_at?: string
          sha256: string
          vigente?: boolean
        }
        Update: {
          contenido_texto?: string
          id?: number
          revelar_desde?: string
          sellado_at?: string
          sha256?: string
          vigente?: boolean
        }
        Relationships: []
      }
      elec29n_censo: {
        Row: {
          actualizado: string | null
          censo23: number | null
          censo26: number | null
          ine: string
          nombre: string
          part23: number | null
          prov: string
          votos23: number | null
        }
        ComputedFields: never
        Insert: {
          actualizado?: string | null
          censo23?: number | null
          censo26?: number | null
          ine: string
          nombre: string
          part23?: number | null
          prov: string
          votos23?: number | null
        }
        Update: {
          actualizado?: string | null
          censo23?: number | null
          censo26?: number | null
          ine?: string
          nombre?: string
          part23?: number | null
          prov?: string
          votos23?: number | null
        }
        Relationships: []
      }
      elec29n_conclusion_muni: {
        Row: {
          d: NonNullable<Json>
          ine: string
        }
        ComputedFields: never
        Insert: {
          d: NonNullable<Json>
          ine: string
        }
        Update: {
          d?: NonNullable<Json>
          ine?: string
        }
        Relationships: []
      }
      elec29n_config: {
        Row: {
          k: string
          updated_at: string | null
          v: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          k: string
          updated_at?: string | null
          v: NonNullable<Json>
        }
        Update: {
          k?: string
          updated_at?: string | null
          v?: NonNullable<Json>
        }
        Relationships: []
      }
      elec29n_feed: {
        Row: {
          cotejo: string
          creado: string
          fuentes: NonNullable<Json>
          hora: string
          id: number
          tipo: string
          titular: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          cotejo: string
          creado?: string
          fuentes: NonNullable<Json>
          hora: string
          id?: number
          tipo?: string
          titular: string
          visible?: boolean
        }
        Update: {
          cotejo?: string
          creado?: string
          fuentes?: NonNullable<Json>
          hora?: string
          id?: number
          tipo?: string
          titular?: string
          visible?: boolean
        }
        Relationships: []
      }
      elec29n_foto_final: {
        Row: {
          data: Json | null
          etiqueta: string | null
          id: number
          nivel: string | null
          ts: string | null
        }
        ComputedFields: never
        Insert: {
          data?: Json | null
          etiqueta?: string | null
          id?: number
          nivel?: string | null
          ts?: string | null
        }
        Update: {
          data?: Json | null
          etiqueta?: string | null
          id?: number
          nivel?: string | null
          ts?: string | null
        }
        Relationships: []
      }
      elec29n_live: {
        Row: {
          bl: number | null
          camara: string
          censo_esc: number | null
          esc: number
          id: string
          nulos: number | null
          ts: string | null
          v: NonNullable<Json>
          votantes: number | null
        }
        ComputedFields: never
        Insert: {
          bl?: number | null
          camara?: string
          censo_esc?: number | null
          esc?: number
          id: string
          nulos?: number | null
          ts?: string | null
          v?: NonNullable<Json>
          votantes?: number | null
        }
        Update: {
          bl?: number | null
          camara?: string
          censo_esc?: number | null
          esc?: number
          id?: string
          nulos?: number | null
          ts?: string | null
          v?: NonNullable<Json>
          votantes?: number | null
        }
        Relationships: []
      }
      elec29n_live_senado: {
        Row: {
          esc: number | null
          id: string
          ts: string | null
          v: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          esc?: number | null
          id: string
          ts?: string | null
          v?: NonNullable<Json>
        }
        Update: {
          esc?: number | null
          id?: string
          ts?: string | null
          v?: NonNullable<Json>
        }
        Relationships: []
      }
      elec29n_pastillas: {
        Row: {
          ancla: string
          clave: string
          escrutado: number | null
          id: number
          modo: string
          partido: string | null
          prioridad: number
          texto: string
          tipo: string
          ts: string
        }
        ComputedFields: never
        Insert: {
          ancla: string
          clave: string
          escrutado?: number | null
          id?: number
          modo: string
          partido?: string | null
          prioridad?: number
          texto: string
          tipo: string
          ts?: string
        }
        Update: {
          ancla?: string
          clave?: string
          escrutado?: number | null
          id?: number
          modo?: string
          partido?: string | null
          prioridad?: number
          texto?: string
          tipo?: string
          ts?: string
        }
        Relationships: []
      }
      elec29n_relato: {
        Row: {
          explicacion: string | null
          frase: string
          fuente: string | null
          id: number
          minuto_video: string | null
          modo: string
          proyeccion: Json | null
          quien: string | null
          tipo: string | null
          ts: string
          veredicto: string | null
        }
        ComputedFields: never
        Insert: {
          explicacion?: string | null
          frase: string
          fuente?: string | null
          id?: number
          minuto_video?: string | null
          modo?: string
          proyeccion?: Json | null
          quien?: string | null
          tipo?: string | null
          ts?: string
          veredicto?: string | null
        }
        Update: {
          explicacion?: string | null
          frase?: string
          fuente?: string | null
          id?: number
          minuto_video?: string | null
          modo?: string
          proyeccion?: Json | null
          quien?: string | null
          tipo?: string | null
          ts?: string
          veredicto?: string | null
        }
        Relationships: []
      }
      elec29n_runs: {
        Row: {
          id: number
          info: Json | null
          ms: number | null
          ok: boolean | null
          op: string | null
          ts: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          info?: Json | null
          ms?: number | null
          ok?: boolean | null
          op?: string | null
          ts?: string | null
        }
        Update: {
          id?: number
          info?: Json | null
          ms?: number | null
          ok?: boolean | null
          op?: string | null
          ts?: string | null
        }
        Relationships: []
      }
      elec29n_sellos: {
        Row: {
          contenido_texto: string
          id: number
          revelar_desde: string
          sellado_at: string
          sha256: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          contenido_texto: string
          id?: number
          revelar_desde: string
          sellado_at?: string
          sha256: string
          tipo: string
        }
        Update: {
          contenido_texto?: string
          id?: number
          revelar_desde?: string
          sellado_at?: string
          sha256?: string
          tipo?: string
        }
        Relationships: []
      }
      elec29n_snap: {
        Row: {
          data: NonNullable<Json>
          escrutado: number | null
          id: number
          modo: string
          ts: string
        }
        ComputedFields: never
        Insert: {
          data: NonNullable<Json>
          escrutado?: number | null
          id?: number
          modo: string
          ts?: string
        }
        Update: {
          data?: NonNullable<Json>
          escrutado?: number | null
          id?: number
          modo?: string
          ts?: string
        }
        Relationships: []
      }
      elec29n_trail: {
        Row: {
          esc: number | null
          id: string
          ts: string
          z: Json | null
        }
        ComputedFields: never
        Insert: {
          esc?: number | null
          id: string
          ts?: string
          z?: Json | null
        }
        Update: {
          esc?: number | null
          id?: string
          ts?: string
          z?: Json | null
        }
        Relationships: []
      }
      elec29n_visitas: {
        Row: {
          inicio: string
          movil: boolean | null
          pagina: string
          segundos: number
          sid: string
          ultimo: string
        }
        ComputedFields: never
        Insert: {
          inicio?: string
          movil?: boolean | null
          pagina?: string
          segundos?: number
          sid: string
          ultimo?: string
        }
        Update: {
          inicio?: string
          movil?: boolean | null
          pagina?: string
          segundos?: number
          sid?: string
          ultimo?: string
        }
        Relationships: []
      }
      especiales: {
        Row: {
          actualizado_at: string
          agenda_id: string | null
          categoria_slug: string
          cifras: NonNullable<Json>
          cuerpo: string | null
          datos: Json | null
          datos_sha256: string | null
          destacado: boolean
          enlaces: NonNullable<Json>
          entidad: string | null
          entradilla: string | null
          estado: string
          etiqueta_fecha: string | null
          fecha_evento: string | null
          fuente_video_url: string | null
          metodo_url: string | null
          orden_portada: number
          publicado_at: string | null
          resumen: string | null
          seccion: string | null
          slug: string
          subtitulo: string | null
          titular: string | null
          titulo: string
          url: string | null
          url_externa: boolean
        }
        ComputedFields: never
        Insert: {
          actualizado_at?: string
          agenda_id?: string | null
          categoria_slug: string
          cifras?: NonNullable<Json>
          cuerpo?: string | null
          datos?: Json | null
          datos_sha256?: string | null
          destacado?: boolean
          enlaces?: NonNullable<Json>
          entidad?: string | null
          entradilla?: string | null
          estado?: string
          etiqueta_fecha?: string | null
          fecha_evento?: string | null
          fuente_video_url?: string | null
          metodo_url?: string | null
          orden_portada?: number
          publicado_at?: string | null
          resumen?: string | null
          seccion?: string | null
          slug: string
          subtitulo?: string | null
          titular?: string | null
          titulo: string
          url?: string | null
          url_externa?: boolean
        }
        Update: {
          actualizado_at?: string
          agenda_id?: string | null
          categoria_slug?: string
          cifras?: NonNullable<Json>
          cuerpo?: string | null
          datos?: Json | null
          datos_sha256?: string | null
          destacado?: boolean
          enlaces?: NonNullable<Json>
          entidad?: string | null
          entradilla?: string | null
          estado?: string
          etiqueta_fecha?: string | null
          fecha_evento?: string | null
          fuente_video_url?: string | null
          metodo_url?: string | null
          orden_portada?: number
          publicado_at?: string | null
          resumen?: string | null
          seccion?: string | null
          slug?: string
          subtitulo?: string | null
          titular?: string | null
          titulo?: string
          url?: string | null
          url_externa?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "especiales_agenda_id_fkey"
            columns: ["agenda_id"]
            isOneToOne: false
            referencedRelation: "especiales_agenda"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "especiales_categoria_slug_fkey"
            columns: ["categoria_slug"]
            isOneToOne: false
            referencedRelation: "especiales_categorias"
            referencedColumns: ["slug"]
          },
        ]
      }
      especiales_agenda: {
        Row: {
          actualizado_at: string
          ambito: string
          avisado_at: string | null
          canal_url: string | null
          decidido_at: string | null
          decision_token: string
          detectado_at: string
          directo_url: string | null
          entidad: string
          estado: string
          event_key: string
          fecha: string
          fuente_oficial: boolean
          fuente_url: string
          hora: string | null
          id: string
          lugar: string | null
          por_que: string | null
          retransmision: string
          tipo: string
          titulo: string
          videodb_secret: string | null
        }
        ComputedFields: never
        Insert: {
          actualizado_at?: string
          ambito: string
          avisado_at?: string | null
          canal_url?: string | null
          decidido_at?: string | null
          decision_token?: string
          detectado_at?: string
          directo_url?: string | null
          entidad: string
          estado?: string
          event_key: string
          fecha: string
          fuente_oficial?: boolean
          fuente_url: string
          hora?: string | null
          id?: string
          lugar?: string | null
          por_que?: string | null
          retransmision?: string
          tipo: string
          titulo: string
          videodb_secret?: string | null
        }
        Update: {
          actualizado_at?: string
          ambito?: string
          avisado_at?: string | null
          canal_url?: string | null
          decidido_at?: string | null
          decision_token?: string
          detectado_at?: string
          directo_url?: string | null
          entidad?: string
          estado?: string
          event_key?: string
          fecha?: string
          fuente_oficial?: boolean
          fuente_url?: string
          hora?: string | null
          id?: string
          lugar?: string | null
          por_que?: string | null
          retransmision?: string
          tipo?: string
          titulo?: string
          videodb_secret?: string | null
        }
        Relationships: []
      }
      especiales_agenda_runs: {
        Row: {
          email_enviado: boolean
          id: number
          nota: string | null
          nuevos: number
          ran_at: string
          revisados: number
        }
        ComputedFields: never
        Insert: {
          email_enviado?: boolean
          id?: number
          nota?: string | null
          nuevos?: number
          ran_at?: string
          revisados?: number
        }
        Update: {
          email_enviado?: boolean
          id?: number
          nota?: string | null
          nuevos?: number
          ran_at?: string
          revisados?: number
        }
        Relationships: []
      }
      especiales_backup_tokens: {
        Row: {
          creado_at: string | null
          token: string
          usado_at: string | null
        }
        ComputedFields: never
        Insert: {
          creado_at?: string | null
          token?: string
          usado_at?: string | null
        }
        Update: {
          creado_at?: string | null
          token?: string
          usado_at?: string | null
        }
        Relationships: []
      }
      especiales_categorias: {
        Row: {
          ambito: string
          descripcion: string
          nombre: string
          orden: number
          slug: string
          videodb_secret: string | null
        }
        ComputedFields: never
        Insert: {
          ambito: string
          descripcion: string
          nombre: string
          orden?: number
          slug: string
          videodb_secret?: string | null
        }
        Update: {
          ambito?: string
          descripcion?: string
          nombre?: string
          orden?: number
          slug?: string
          videodb_secret?: string | null
        }
        Relationships: []
      }
      especiales_directos: {
        Row: {
          clave: string
          creado_at: string
          estado: string
          familia: string
          iniciado_at: string | null
          nombre: string
          nota: string | null
          rtstream_id: string | null
          terminado_at: string | null
          url: string
          video_respaldo_id: string | null
        }
        ComputedFields: never
        Insert: {
          clave: string
          creado_at?: string
          estado?: string
          familia: string
          iniciado_at?: string | null
          nombre: string
          nota?: string | null
          rtstream_id?: string | null
          terminado_at?: string | null
          url: string
          video_respaldo_id?: string | null
        }
        Update: {
          clave?: string
          creado_at?: string
          estado?: string
          familia?: string
          iniciado_at?: string | null
          nombre?: string
          nota?: string | null
          rtstream_id?: string | null
          terminado_at?: string | null
          url?: string
          video_respaldo_id?: string | null
        }
        Relationships: []
      }
      especiales_gestualidad: {
        Row: {
          clave: string
          creado_at: string | null
          datos: Json | null
          descripcion: string | null
          hora_madrid: string | null
          id: number
          lector: string
          plano: string | null
          quien: string | null
          t_fin: number
          t_inicio: number
          video_id: string
        }
        ComputedFields: never
        Insert: {
          clave: string
          creado_at?: string | null
          datos?: Json | null
          descripcion?: string | null
          hora_madrid?: string | null
          id?: number
          lector: string
          plano?: string | null
          quien?: string | null
          t_fin: number
          t_inicio: number
          video_id: string
        }
        Update: {
          clave?: string
          creado_at?: string | null
          datos?: Json | null
          descripcion?: string | null
          hora_madrid?: string | null
          id?: number
          lector?: string
          plano?: string | null
          quien?: string | null
          t_fin?: number
          t_inicio?: number
          video_id?: string
        }
        Relationships: []
      }
      especiales_notify_log: {
        Row: {
          especial_slug: string
          id: string
          recipients: number
          sent_at: string
          titulo: string | null
          url: string | null
        }
        ComputedFields: never
        Insert: {
          especial_slug: string
          id?: string
          recipients?: number
          sent_at?: string
          titulo?: string | null
          url?: string | null
        }
        Update: {
          especial_slug?: string
          id?: string
          recipients?: number
          sent_at?: string
          titulo?: string | null
          url?: string | null
        }
        Relationships: []
      }
      especiales_ops_token: {
        Row: {
          creado_at: string | null
          id: number
          token: string
        }
        ComputedFields: never
        Insert: {
          creado_at?: string | null
          id?: number
          token?: string
        }
        Update: {
          creado_at?: string | null
          id?: number
          token?: string
        }
        Relationships: []
      }
      especiales_subscribers: {
        Row: {
          confirm_sent_at: string | null
          confirm_token: string
          confirmed_at: string | null
          consent_at: string
          consent_ip: string | null
          consent_text: string | null
          created_at: string
          email: string
          id: string
          source: string | null
          status: string
          unsubscribe_token: string
          unsubscribed_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirm_sent_at?: string | null
          confirm_token?: string
          confirmed_at?: string | null
          consent_at?: string
          consent_ip?: string | null
          consent_text?: string | null
          created_at?: string
          email: string
          id?: string
          source?: string | null
          status?: string
          unsubscribe_token?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Update: {
          confirm_sent_at?: string | null
          confirm_token?: string
          confirmed_at?: string | null
          consent_at?: string
          consent_ip?: string | null
          consent_text?: string | null
          created_at?: string
          email?: string
          id?: string
          source?: string | null
          status?: string
          unsubscribe_token?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      especiales_videodb_cuentas: {
        Row: {
          actualizado_at: string
          collection_id: string
          collection_name: string
          familia: string
          nota: string | null
          secret_name: string
        }
        ComputedFields: never
        Insert: {
          actualizado_at?: string
          collection_id: string
          collection_name: string
          familia: string
          nota?: string | null
          secret_name: string
        }
        Update: {
          actualizado_at?: string
          collection_id?: string
          collection_name?: string
          familia?: string
          nota?: string | null
          secret_name?: string
        }
        Relationships: []
      }
      especiales_videodb_uso: {
        Row: {
          agenda_id: string | null
          collection_id: string
          coste_usd: number | null
          creado_at: string
          detalle: string | null
          especial_slug: string | null
          id: number
          minutos: number | null
          ok: boolean
          operacion: string
          secret_name: string
          video_id: string | null
        }
        ComputedFields: never
        Insert: {
          agenda_id?: string | null
          collection_id: string
          coste_usd?: number | null
          creado_at?: string
          detalle?: string | null
          especial_slug?: string | null
          id?: number
          minutos?: number | null
          ok?: boolean
          operacion: string
          secret_name: string
          video_id?: string | null
        }
        Update: {
          agenda_id?: string | null
          collection_id?: string
          coste_usd?: number | null
          creado_at?: string
          detalle?: string | null
          especial_slug?: string | null
          id?: number
          minutos?: number | null
          ok?: boolean
          operacion?: string
          secret_name?: string
          video_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "especiales_videodb_uso_agenda_id_fkey"
            columns: ["agenda_id"]
            isOneToOne: false
            referencedRelation: "especiales_agenda"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "especiales_videodb_uso_especial_slug_fkey"
            columns: ["especial_slug"]
            isOneToOne: false
            referencedRelation: "especiales"
            referencedColumns: ["slug"]
          },
          {
            foreignKeyName: "especiales_videodb_uso_secret_name_fkey"
            columns: ["secret_name"]
            isOneToOne: false
            referencedRelation: "especiales_videodb_cuentas"
            referencedColumns: ["secret_name"]
          },
        ]
      }
      especiales_visitas: {
        Row: {
          actualizado_at: string
          slug: string
          visitas: number
        }
        ComputedFields: never
        Insert: {
          actualizado_at?: string
          slug: string
          visitas?: number
        }
        Update: {
          actualizado_at?: string
          slug?: string
          visitas?: number
        }
        Relationships: []
      }
      evaluation: {
        Row: {
          composite_chatgpt: number | null
          composite_cosine_weighted: string | null
          composite_delta_abs: number | null
          composite_delta_pct: number | null
          composite_perplexity: number | null
          composite_winner: string | null
          created_at: string
          ejemplo_simulado: boolean
          id: string
          metrics_won_chatgpt: number | null
          metrics_won_perplexity: number | null
          metrics_won_ties: number | null
          period_from: string | null
          period_to: string | null
          raw: Json | null
          similarity_note: string | null
          target_name: string
          target_type: string
          ticker: string | null
          tz: string | null
        }
        ComputedFields: never
        Insert: {
          composite_chatgpt?: number | null
          composite_cosine_weighted?: string | null
          composite_delta_abs?: number | null
          composite_delta_pct?: number | null
          composite_perplexity?: number | null
          composite_winner?: string | null
          created_at?: string
          ejemplo_simulado: boolean
          id?: string
          metrics_won_chatgpt?: number | null
          metrics_won_perplexity?: number | null
          metrics_won_ties?: number | null
          period_from?: string | null
          period_to?: string | null
          raw?: Json | null
          similarity_note?: string | null
          target_name: string
          target_type: string
          ticker?: string | null
          tz?: string | null
        }
        Update: {
          composite_chatgpt?: number | null
          composite_cosine_weighted?: string | null
          composite_delta_abs?: number | null
          composite_delta_pct?: number | null
          composite_perplexity?: number | null
          composite_winner?: string | null
          created_at?: string
          ejemplo_simulado?: boolean
          id?: string
          metrics_won_chatgpt?: number | null
          metrics_won_perplexity?: number | null
          metrics_won_ties?: number | null
          period_from?: string | null
          period_to?: string | null
          raw?: Json | null
          similarity_note?: string | null
          target_name?: string
          target_type?: string
          ticker?: string | null
          tz?: string | null
        }
        Relationships: []
      }
      executive_notes: {
        Row: {
          evaluation_id: string
          id: number
          note: string
          position: number
        }
        ComputedFields: never
        Insert: {
          evaluation_id: string
          id?: number
          note: string
          position: number
        }
        Update: {
          evaluation_id?: string
          id?: number
          note?: string
          position?: number
        }
        Relationships: [
          {
            foreignKeyName: "executive_notes_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "evaluation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "executive_notes_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "v_evaluation_composite"
            referencedColumns: ["id"]
          },
        ]
      }
      interested_leads: {
        Row: {
          admin_notes: string | null
          consent_date: string
          contact_consent: boolean
          contacted_at: string | null
          converted_at: string | null
          created_at: string
          email: string
          id: string
          ip_address: string | null
          qualification_score: number | null
          qualification_status: string | null
          source: string
          status: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          consent_date?: string
          contact_consent?: boolean
          contacted_at?: string | null
          converted_at?: string | null
          created_at?: string
          email: string
          id?: string
          ip_address?: string | null
          qualification_score?: number | null
          qualification_status?: string | null
          source?: string
          status?: string
          user_agent?: string | null
        }
        Update: {
          admin_notes?: string | null
          consent_date?: string
          contact_consent?: boolean
          contacted_at?: string | null
          converted_at?: string | null
          created_at?: string
          email?: string
          id?: string
          ip_address?: string | null
          qualification_score?: number | null
          qualification_status?: string | null
          source?: string
          status?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      invoices: {
        Row: {
          company_id: string
          created_at: string | null
          due_date: string | null
          id: string
          invoice_date: string
          invoice_number: string
          line_items: Json | null
          notes: string | null
          paid_at: string | null
          pdf_url: string | null
          status: string | null
          subtotal: number
          tax_amount: number
          tax_rate: number | null
          total_amount: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string | null
          due_date?: string | null
          id?: string
          invoice_date: string
          invoice_number: string
          line_items?: Json | null
          notes?: string | null
          paid_at?: string | null
          pdf_url?: string | null
          status?: string | null
          subtotal: number
          tax_amount: number
          tax_rate?: number | null
          total_amount: number
          updated_at?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string | null
          due_date?: string | null
          id?: string
          invoice_date?: string
          invoice_number?: string
          line_items?: Json | null
          notes?: string | null
          paid_at?: string | null
          pdf_url?: string | null
          status?: string | null
          subtotal?: number
          tax_amount?: number
          tax_rate?: number | null
          total_amount?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "client_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      issuer_factsheet: {
        Row: {
          accionista_ref: string | null
          ceo: string | null
          corp_domains: string[] | null
          fuentes: Json | null
          ingresos_ult_ejercicio: string | null
          notas: string | null
          presidente: string | null
          sede: string | null
          temas_activos: string[] | null
          ticker: string
          ult_resultado_publicado: string | null
          updated_at: string
          whitelist: Json | null
        }
        ComputedFields: never
        Insert: {
          accionista_ref?: string | null
          ceo?: string | null
          corp_domains?: string[] | null
          fuentes?: Json | null
          ingresos_ult_ejercicio?: string | null
          notas?: string | null
          presidente?: string | null
          sede?: string | null
          temas_activos?: string[] | null
          ticker: string
          ult_resultado_publicado?: string | null
          updated_at?: string
          whitelist?: Json | null
        }
        Update: {
          accionista_ref?: string | null
          ceo?: string | null
          corp_domains?: string[] | null
          fuentes?: Json | null
          ingresos_ult_ejercicio?: string | null
          notas?: string | null
          presidente?: string | null
          sede?: string | null
          temas_activos?: string[] | null
          ticker?: string
          ult_resultado_publicado?: string | null
          updated_at?: string
          whitelist?: Json | null
        }
        Relationships: []
      }
      lead_qualification_responses: {
        Row: {
          additional_notes: string | null
          companies_interested: string[] | null
          contactability_score: number | null
          created_at: string | null
          email_domain: string | null
          form_sent_at: string | null
          id: string
          is_corporate_email: boolean | null
          lead_id: string
          role_type: string | null
          sectors_interested: string[] | null
          submitted_at: string | null
          token: string
          token_expires_at: string
        }
        ComputedFields: never
        Insert: {
          additional_notes?: string | null
          companies_interested?: string[] | null
          contactability_score?: number | null
          created_at?: string | null
          email_domain?: string | null
          form_sent_at?: string | null
          id?: string
          is_corporate_email?: boolean | null
          lead_id: string
          role_type?: string | null
          sectors_interested?: string[] | null
          submitted_at?: string | null
          token: string
          token_expires_at: string
        }
        Update: {
          additional_notes?: string | null
          companies_interested?: string[] | null
          contactability_score?: number | null
          created_at?: string | null
          email_domain?: string | null
          form_sent_at?: string | null
          id?: string
          is_corporate_email?: boolean | null
          lead_id?: string
          role_type?: string | null
          sectors_interested?: string[] | null
          submitted_at?: string | null
          token?: string
          token_expires_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_qualification_responses_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "interested_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_campaigns: {
        Row: {
          content_template: string
          created_at: string
          description: string | null
          end_date: string | null
          id: string
          is_active: boolean | null
          name: string
          notification_type: string
          priority: string | null
          start_date: string | null
          target_personas: string[] | null
          title_template: string
          total_clicked: number | null
          total_read: number | null
          total_sent: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content_template: string
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          notification_type: string
          priority?: string | null
          start_date?: string | null
          target_personas?: string[] | null
          title_template: string
          total_clicked?: number | null
          total_read?: number | null
          total_sent?: number | null
          updated_at?: string
        }
        Update: {
          content_template?: string
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          notification_type?: string
          priority?: string | null
          start_date?: string | null
          target_personas?: string[] | null
          title_template?: string
          total_clicked?: number | null
          total_read?: number | null
          total_sent?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      meta_weight_scheme: {
        Row: {
          CEM: number
          CXM: number
          DCM: number
          DRM: number
          evaluation_id: string
          GAM: number
          NVM: number
          RMM: number
          SIM: number
          total: number
        }
        ComputedFields: never
        Insert: {
          CEM: number
          CXM: number
          DCM: number
          DRM: number
          evaluation_id: string
          GAM: number
          NVM: number
          RMM: number
          SIM: number
          total: number
        }
        Update: {
          CEM?: number
          CXM?: number
          DCM?: number
          DRM?: number
          evaluation_id?: string
          GAM?: number
          NVM?: number
          RMM?: number
          SIM?: number
          total?: number
        }
        Relationships: [
          {
            foreignKeyName: "meta_weight_scheme_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: true
            referencedRelation: "evaluation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meta_weight_scheme_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: true
            referencedRelation: "v_evaluation_composite"
            referencedColumns: ["id"]
          },
        ]
      }
      model_health_checks: {
        Row: {
          checked_at: string
          created_at: string
          display_name: string | null
          endpoint: string | null
          error_excerpt: string | null
          http_status: number | null
          id: number
          latency_ms: number | null
          model_string: string | null
          provider: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          created_at?: string
          display_name?: string | null
          endpoint?: string | null
          error_excerpt?: string | null
          http_status?: number | null
          id?: never
          latency_ms?: number | null
          model_string?: string | null
          provider?: string | null
          status?: string | null
        }
        Update: {
          checked_at?: string
          created_at?: string
          display_name?: string | null
          endpoint?: string | null
          error_excerpt?: string | null
          http_status?: number | null
          id?: never
          latency_ms?: number | null
          model_string?: string | null
          provider?: string | null
          status?: string | null
        }
        Relationships: []
      }
      monitor_reputacional_events: {
        Row: {
          categoria_tema: string
          contexto: string
          created_at: string
          cuenta: string | null
          empresa_persona: string
          es_warning: boolean
          fecha: string
          fuentes_clave: Json | null
          id: number
          id_interno: string
          medio_plataforma: string
          nuevo_vs_recurrente: string
          resumen: string
          riesgo_reputacional: string
          tipo_fuente: string
          titular_o_texto: string
          url: string
        }
        ComputedFields: never
        Insert: {
          categoria_tema: string
          contexto: string
          created_at?: string
          cuenta?: string | null
          empresa_persona: string
          es_warning?: boolean
          fecha: string
          fuentes_clave?: Json | null
          id?: number
          id_interno: string
          medio_plataforma: string
          nuevo_vs_recurrente: string
          resumen: string
          riesgo_reputacional: string
          tipo_fuente: string
          titular_o_texto: string
          url: string
        }
        Update: {
          categoria_tema?: string
          contexto?: string
          created_at?: string
          cuenta?: string | null
          empresa_persona?: string
          es_warning?: boolean
          fecha?: string
          fuentes_clave?: Json | null
          id?: number
          id_interno?: string
          medio_plataforma?: string
          nuevo_vs_recurrente?: string
          resumen?: string
          riesgo_reputacional?: string
          tipo_fuente?: string
          titular_o_texto?: string
          url?: string
        }
        Relationships: []
      }
      mun27_ciudades: {
        Row: {
          activa: boolean | null
          capital: boolean | null
          electores: number | null
          ine: string
          nombre: string
          prov: string | null
          provincia: string | null
          wiki: string | null
          wikidata: string | null
        }
        ComputedFields: never
        Insert: {
          activa?: boolean | null
          capital?: boolean | null
          electores?: number | null
          ine: string
          nombre: string
          prov?: string | null
          provincia?: string | null
          wiki?: string | null
          wikidata?: string | null
        }
        Update: {
          activa?: boolean | null
          capital?: boolean | null
          electores?: number | null
          ine?: string
          nombre?: string
          prov?: string | null
          provincia?: string | null
          wiki?: string | null
          wikidata?: string | null
        }
        Relationships: []
      }
      mun27_entidades: {
        Row: {
          activa: boolean | null
          desde: string | null
          fuente_alta: string | null
          id: number
          ine: string | null
          nombre: string
          partido: string | null
          tipo: string
          wiki: string | null
          wikidata: string | null
        }
        ComputedFields: never
        Insert: {
          activa?: boolean | null
          desde?: string | null
          fuente_alta?: string | null
          id?: number
          ine?: string | null
          nombre: string
          partido?: string | null
          tipo: string
          wiki?: string | null
          wikidata?: string | null
        }
        Update: {
          activa?: boolean | null
          desde?: string | null
          fuente_alta?: string | null
          id?: number
          ine?: string | null
          nombre?: string
          partido?: string | null
          tipo?: string
          wiki?: string | null
          wikidata?: string | null
        }
        Relationships: []
      }
      mun27_feeds: {
        Row: {
          activa: boolean | null
          ambito: string | null
          items_ult: number | null
          medio: string | null
          ultimo_estado: string | null
          ultimo_ok: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean | null
          ambito?: string | null
          items_ult?: number | null
          medio?: string | null
          ultimo_estado?: string | null
          ultimo_ok?: string | null
          url: string
        }
        Update: {
          activa?: boolean | null
          ambito?: string | null
          items_ult?: number | null
          medio?: string | null
          ultimo_estado?: string | null
          ultimo_ok?: string | null
          url?: string
        }
        Relationships: []
      }
      mun27_items: {
        Row: {
          ambito: string | null
          fecha: string | null
          medio: string | null
          resumen: string | null
          titulo: string | null
          ts: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          ambito?: string | null
          fecha?: string | null
          medio?: string | null
          resumen?: string | null
          titulo?: string | null
          ts?: string | null
          url: string
        }
        Update: {
          ambito?: string | null
          fecha?: string | null
          medio?: string | null
          resumen?: string | null
          titulo?: string | null
          ts?: string | null
          url?: string
        }
        Relationships: []
      }
      mun27_proyeccion: {
        Row: {
          clave: string
          fecha: string
          fuente: string
          q10: number | null
          q50: number | null
          q90: number | null
          semana_calculo: string
        }
        ComputedFields: never
        Insert: {
          clave: string
          fecha: string
          fuente: string
          q10?: number | null
          q50?: number | null
          q90?: number | null
          semana_calculo: string
        }
        Update: {
          clave?: string
          fecha?: string
          fuente?: string
          q10?: number | null
          q50?: number | null
          q90?: number | null
          semana_calculo?: string
        }
        Relationships: []
      }
      mun27_runs: {
        Row: {
          id: number
          info: Json | null
          ms: number | null
          n: number | null
          ok: boolean | null
          op: string | null
          ts: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          info?: Json | null
          ms?: number | null
          n?: number | null
          ok?: boolean | null
          op?: string | null
          ts?: string | null
        }
        Update: {
          id?: number
          info?: Json | null
          ms?: number | null
          n?: number | null
          ok?: boolean | null
          op?: string | null
          ts?: string | null
        }
        Relationships: []
      }
      mun27_senal: {
        Row: {
          clave: string
          fecha: string
          fuente: string
          metrica: string
          ts: string | null
          valor: number | null
        }
        ComputedFields: never
        Insert: {
          clave: string
          fecha: string
          fuente: string
          metrica: string
          ts?: string | null
          valor?: number | null
        }
        Update: {
          clave?: string
          fecha?: string
          fuente?: string
          metrica?: string
          ts?: string | null
          valor?: number | null
        }
        Relationships: []
      }
      news_articles: {
        Row: {
          body: string
          canonical_url: string | null
          category: string | null
          chart_data: Json | null
          companies: string[] | null
          created_at: string
          data_highlight: string | null
          headline: string
          id: string
          is_main_story: boolean | null
          keywords: string[] | null
          lead: string
          meta_description: string | null
          og_image_url: string | null
          published_at: string | null
          reading_time_minutes: number | null
          slug: string
          status: string | null
          view_count: number | null
          week_id: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          canonical_url?: string | null
          category?: string | null
          chart_data?: Json | null
          companies?: string[] | null
          created_at?: string
          data_highlight?: string | null
          headline: string
          id?: string
          is_main_story?: boolean | null
          keywords?: string[] | null
          lead: string
          meta_description?: string | null
          og_image_url?: string | null
          published_at?: string | null
          reading_time_minutes?: number | null
          slug: string
          status?: string | null
          view_count?: number | null
          week_id?: string | null
        }
        Update: {
          body?: string
          canonical_url?: string | null
          category?: string | null
          chart_data?: Json | null
          companies?: string[] | null
          created_at?: string
          data_highlight?: string | null
          headline?: string
          id?: string
          is_main_story?: boolean | null
          keywords?: string[] | null
          lead?: string
          meta_description?: string | null
          og_image_url?: string | null
          published_at?: string | null
          reading_time_minutes?: number | null
          slug?: string
          status?: string | null
          view_count?: number | null
          week_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "news_articles_week_id_fkey"
            columns: ["week_id"]
            isOneToOne: false
            referencedRelation: "weekly_news"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_analytics: {
        Row: {
          campaign_id: string | null
          created_at: string
          event_data: Json | null
          event_type: string
          id: string
          notification_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          created_at?: string
          event_data?: Json | null
          event_type: string
          id?: string
          notification_id?: string | null
          user_id: string
        }
        Update: {
          campaign_id?: string | null
          created_at?: string
          event_data?: Json | null
          event_type?: string
          id?: string
          notification_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_analytics_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_analytics_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "user_notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_alerts: {
        Row: {
          context: NonNullable<Json>
          created_at: string
          id: string
          kind: string
          message: string
          resolved_at: string | null
          severity: string
        }
        ComputedFields: never
        Insert: {
          context?: NonNullable<Json>
          created_at?: string
          id?: string
          kind: string
          message: string
          resolved_at?: string | null
          severity?: string
        }
        Update: {
          context?: NonNullable<Json>
          created_at?: string
          id?: string
          kind?: string
          message?: string
          resolved_at?: string | null
          severity?: string
        }
        Relationships: []
      }
      pipeline_health_checks: {
        Row: {
          check_type: string
          checked_at: string | null
          details: Json | null
          id: string
          resolved_at: string | null
          status: string
          sweep_id: string | null
        }
        ComputedFields: never
        Insert: {
          check_type: string
          checked_at?: string | null
          details?: Json | null
          id?: string
          resolved_at?: string | null
          status: string
          sweep_id?: string | null
        }
        Update: {
          check_type?: string
          checked_at?: string | null
          details?: Json | null
          id?: string
          resolved_at?: string | null
          status?: string
          sweep_id?: string | null
        }
        Relationships: []
      }
      pipeline_logs: {
        Row: {
          created_at: string | null
          duration_ms: number | null
          error_message: string | null
          id: string
          metadata: Json | null
          model_name: string | null
          stage: string
          status: string
          sweep_id: string | null
          ticker: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          model_name?: string | null
          stage: string
          status: string
          sweep_id?: string | null
          ticker?: string | null
        }
        Update: {
          created_at?: string | null
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          model_name?: string | null
          stage?: string
          status?: string
          sweep_id?: string | null
          ticker?: string | null
        }
        Relationships: []
      }
      platform_snapshots: {
        Row: {
          changes: NonNullable<Json>
          created_at: string
          detailed_description: string
          id: string
          metrics_at_snapshot: Json | null
          snapshot_date: string
          snapshot_type: string
          summary: string
          tags: string[] | null
          title: string
          version: string
        }
        ComputedFields: never
        Insert: {
          changes?: NonNullable<Json>
          created_at?: string
          detailed_description: string
          id?: string
          metrics_at_snapshot?: Json | null
          snapshot_date?: string
          snapshot_type?: string
          summary: string
          tags?: string[] | null
          title: string
          version: string
        }
        Update: {
          changes?: NonNullable<Json>
          created_at?: string
          detailed_description?: string
          id?: string
          metrics_at_snapshot?: Json | null
          snapshot_date?: string
          snapshot_type?: string
          summary?: string
          tags?: string[] | null
          title?: string
          version?: string
        }
        Relationships: []
      }
      premium_report_actions: {
        Row: {
          accion: string
          client_id: string
          created_at: string
          estado: string
          id: string
          idx: number
          metrica: string | null
          plazo: string | null
          rol: string | null
          valor_al_emitir: number | null
          week_start: string
        }
        ComputedFields: never
        Insert: {
          accion: string
          client_id: string
          created_at?: string
          estado?: string
          id?: string
          idx: number
          metrica?: string | null
          plazo?: string | null
          rol?: string | null
          valor_al_emitir?: number | null
          week_start: string
        }
        Update: {
          accion?: string
          client_id?: string
          created_at?: string
          estado?: string
          id?: string
          idx?: number
          metrica?: string | null
          plazo?: string | null
          rol?: string | null
          valor_al_emitir?: number | null
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "premium_report_actions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "premium_report_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      premium_report_clients: {
        Row: {
          client_name: string
          contact_name: string | null
          created_at: string
          emails: string[] | null
          id: string
          is_active: boolean
          language: string
          notes: string | null
          report_scope: Json | null
          ticker: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_name: string
          contact_name?: string | null
          created_at?: string
          emails?: string[] | null
          id?: string
          is_active?: boolean
          language?: string
          notes?: string | null
          report_scope?: Json | null
          ticker: string
          updated_at?: string
        }
        Update: {
          client_name?: string
          contact_name?: string | null
          created_at?: string
          emails?: string[] | null
          id?: string
          is_active?: boolean
          language?: string
          notes?: string | null
          report_scope?: Json | null
          ticker?: string
          updated_at?: string
        }
        Relationships: []
      }
      premium_report_recipients: {
        Row: {
          client_id: string
          created_at: string
          id: string
          is_active: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          user_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "premium_report_recipients_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "premium_report_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "premium_report_recipients_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      premium_report_sends: {
        Row: {
          client_id: string
          created_at: string
          emails_sent: string[] | null
          error_message: string | null
          id: string
          pdf_path: string | null
          pdf_signed_url: string | null
          status: string
          test_mode: boolean
          ticker: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          emails_sent?: string[] | null
          error_message?: string | null
          id?: string
          pdf_path?: string | null
          pdf_signed_url?: string | null
          status?: string
          test_mode?: boolean
          ticker: string
          week_start: string
        }
        Update: {
          client_id?: string
          created_at?: string
          emails_sent?: string[] | null
          error_message?: string | null
          id?: string
          pdf_path?: string | null
          pdf_signed_url?: string | null
          status?: string
          test_mode?: boolean
          ticker?: string
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "premium_report_sends_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "premium_report_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_analysis_batches: {
        Row: {
          ai_provider: string | null
          analysis_duration_ms: number | null
          analyzed_at: string
          id: string
          notes: string | null
          total_personas_generated: number | null
          total_users_analyzed: number | null
        }
        ComputedFields: never
        Insert: {
          ai_provider?: string | null
          analysis_duration_ms?: number | null
          analyzed_at?: string
          id?: string
          notes?: string | null
          total_personas_generated?: number | null
          total_users_analyzed?: number | null
        }
        Update: {
          ai_provider?: string | null
          analysis_duration_ms?: number | null
          analyzed_at?: string
          id?: string
          notes?: string | null
          total_personas_generated?: number | null
          total_users_analyzed?: number | null
        }
        Relationships: []
      }
      recommendations_tactical: {
        Row: {
          evaluation_id: string
          id: number
          position: number
          recommendation: string
        }
        ComputedFields: never
        Insert: {
          evaluation_id: string
          id?: number
          position: number
          recommendation: string
        }
        Update: {
          evaluation_id?: string
          id?: number
          position?: number
          recommendation?: string
        }
        Relationships: [
          {
            foreignKeyName: "recommendations_tactical_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "evaluation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recommendations_tactical_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "v_evaluation_composite"
            referencedColumns: ["id"]
          },
        ]
      }
      repindex_api_keys: {
        Row: {
          active: boolean
          created_at: string
          id: string
          key_hash: string
          last_used_at: string | null
          name: string
          request_count: number
          scopes: string[]
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          key_hash: string
          last_used_at?: string | null
          name: string
          request_count?: number
          scopes?: string[]
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          key_hash?: string
          last_used_at?: string | null
          name?: string
          request_count?: number
          scopes?: string[]
        }
        Relationships: []
      }
      repindex_root_issuers: {
        Row: {
          cotiza_en_bolsa: boolean
          counter: number
          created_at: string | null
          exclude_terms: NonNullable<Json>
          fase: number | null
          geography: string[]
          ibex_family_category: string | null
          ibex_family_code: string | null
          ibex_status: string
          include_terms: NonNullable<Json>
          issuer_id: string
          issuer_name: string
          languages: string[]
          notes: string | null
          prueba: string | null
          sample_query: string
          sector_category: string | null
          source_hint: string | null
          source_segment_detail: string | null
          status: string | null
          subsector: string | null
          ticker: string
          verified_competitors: Json | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          cotiza_en_bolsa?: boolean
          counter?: number
          created_at?: string | null
          exclude_terms?: NonNullable<Json>
          fase?: number | null
          geography?: string[]
          ibex_family_category?: string | null
          ibex_family_code?: string | null
          ibex_status: string
          include_terms: NonNullable<Json>
          issuer_id: string
          issuer_name: string
          languages?: string[]
          notes?: string | null
          prueba?: string | null
          sample_query: string
          sector_category?: string | null
          source_hint?: string | null
          source_segment_detail?: string | null
          status?: string | null
          subsector?: string | null
          ticker: string
          verified_competitors?: Json | null
          website?: string | null
        }
        Update: {
          cotiza_en_bolsa?: boolean
          counter?: number
          created_at?: string | null
          exclude_terms?: NonNullable<Json>
          fase?: number | null
          geography?: string[]
          ibex_family_category?: string | null
          ibex_family_code?: string | null
          ibex_status?: string
          include_terms?: NonNullable<Json>
          issuer_id?: string
          issuer_name?: string
          languages?: string[]
          notes?: string | null
          prueba?: string | null
          sample_query?: string
          sector_category?: string | null
          source_hint?: string | null
          source_segment_detail?: string | null
          status?: string | null
          subsector?: string | null
          ticker?: string
          verified_competitors?: Json | null
          website?: string | null
        }
        Relationships: []
      }
      repindex_root_issuers_backup_20260503: {
        Row: {
          backup_created_at: string | null
          cotiza_en_bolsa: boolean | null
          counter: number | null
          created_at: string | null
          exclude_terms: Json | null
          fase: number | null
          geography: string[] | null
          ibex_family_category: string | null
          ibex_family_code: string | null
          ibex_status: string | null
          include_terms: Json | null
          issuer_id: string | null
          issuer_name: string | null
          languages: string[] | null
          notes: string | null
          prueba: string | null
          sample_query: string | null
          sector_category: string | null
          source_hint: string | null
          source_segment_detail: string | null
          status: string | null
          subsector: string | null
          ticker: string | null
          verified_competitors: Json | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          backup_created_at?: string | null
          cotiza_en_bolsa?: boolean | null
          counter?: number | null
          created_at?: string | null
          exclude_terms?: Json | null
          fase?: number | null
          geography?: string[] | null
          ibex_family_category?: string | null
          ibex_family_code?: string | null
          ibex_status?: string | null
          include_terms?: Json | null
          issuer_id?: string | null
          issuer_name?: string | null
          languages?: string[] | null
          notes?: string | null
          prueba?: string | null
          sample_query?: string | null
          sector_category?: string | null
          source_hint?: string | null
          source_segment_detail?: string | null
          status?: string | null
          subsector?: string | null
          ticker?: string | null
          verified_competitors?: Json | null
          website?: string | null
        }
        Update: {
          backup_created_at?: string | null
          cotiza_en_bolsa?: boolean | null
          counter?: number | null
          created_at?: string | null
          exclude_terms?: Json | null
          fase?: number | null
          geography?: string[] | null
          ibex_family_category?: string | null
          ibex_family_code?: string | null
          ibex_status?: string | null
          include_terms?: Json | null
          issuer_id?: string | null
          issuer_name?: string | null
          languages?: string[] | null
          notes?: string | null
          prueba?: string | null
          sample_query?: string | null
          sector_category?: string | null
          source_hint?: string | null
          source_segment_detail?: string | null
          status?: string | null
          subsector?: string | null
          ticker?: string | null
          verified_competitors?: Json | null
          website?: string | null
        }
        Relationships: []
      }
      repindex_root_issuers_backup_20260504: {
        Row: {
          backup_taken_at: string | null
          cotiza_en_bolsa: boolean | null
          counter: number | null
          created_at: string | null
          exclude_terms: Json | null
          fase: number | null
          geography: string[] | null
          ibex_family_category: string | null
          ibex_family_code: string | null
          ibex_status: string | null
          include_terms: Json | null
          issuer_id: string | null
          issuer_name: string | null
          languages: string[] | null
          notes: string | null
          prueba: string | null
          sample_query: string | null
          sector_category: string | null
          source_hint: string | null
          source_segment_detail: string | null
          status: string | null
          subsector: string | null
          ticker: string | null
          verified_competitors: Json | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          backup_taken_at?: string | null
          cotiza_en_bolsa?: boolean | null
          counter?: number | null
          created_at?: string | null
          exclude_terms?: Json | null
          fase?: number | null
          geography?: string[] | null
          ibex_family_category?: string | null
          ibex_family_code?: string | null
          ibex_status?: string | null
          include_terms?: Json | null
          issuer_id?: string | null
          issuer_name?: string | null
          languages?: string[] | null
          notes?: string | null
          prueba?: string | null
          sample_query?: string | null
          sector_category?: string | null
          source_hint?: string | null
          source_segment_detail?: string | null
          status?: string | null
          subsector?: string | null
          ticker?: string | null
          verified_competitors?: Json | null
          website?: string | null
        }
        Update: {
          backup_taken_at?: string | null
          cotiza_en_bolsa?: boolean | null
          counter?: number | null
          created_at?: string | null
          exclude_terms?: Json | null
          fase?: number | null
          geography?: string[] | null
          ibex_family_category?: string | null
          ibex_family_code?: string | null
          ibex_status?: string | null
          include_terms?: Json | null
          issuer_id?: string | null
          issuer_name?: string | null
          languages?: string[] | null
          notes?: string | null
          prueba?: string | null
          sample_query?: string | null
          sector_category?: string | null
          source_hint?: string | null
          source_segment_detail?: string | null
          status?: string | null
          subsector?: string | null
          ticker?: string | null
          verified_competitors?: Json | null
          website?: string | null
        }
        Relationships: []
      }
      repindex_subsector_taxonomy: {
        Row: {
          created_at: string
          description: string | null
          sector_category: string
          subsector: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          sector_category: string
          subsector: string
        }
        Update: {
          created_at?: string
          description?: string | null
          sector_category?: string
          subsector?: string
        }
        Relationships: []
      }
      rix_calib_gpt61: {
        Row: {
          cotiza: boolean | null
          created_at: string
          g5_cem: number | null
          g5_cxm: number | null
          g5_dcm: number | null
          g5_drm: number | null
          g5_gam: number | null
          g5_nvm: number | null
          g5_rix: number | null
          g5_rmm: number | null
          g5_sim: number | null
          g6_at: string | null
          g6_cem: number | null
          g6_cxm: number | null
          g6_dcm: number | null
          g6_drm: number | null
          g6_error: string | null
          g6_gam: number | null
          g6_nvm: number | null
          g6_rix: number | null
          g6_rmm: number | null
          g6_sim: number | null
          model_name: string | null
          record_id: string
          sector: string | null
          ticker: string | null
        }
        ComputedFields: never
        Insert: {
          cotiza?: boolean | null
          created_at?: string
          g5_cem?: number | null
          g5_cxm?: number | null
          g5_dcm?: number | null
          g5_drm?: number | null
          g5_gam?: number | null
          g5_nvm?: number | null
          g5_rix?: number | null
          g5_rmm?: number | null
          g5_sim?: number | null
          g6_at?: string | null
          g6_cem?: number | null
          g6_cxm?: number | null
          g6_dcm?: number | null
          g6_drm?: number | null
          g6_error?: string | null
          g6_gam?: number | null
          g6_nvm?: number | null
          g6_rix?: number | null
          g6_rmm?: number | null
          g6_sim?: number | null
          model_name?: string | null
          record_id: string
          sector?: string | null
          ticker?: string | null
        }
        Update: {
          cotiza?: boolean | null
          created_at?: string
          g5_cem?: number | null
          g5_cxm?: number | null
          g5_dcm?: number | null
          g5_drm?: number | null
          g5_gam?: number | null
          g5_nvm?: number | null
          g5_rix?: number | null
          g5_rmm?: number | null
          g5_sim?: number | null
          g6_at?: string | null
          g6_cem?: number | null
          g6_cxm?: number | null
          g6_dcm?: number | null
          g6_drm?: number | null
          g6_error?: string | null
          g6_gam?: number | null
          g6_nvm?: number | null
          g6_rix?: number | null
          g6_rmm?: number | null
          g6_sim?: number | null
          model_name?: string | null
          record_id?: string
          sector?: string | null
          ticker?: string | null
        }
        Relationships: []
      }
      rix_calib_variants: {
        Row: {
          cem: number | null
          created_at: string
          cxm: number | null
          dcm: number | null
          drm: number | null
          g6_error: string | null
          gam: number | null
          nvm: number | null
          record_id: string
          rix: number | null
          rmm: number | null
          sim: number | null
          variant: string
        }
        ComputedFields: never
        Insert: {
          cem?: number | null
          created_at?: string
          cxm?: number | null
          dcm?: number | null
          drm?: number | null
          g6_error?: string | null
          gam?: number | null
          nvm?: number | null
          record_id: string
          rix?: number | null
          rmm?: number | null
          sim?: number | null
          variant: string
        }
        Update: {
          cem?: number | null
          created_at?: string
          cxm?: number | null
          dcm?: number | null
          drm?: number | null
          g6_error?: string | null
          gam?: number | null
          nvm?: number | null
          record_id?: string
          rix?: number | null
          rmm?: number | null
          sim?: number | null
          variant?: string
        }
        Relationships: []
      }
      rix_claim_checks: {
        Row: {
          accion: string | null
          cita: string | null
          claim: string
          claim_type: string | null
          created_at: string
          evidencia_extracto: string | null
          evidencia_url: string | null
          gravedad: string | null
          id: string
          model: string
          sujeto: string | null
          ticker: string
          url_citada: string | null
          url_estado: string | null
          verdict: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          accion?: string | null
          cita?: string | null
          claim: string
          claim_type?: string | null
          created_at?: string
          evidencia_extracto?: string | null
          evidencia_url?: string | null
          gravedad?: string | null
          id?: string
          model: string
          sujeto?: string | null
          ticker: string
          url_citada?: string | null
          url_estado?: string | null
          verdict: string
          week_start: string
        }
        Update: {
          accion?: string | null
          cita?: string | null
          claim?: string
          claim_type?: string | null
          created_at?: string
          evidencia_extracto?: string | null
          evidencia_url?: string | null
          gravedad?: string | null
          id?: string
          model?: string
          sujeto?: string | null
          ticker?: string
          url_citada?: string | null
          url_estado?: string | null
          verdict?: string
          week_start?: string
        }
        Relationships: []
      }
      rix_composite_scores: {
        Row: {
          company_name: string
          consensus_level: string
          created_at: string
          ic_score: number
          id: string
          individual_scores: NonNullable<Json>
          models_count: number
          rixc_score: number
          sigma_intermodelo: number
          ticker: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          company_name: string
          consensus_level: string
          created_at?: string
          ic_score: number
          id?: string
          individual_scores?: NonNullable<Json>
          models_count: number
          rixc_score: number
          sigma_intermodelo: number
          ticker: string
          week_start: string
        }
        Update: {
          company_name?: string
          consensus_level?: string
          created_at?: string
          ic_score?: number
          id?: string
          individual_scores?: NonNullable<Json>
          models_count?: number
          rixc_score?: number
          sigma_intermodelo?: number
          ticker?: string
          week_start?: string
        }
        Relationships: []
      }
      rix_consenso_runs: {
        Row: {
          created_at: string | null
          payload: NonNullable<Json>
          ticker: string
          week: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          payload: NonNullable<Json>
          ticker: string
          week: string
        }
        Update: {
          created_at?: string | null
          payload?: NonNullable<Json>
          ticker?: string
          week?: string
        }
        Relationships: []
      }
      rix_consensus_relato: {
        Row: {
          aisladas: Json | null
          created_at: string | null
          fiel: Json | null
          id: string
          n_afirmaciones: number | null
          por_modelo: Json | null
          ticker: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          aisladas?: Json | null
          created_at?: string | null
          fiel?: Json | null
          id?: string
          n_afirmaciones?: number | null
          por_modelo?: Json | null
          ticker: string
          week_start: string
        }
        Update: {
          aisladas?: Json | null
          created_at?: string | null
          fiel?: Json | null
          id?: string
          n_afirmaciones?: number | null
          por_modelo?: Json | null
          ticker?: string
          week_start?: string
        }
        Relationships: []
      }
      rix_consensus_weekly: {
        Row: {
          computed_at: string
          consenso: number | null
          dispersion: number | null
          distinct_themes: number | null
          level: string | null
          payload: NonNullable<Json>
          source: string | null
          ticker: string
          week: string
        }
        ComputedFields: never
        Insert: {
          computed_at?: string
          consenso?: number | null
          dispersion?: number | null
          distinct_themes?: number | null
          level?: string | null
          payload: NonNullable<Json>
          source?: string | null
          ticker: string
          week: string
        }
        Update: {
          computed_at?: string
          consenso?: number | null
          dispersion?: number | null
          distinct_themes?: number | null
          level?: string | null
          payload?: NonNullable<Json>
          source?: string | null
          ticker?: string
          week?: string
        }
        Relationships: []
      }
      rix_methodology_checks: {
        Row: {
          checked_at: string
          id: number
          missing: NonNullable<Json>
          note: string | null
          ok: boolean
          version: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          id?: never
          missing?: NonNullable<Json>
          note?: string | null
          ok: boolean
          version: string
        }
        Update: {
          checked_at?: string
          id?: never
          missing?: NonNullable<Json>
          note?: string | null
          ok?: boolean
          version?: string
        }
        Relationships: []
      }
      rix_methodology_lock: {
        Row: {
          canonical_string: string
          component: string
          fn_slug: string | null
          id: number
          locked: boolean
          locked_at: string
          must_be_present: boolean
          note: string | null
          version: string
        }
        ComputedFields: never
        Insert: {
          canonical_string: string
          component: string
          fn_slug?: string | null
          id?: never
          locked?: boolean
          locked_at?: string
          must_be_present?: boolean
          note?: string | null
          version: string
        }
        Update: {
          canonical_string?: string
          component?: string
          fn_slug?: string | null
          id?: never
          locked?: boolean
          locked_at?: string
          must_be_present?: boolean
          note?: string | null
          version?: string
        }
        Relationships: []
      }
      rix_narrative_checks: {
        Row: {
          claim: string | null
          created_at: string | null
          evidencia_extracto: string | null
          evidencia_url: string | null
          fuente_tipo: string | null
          id: string
          model: string | null
          ticker: string
          verdict: string | null
          week_start: string
        }
        ComputedFields: never
        Insert: {
          claim?: string | null
          created_at?: string | null
          evidencia_extracto?: string | null
          evidencia_url?: string | null
          fuente_tipo?: string | null
          id?: string
          model?: string | null
          ticker: string
          verdict?: string | null
          week_start: string
        }
        Update: {
          claim?: string | null
          created_at?: string | null
          evidencia_extracto?: string | null
          evidencia_url?: string | null
          fuente_tipo?: string | null
          id?: string
          model?: string | null
          ticker?: string
          verdict?: string | null
          week_start?: string
        }
        Relationships: []
      }
      rix_reports: {
        Row: {
          created_at: string
          custom_name: string | null
          filters: NonNullable<Json>
          id: string
          question: string
          session_id: string
          summary: Json | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          custom_name?: string | null
          filters: NonNullable<Json>
          id?: string
          question: string
          session_id: string
          summary?: Json | null
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          custom_name?: string | null
          filters?: NonNullable<Json>
          id?: string
          question?: string
          session_id?: string
          summary?: Json | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      rix_runs: {
        Row: {
          "01_run_id": string
          "02_model_name": string | null
          "03_target_name": string | null
          "04_target_type": string | null
          "05_ticker": string | null
          "06_period_from": string | null
          "07_period_to": string | null
          "08_tz": string | null
          "09_rix_score": number | null
          "10_resumen": string | null
          "11_puntos_clave": Json | null
          "12_palabras": number | null
          "13_num_fechas": number | null
          "14_num_citas": number | null
          "15_temporal_alignment": number | null
          "16_citation_density": number | null
          "17_flags": Json | null
          "18_subscores": Json | null
          "19_weights": Json | null
          "20_res_gpt_bruto": string | null
          "21_res_perplex_bruto": string | null
          "22_explicacion": string | null
          "22_res_gemini_bruto": string | null
          "23_nvm_score": number | null
          "23_res_deepseek_bruto": string | null
          "24_nvm_peso": number | null
          "25_explicaciones_detalladas": Json | null
          "25_nvm_categoria": string | null
          "26_drm_score": number | null
          "27_drm_peso": number | null
          "28_drm_categoria": string | null
          "29_sim_score": number | null
          "30_sim_peso": number | null
          "31_sim_categoria": string | null
          "32_rmm_score": number | null
          "33_rmm_peso": number | null
          "34_rmm_categoria": string | null
          "35_cem_score": number | null
          "36_cem_peso": number | null
          "37_cem_categoria": string | null
          "38_gam_score": number | null
          "39_gam_peso": number | null
          "40_gam_categoria": string | null
          "41_dcm_score": number | null
          "42_dcm_peso": number | null
          "43_dcm_categoria": string | null
          "44_cxm_score": number | null
          "45_cxm_peso": number | null
          "46_cxm_categoria": string | null
          "47_fase": string | null
          "48_precio_accion": string | null
          "49_reputacion_vs_precio": string | null
          "50_precio_accion_interanual": string | null
          "51_rix_score_adjusted": number | null
          "52_cxm_excluded": boolean | null
          "59_precio_minimo_52_semanas": string | null
          batch_execution_date: string
          created_at: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          "01_run_id"?: string
          "02_model_name"?: string | null
          "03_target_name"?: string | null
          "04_target_type"?: string | null
          "05_ticker"?: string | null
          "06_period_from"?: string | null
          "07_period_to"?: string | null
          "08_tz"?: string | null
          "09_rix_score"?: number | null
          "10_resumen"?: string | null
          "11_puntos_clave"?: Json | null
          "12_palabras"?: number | null
          "13_num_fechas"?: number | null
          "14_num_citas"?: number | null
          "15_temporal_alignment"?: number | null
          "16_citation_density"?: number | null
          "17_flags"?: Json | null
          "18_subscores"?: Json | null
          "19_weights"?: Json | null
          "20_res_gpt_bruto"?: string | null
          "21_res_perplex_bruto"?: string | null
          "22_explicacion"?: string | null
          "22_res_gemini_bruto"?: string | null
          "23_nvm_score"?: number | null
          "23_res_deepseek_bruto"?: string | null
          "24_nvm_peso"?: number | null
          "25_explicaciones_detalladas"?: Json | null
          "25_nvm_categoria"?: string | null
          "26_drm_score"?: number | null
          "27_drm_peso"?: number | null
          "28_drm_categoria"?: string | null
          "29_sim_score"?: number | null
          "30_sim_peso"?: number | null
          "31_sim_categoria"?: string | null
          "32_rmm_score"?: number | null
          "33_rmm_peso"?: number | null
          "34_rmm_categoria"?: string | null
          "35_cem_score"?: number | null
          "36_cem_peso"?: number | null
          "37_cem_categoria"?: string | null
          "38_gam_score"?: number | null
          "39_gam_peso"?: number | null
          "40_gam_categoria"?: string | null
          "41_dcm_score"?: number | null
          "42_dcm_peso"?: number | null
          "43_dcm_categoria"?: string | null
          "44_cxm_score"?: number | null
          "45_cxm_peso"?: number | null
          "46_cxm_categoria"?: string | null
          "47_fase"?: string | null
          "48_precio_accion"?: string | null
          "49_reputacion_vs_precio"?: string | null
          "50_precio_accion_interanual"?: string | null
          "51_rix_score_adjusted"?: number | null
          "52_cxm_excluded"?: boolean | null
          "59_precio_minimo_52_semanas"?: string | null
          batch_execution_date?: string
          created_at?: string
          id?: string
          updated_at?: string
        }
        Update: {
          "01_run_id"?: string
          "02_model_name"?: string | null
          "03_target_name"?: string | null
          "04_target_type"?: string | null
          "05_ticker"?: string | null
          "06_period_from"?: string | null
          "07_period_to"?: string | null
          "08_tz"?: string | null
          "09_rix_score"?: number | null
          "10_resumen"?: string | null
          "11_puntos_clave"?: Json | null
          "12_palabras"?: number | null
          "13_num_fechas"?: number | null
          "14_num_citas"?: number | null
          "15_temporal_alignment"?: number | null
          "16_citation_density"?: number | null
          "17_flags"?: Json | null
          "18_subscores"?: Json | null
          "19_weights"?: Json | null
          "20_res_gpt_bruto"?: string | null
          "21_res_perplex_bruto"?: string | null
          "22_explicacion"?: string | null
          "22_res_gemini_bruto"?: string | null
          "23_nvm_score"?: number | null
          "23_res_deepseek_bruto"?: string | null
          "24_nvm_peso"?: number | null
          "25_explicaciones_detalladas"?: Json | null
          "25_nvm_categoria"?: string | null
          "26_drm_score"?: number | null
          "27_drm_peso"?: number | null
          "28_drm_categoria"?: string | null
          "29_sim_score"?: number | null
          "30_sim_peso"?: number | null
          "31_sim_categoria"?: string | null
          "32_rmm_score"?: number | null
          "33_rmm_peso"?: number | null
          "34_rmm_categoria"?: string | null
          "35_cem_score"?: number | null
          "36_cem_peso"?: number | null
          "37_cem_categoria"?: string | null
          "38_gam_score"?: number | null
          "39_gam_peso"?: number | null
          "40_gam_categoria"?: string | null
          "41_dcm_score"?: number | null
          "42_dcm_peso"?: number | null
          "43_dcm_categoria"?: string | null
          "44_cxm_score"?: number | null
          "45_cxm_peso"?: number | null
          "46_cxm_categoria"?: string | null
          "47_fase"?: string | null
          "48_precio_accion"?: string | null
          "49_reputacion_vs_precio"?: string | null
          "50_precio_accion_interanual"?: string | null
          "51_rix_score_adjusted"?: number | null
          "52_cxm_excluded"?: boolean | null
          "59_precio_minimo_52_semanas"?: string | null
          batch_execution_date?: string
          created_at?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      rix_runs_ampliada: {
        Row: {
          "01_run_id": string
          "02_model_name": string | null
          "03_target_name": string | null
          "04_target_type": string | null
          "05_ticker": string | null
          "06_period_from": string | null
          "07_period_to": string | null
          "08_tz": string | null
          "09_rix_score": number | null
          "10_resumen": string | null
          "11_puntos_clave": Json | null
          "12_palabras": number | null
          "13_num_fechas": number | null
          "14_num_citas": number | null
          "15_temporal_alignment": number | null
          "16_citation_density": number | null
          "17_flags": Json | null
          "18_subscores": Json | null
          "19_weights": Json | null
          "20_res_gpt_bruto": string | null
          "21_res_perplex_bruto": string | null
          "22_explicacion": string | null
          "22_res_gemini_bruto": string | null
          "23_nvm_score": number | null
          "23_res_deepseek_bruto": string | null
          "24_nvm_peso": number | null
          "25_explicaciones_detalladas": Json | null
          "25_nvm_categoria": string | null
          "26_drm_score": number | null
          "27_drm_peso": number | null
          "28_drm_categoria": string | null
          "29_sim_score": number | null
          "30_sim_peso": number | null
          "31_sim_categoria": string | null
          "32_rmm_score": number | null
          "33_rmm_peso": number | null
          "34_rmm_categoria": string | null
          "35_cem_score": number | null
          "36_cem_peso": number | null
          "37_cem_categoria": string | null
          "38_gam_score": number | null
          "39_gam_peso": number | null
          "40_gam_categoria": string | null
          "41_dcm_score": number | null
          "42_dcm_peso": number | null
          "43_dcm_categoria": string | null
          "44_cxm_score": number | null
          "45_cxm_peso": number | null
          "46_cxm_categoria": string | null
          "47_fase": string | null
          "48_precio_accion": string | null
          "49_reputacion_vs_precio": string | null
          "50_precio_accion_interanual": string | null
          "51_rix_score_adjusted": number | null
          "52_cxm_excluded": boolean | null
          "59_precio_minimo_52_semanas": string | null
          batch_execution_date: string
          created_at: string
          id: string
          respuesta_bruto_claude: string | null
          respuesta_bruto_grok: string | null
          respuesta_bruto_qwen: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          "01_run_id"?: string
          "02_model_name"?: string | null
          "03_target_name"?: string | null
          "04_target_type"?: string | null
          "05_ticker"?: string | null
          "06_period_from"?: string | null
          "07_period_to"?: string | null
          "08_tz"?: string | null
          "09_rix_score"?: number | null
          "10_resumen"?: string | null
          "11_puntos_clave"?: Json | null
          "12_palabras"?: number | null
          "13_num_fechas"?: number | null
          "14_num_citas"?: number | null
          "15_temporal_alignment"?: number | null
          "16_citation_density"?: number | null
          "17_flags"?: Json | null
          "18_subscores"?: Json | null
          "19_weights"?: Json | null
          "20_res_gpt_bruto"?: string | null
          "21_res_perplex_bruto"?: string | null
          "22_explicacion"?: string | null
          "22_res_gemini_bruto"?: string | null
          "23_nvm_score"?: number | null
          "23_res_deepseek_bruto"?: string | null
          "24_nvm_peso"?: number | null
          "25_explicaciones_detalladas"?: Json | null
          "25_nvm_categoria"?: string | null
          "26_drm_score"?: number | null
          "27_drm_peso"?: number | null
          "28_drm_categoria"?: string | null
          "29_sim_score"?: number | null
          "30_sim_peso"?: number | null
          "31_sim_categoria"?: string | null
          "32_rmm_score"?: number | null
          "33_rmm_peso"?: number | null
          "34_rmm_categoria"?: string | null
          "35_cem_score"?: number | null
          "36_cem_peso"?: number | null
          "37_cem_categoria"?: string | null
          "38_gam_score"?: number | null
          "39_gam_peso"?: number | null
          "40_gam_categoria"?: string | null
          "41_dcm_score"?: number | null
          "42_dcm_peso"?: number | null
          "43_dcm_categoria"?: string | null
          "44_cxm_score"?: number | null
          "45_cxm_peso"?: number | null
          "46_cxm_categoria"?: string | null
          "47_fase"?: string | null
          "48_precio_accion"?: string | null
          "49_reputacion_vs_precio"?: string | null
          "50_precio_accion_interanual"?: string | null
          "51_rix_score_adjusted"?: number | null
          "52_cxm_excluded"?: boolean | null
          "59_precio_minimo_52_semanas"?: string | null
          batch_execution_date?: string
          created_at?: string
          id?: string
          respuesta_bruto_claude?: string | null
          respuesta_bruto_grok?: string | null
          respuesta_bruto_qwen?: string | null
          updated_at?: string
        }
        Update: {
          "01_run_id"?: string
          "02_model_name"?: string | null
          "03_target_name"?: string | null
          "04_target_type"?: string | null
          "05_ticker"?: string | null
          "06_period_from"?: string | null
          "07_period_to"?: string | null
          "08_tz"?: string | null
          "09_rix_score"?: number | null
          "10_resumen"?: string | null
          "11_puntos_clave"?: Json | null
          "12_palabras"?: number | null
          "13_num_fechas"?: number | null
          "14_num_citas"?: number | null
          "15_temporal_alignment"?: number | null
          "16_citation_density"?: number | null
          "17_flags"?: Json | null
          "18_subscores"?: Json | null
          "19_weights"?: Json | null
          "20_res_gpt_bruto"?: string | null
          "21_res_perplex_bruto"?: string | null
          "22_explicacion"?: string | null
          "22_res_gemini_bruto"?: string | null
          "23_nvm_score"?: number | null
          "23_res_deepseek_bruto"?: string | null
          "24_nvm_peso"?: number | null
          "25_explicaciones_detalladas"?: Json | null
          "25_nvm_categoria"?: string | null
          "26_drm_score"?: number | null
          "27_drm_peso"?: number | null
          "28_drm_categoria"?: string | null
          "29_sim_score"?: number | null
          "30_sim_peso"?: number | null
          "31_sim_categoria"?: string | null
          "32_rmm_score"?: number | null
          "33_rmm_peso"?: number | null
          "34_rmm_categoria"?: string | null
          "35_cem_score"?: number | null
          "36_cem_peso"?: number | null
          "37_cem_categoria"?: string | null
          "38_gam_score"?: number | null
          "39_gam_peso"?: number | null
          "40_gam_categoria"?: string | null
          "41_dcm_score"?: number | null
          "42_dcm_peso"?: number | null
          "43_dcm_categoria"?: string | null
          "44_cxm_score"?: number | null
          "45_cxm_peso"?: number | null
          "46_cxm_categoria"?: string | null
          "47_fase"?: string | null
          "48_precio_accion"?: string | null
          "49_reputacion_vs_precio"?: string | null
          "50_precio_accion_interanual"?: string | null
          "51_rix_score_adjusted"?: number | null
          "52_cxm_excluded"?: boolean | null
          "59_precio_minimo_52_semanas"?: string | null
          batch_execution_date?: string
          created_at?: string
          id?: string
          respuesta_bruto_claude?: string | null
          respuesta_bruto_grok?: string | null
          respuesta_bruto_qwen?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      rix_runs_duplicates_audit: {
        Row: {
          batch_execution_date: string | null
          created_at: string | null
          deleted_at: string | null
          id: string
          model_name: string | null
          reason: string | null
          rix_score: number | null
          row_number: number | null
          target_name: string | null
          ticker: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          batch_execution_date?: string | null
          created_at?: string | null
          deleted_at?: string | null
          id: string
          model_name?: string | null
          reason?: string | null
          rix_score?: number | null
          row_number?: number | null
          target_name?: string | null
          ticker?: string | null
          updated_at?: string | null
        }
        Update: {
          batch_execution_date?: string | null
          created_at?: string | null
          deleted_at?: string | null
          id?: string
          model_name?: string | null
          reason?: string | null
          rix_score?: number | null
          row_number?: number | null
          target_name?: string | null
          ticker?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      rix_runs_v2: {
        Row: {
          "01_run_id": string
          "02_model_name": string | null
          "03_target_name": string | null
          "04_target_type": string | null
          "05_ticker": string | null
          "06_period_from": string | null
          "07_period_to": string | null
          "08_tz": string | null
          "09_rix_score": number | null
          "10_resumen": string | null
          "11_puntos_clave": Json | null
          "12_palabras": number | null
          "13_num_fechas": number | null
          "14_num_citas": number | null
          "15_temporal_alignment": number | null
          "16_citation_density": number | null
          "17_flags": Json | null
          "18_subscores": Json | null
          "19_weights": Json | null
          "20_res_gpt_bruto": string | null
          "21_res_perplex_bruto": string | null
          "22_explicacion": string | null
          "22_res_gemini_bruto": string | null
          "23_nvm_score": number | null
          "23_res_deepseek_bruto": string | null
          "24_nvm_peso": number | null
          "25_explicaciones_detalladas": Json | null
          "25_nvm_categoria": string | null
          "26_drm_score": number | null
          "27_drm_peso": number | null
          "28_drm_categoria": string | null
          "29_sim_score": number | null
          "30_sim_peso": number | null
          "31_sim_categoria": string | null
          "32_rmm_score": number | null
          "33_rmm_peso": number | null
          "34_rmm_categoria": string | null
          "35_cem_score": number | null
          "36_cem_peso": number | null
          "37_cem_categoria": string | null
          "38_gam_score": number | null
          "39_gam_peso": number | null
          "40_gam_categoria": string | null
          "41_dcm_score": number | null
          "42_dcm_peso": number | null
          "43_dcm_categoria": string | null
          "44_cxm_score": number | null
          "45_cxm_peso": number | null
          "46_cxm_categoria": string | null
          "47_fase": string | null
          "48_precio_accion": string | null
          "49_reputacion_vs_precio": string | null
          "50_precio_accion_interanual": string | null
          "51_rix_score_adjusted": number | null
          "52_cxm_excluded": boolean | null
          "59_precio_minimo_52_semanas": string | null
          analysis_completed_at: string | null
          batch_execution_date: string
          created_at: string
          execution_time_ms: number | null
          id: string
          model_errors: Json | null
          respuesta_bruto_claude: string | null
          respuesta_bruto_grok: string | null
          respuesta_bruto_qwen: string | null
          search_completed_at: string | null
          source_pipeline: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          "01_run_id"?: string
          "02_model_name"?: string | null
          "03_target_name"?: string | null
          "04_target_type"?: string | null
          "05_ticker"?: string | null
          "06_period_from"?: string | null
          "07_period_to"?: string | null
          "08_tz"?: string | null
          "09_rix_score"?: number | null
          "10_resumen"?: string | null
          "11_puntos_clave"?: Json | null
          "12_palabras"?: number | null
          "13_num_fechas"?: number | null
          "14_num_citas"?: number | null
          "15_temporal_alignment"?: number | null
          "16_citation_density"?: number | null
          "17_flags"?: Json | null
          "18_subscores"?: Json | null
          "19_weights"?: Json | null
          "20_res_gpt_bruto"?: string | null
          "21_res_perplex_bruto"?: string | null
          "22_explicacion"?: string | null
          "22_res_gemini_bruto"?: string | null
          "23_nvm_score"?: number | null
          "23_res_deepseek_bruto"?: string | null
          "24_nvm_peso"?: number | null
          "25_explicaciones_detalladas"?: Json | null
          "25_nvm_categoria"?: string | null
          "26_drm_score"?: number | null
          "27_drm_peso"?: number | null
          "28_drm_categoria"?: string | null
          "29_sim_score"?: number | null
          "30_sim_peso"?: number | null
          "31_sim_categoria"?: string | null
          "32_rmm_score"?: number | null
          "33_rmm_peso"?: number | null
          "34_rmm_categoria"?: string | null
          "35_cem_score"?: number | null
          "36_cem_peso"?: number | null
          "37_cem_categoria"?: string | null
          "38_gam_score"?: number | null
          "39_gam_peso"?: number | null
          "40_gam_categoria"?: string | null
          "41_dcm_score"?: number | null
          "42_dcm_peso"?: number | null
          "43_dcm_categoria"?: string | null
          "44_cxm_score"?: number | null
          "45_cxm_peso"?: number | null
          "46_cxm_categoria"?: string | null
          "47_fase"?: string | null
          "48_precio_accion"?: string | null
          "49_reputacion_vs_precio"?: string | null
          "50_precio_accion_interanual"?: string | null
          "51_rix_score_adjusted"?: number | null
          "52_cxm_excluded"?: boolean | null
          "59_precio_minimo_52_semanas"?: string | null
          analysis_completed_at?: string | null
          batch_execution_date?: string
          created_at?: string
          execution_time_ms?: number | null
          id?: string
          model_errors?: Json | null
          respuesta_bruto_claude?: string | null
          respuesta_bruto_grok?: string | null
          respuesta_bruto_qwen?: string | null
          search_completed_at?: string | null
          source_pipeline?: string
          updated_at?: string
        }
        Update: {
          "01_run_id"?: string
          "02_model_name"?: string | null
          "03_target_name"?: string | null
          "04_target_type"?: string | null
          "05_ticker"?: string | null
          "06_period_from"?: string | null
          "07_period_to"?: string | null
          "08_tz"?: string | null
          "09_rix_score"?: number | null
          "10_resumen"?: string | null
          "11_puntos_clave"?: Json | null
          "12_palabras"?: number | null
          "13_num_fechas"?: number | null
          "14_num_citas"?: number | null
          "15_temporal_alignment"?: number | null
          "16_citation_density"?: number | null
          "17_flags"?: Json | null
          "18_subscores"?: Json | null
          "19_weights"?: Json | null
          "20_res_gpt_bruto"?: string | null
          "21_res_perplex_bruto"?: string | null
          "22_explicacion"?: string | null
          "22_res_gemini_bruto"?: string | null
          "23_nvm_score"?: number | null
          "23_res_deepseek_bruto"?: string | null
          "24_nvm_peso"?: number | null
          "25_explicaciones_detalladas"?: Json | null
          "25_nvm_categoria"?: string | null
          "26_drm_score"?: number | null
          "27_drm_peso"?: number | null
          "28_drm_categoria"?: string | null
          "29_sim_score"?: number | null
          "30_sim_peso"?: number | null
          "31_sim_categoria"?: string | null
          "32_rmm_score"?: number | null
          "33_rmm_peso"?: number | null
          "34_rmm_categoria"?: string | null
          "35_cem_score"?: number | null
          "36_cem_peso"?: number | null
          "37_cem_categoria"?: string | null
          "38_gam_score"?: number | null
          "39_gam_peso"?: number | null
          "40_gam_categoria"?: string | null
          "41_dcm_score"?: number | null
          "42_dcm_peso"?: number | null
          "43_dcm_categoria"?: string | null
          "44_cxm_score"?: number | null
          "45_cxm_peso"?: number | null
          "46_cxm_categoria"?: string | null
          "47_fase"?: string | null
          "48_precio_accion"?: string | null
          "49_reputacion_vs_precio"?: string | null
          "50_precio_accion_interanual"?: string | null
          "51_rix_score_adjusted"?: number | null
          "52_cxm_excluded"?: boolean | null
          "59_precio_minimo_52_semanas"?: string | null
          analysis_completed_at?: string | null
          batch_execution_date?: string
          created_at?: string
          execution_time_ms?: number | null
          id?: string
          model_errors?: Json | null
          respuesta_bruto_claude?: string | null
          respuesta_bruto_grok?: string | null
          respuesta_bruto_qwen?: string | null
          search_completed_at?: string | null
          source_pipeline?: string
          updated_at?: string
        }
        Relationships: []
      }
      rix_semantic_glossary: {
        Row: {
          aliases: string[]
          category: string
          created_at: string
          definition: string
          id: string
          related_metrics: string[] | null
          repindex_relevance: string | null
          term: string
          term_en: string | null
        }
        ComputedFields: never
        Insert: {
          aliases?: string[]
          category: string
          created_at?: string
          definition: string
          id?: string
          related_metrics?: string[] | null
          repindex_relevance?: string | null
          term: string
          term_en?: string | null
        }
        Update: {
          aliases?: string[]
          category?: string
          created_at?: string
          definition?: string
          id?: string
          related_metrics?: string[] | null
          repindex_relevance?: string | null
          term?: string
          term_en?: string | null
        }
        Relationships: []
      }
      rix_semantic_groups: {
        Row: {
          aliases: string[]
          canonical_key: string
          created_at: string
          display_name: string
          exclusions: string[]
          id: string
          issuer_ids: string[]
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          aliases?: string[]
          canonical_key: string
          created_at?: string
          display_name: string
          exclusions?: string[]
          id?: string
          issuer_ids?: string[]
          notes?: string | null
        }
        Update: {
          aliases?: string[]
          canonical_key?: string
          created_at?: string
          display_name?: string
          exclusions?: string[]
          id?: string
          issuer_ids?: string[]
          notes?: string | null
        }
        Relationships: []
      }
      rix_trends: {
        Row: {
          batch_week: string
          company_name: string
          created_at: string | null
          ibex_family_code: string | null
          id: string
          is_traded: boolean
          model_name: string
          rix_score: number
          sector_category: string | null
          stock_price: number | null
          ticker: string
        }
        ComputedFields: never
        Insert: {
          batch_week: string
          company_name: string
          created_at?: string | null
          ibex_family_code?: string | null
          id?: string
          is_traded?: boolean
          model_name: string
          rix_score: number
          sector_category?: string | null
          stock_price?: number | null
          ticker: string
        }
        Update: {
          batch_week?: string
          company_name?: string
          created_at?: string | null
          ibex_family_code?: string | null
          id?: string
          is_traded?: boolean
          model_name?: string
          rix_score?: number
          sector_category?: string | null
          stock_price?: number | null
          ticker?: string
        }
        Relationships: []
      }
      rix_url_checks: {
        Row: {
          checked_at: string
          estado: string
          id: string
          models: string[] | null
          ticker: string
          url: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          estado: string
          id?: string
          models?: string[] | null
          ticker: string
          url: string
          week_start: string
        }
        Update: {
          checked_at?: string
          estado?: string
          id?: string
          models?: string[] | null
          ticker?: string
          url?: string
          week_start?: string
        }
        Relationships: []
      }
      rix_verify_errors: {
        Row: {
          created_at: string | null
          error: string | null
          id: number
          ticker: string | null
          week_start: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          error?: string | null
          id?: never
          ticker?: string | null
          week_start?: string | null
        }
        Update: {
          created_at?: string | null
          error?: string | null
          id?: never
          ticker?: string | null
          week_start?: string | null
        }
        Relationships: []
      }
      role_enrichment_analytics: {
        Row: {
          created_at: string
          enrichment_timestamp: string
          id: string
          original_question: string
          response_time_ms: number | null
          role_id: string
          role_name: string
          session_id: string
          tokens_used: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enrichment_timestamp?: string
          id?: string
          original_question: string
          response_time_ms?: number | null
          role_id: string
          role_name: string
          session_id: string
          tokens_used?: number | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          enrichment_timestamp?: string
          id?: string
          original_question?: string
          response_time_ms?: number | null
          role_id?: string
          role_name?: string
          session_id?: string
          tokens_used?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
      sales_conversations: {
        Row: {
          admin_user_id: string
          company_name: string
          created_at: string | null
          custom_context: string | null
          id: string
          is_archived: boolean | null
          is_starred: boolean | null
          message_ratings: NonNullable<Json>
          messages: NonNullable<Json>
          metadata: Json | null
          rix_questions: string[] | null
          target_profile: string
          ticker: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_user_id: string
          company_name: string
          created_at?: string | null
          custom_context?: string | null
          id?: string
          is_archived?: boolean | null
          is_starred?: boolean | null
          message_ratings?: NonNullable<Json>
          messages?: NonNullable<Json>
          metadata?: Json | null
          rix_questions?: string[] | null
          target_profile?: string
          ticker?: string | null
          updated_at?: string | null
        }
        Update: {
          admin_user_id?: string
          company_name?: string
          created_at?: string | null
          custom_context?: string | null
          id?: string
          is_archived?: boolean | null
          is_starred?: boolean | null
          message_ratings?: NonNullable<Json>
          messages?: NonNullable<Json>
          metadata?: Json | null
          rix_questions?: string[] | null
          target_profile?: string
          ticker?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      sales_pptx_exports: {
        Row: {
          admin_user_id: string
          company_name: string
          conversation_id: string | null
          created_at: string | null
          file_name: string
          high_rated_content: string[] | null
          id: string
          slide_designs: NonNullable<Json>
          slides_count: number
          target_profile: string
        }
        ComputedFields: never
        Insert: {
          admin_user_id: string
          company_name: string
          conversation_id?: string | null
          created_at?: string | null
          file_name: string
          high_rated_content?: string[] | null
          id?: string
          slide_designs?: NonNullable<Json>
          slides_count?: number
          target_profile: string
        }
        Update: {
          admin_user_id?: string
          company_name?: string
          conversation_id?: string | null
          created_at?: string | null
          file_name?: string
          high_rated_content?: string[] | null
          id?: string
          slide_designs?: NonNullable<Json>
          slides_count?: number
          target_profile?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_pptx_exports_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "sales_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      sector_taxonomy_proposals: {
        Row: {
          cambia: boolean | null
          confidence: string | null
          created_at: string
          current_sector: string | null
          current_subsector: string | null
          id: string
          issuer_name: string | null
          proposed_sector: string | null
          proposed_sector_code: string | null
          proposed_subsector: string | null
          rationale: string | null
          run_id: string
          status: string
          ticker: string
        }
        ComputedFields: never
        Insert: {
          cambia?: boolean | null
          confidence?: string | null
          created_at?: string
          current_sector?: string | null
          current_subsector?: string | null
          id?: string
          issuer_name?: string | null
          proposed_sector?: string | null
          proposed_sector_code?: string | null
          proposed_subsector?: string | null
          rationale?: string | null
          run_id: string
          status?: string
          ticker: string
        }
        Update: {
          cambia?: boolean | null
          confidence?: string | null
          created_at?: string
          current_sector?: string | null
          current_subsector?: string | null
          id?: string
          issuer_name?: string | null
          proposed_sector?: string | null
          proposed_sector_code?: string | null
          proposed_subsector?: string | null
          rationale?: string | null
          run_id?: string
          status?: string
          ticker?: string
        }
        Relationships: [
          {
            foreignKeyName: "sector_taxonomy_proposals_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "sector_taxonomy_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      sector_taxonomy_runs: {
        Row: {
          created_at: string
          id: string
          issuers_assigned: number
          issuers_total: number | null
          model: string | null
          notes: string | null
          status: string
          taxonomy: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          issuers_assigned?: number
          issuers_total?: number | null
          model?: string | null
          notes?: string | null
          status?: string
          taxonomy?: Json | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          issuers_assigned?: number
          issuers_total?: number | null
          model?: string | null
          notes?: string | null
          status?: string
          taxonomy?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      source_models: {
        Row: {
          evaluation_id: string
          id: number
          model_key: string
          model_name: string
          run_key: string
        }
        ComputedFields: never
        Insert: {
          evaluation_id: string
          id?: number
          model_key: string
          model_name: string
          run_key: string
        }
        Update: {
          evaluation_id?: string
          id?: number
          model_key?: string
          model_name?: string
          run_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "source_models_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "evaluation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "source_models_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "v_evaluation_composite"
            referencedColumns: ["id"]
          },
        ]
      }
      stress_results: {
        Row: {
          actual_skill: string | null
          asserts_failed: Json | null
          asserts_passed: Json | null
          case_id: string
          coverage_report: Json | null
          created_at: string
          error_message: string | null
          expected_skill: string | null
          family: string
          id: string
          latency_ms: number | null
          model_filter: string | null
          query: string
          response_markdown: string | null
          response_meta: Json | null
          run_id: string
          scope: string | null
          scope_audit: Json | null
          scope_contract: Json | null
          scope_validation: Json | null
          status: string
          weeks: number | null
        }
        ComputedFields: never
        Insert: {
          actual_skill?: string | null
          asserts_failed?: Json | null
          asserts_passed?: Json | null
          case_id: string
          coverage_report?: Json | null
          created_at?: string
          error_message?: string | null
          expected_skill?: string | null
          family: string
          id?: string
          latency_ms?: number | null
          model_filter?: string | null
          query: string
          response_markdown?: string | null
          response_meta?: Json | null
          run_id: string
          scope?: string | null
          scope_audit?: Json | null
          scope_contract?: Json | null
          scope_validation?: Json | null
          status?: string
          weeks?: number | null
        }
        Update: {
          actual_skill?: string | null
          asserts_failed?: Json | null
          asserts_passed?: Json | null
          case_id?: string
          coverage_report?: Json | null
          created_at?: string
          error_message?: string | null
          expected_skill?: string | null
          family?: string
          id?: string
          latency_ms?: number | null
          model_filter?: string | null
          query?: string
          response_markdown?: string | null
          response_meta?: Json | null
          run_id?: string
          scope?: string | null
          scope_audit?: Json | null
          scope_contract?: Json | null
          scope_validation?: Json | null
          status?: string
          weeks?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "stress_results_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "stress_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      stress_runs: {
        Row: {
          created_at: string
          errored: number
          failed: number
          family: string
          finished_at: string | null
          id: string
          notes: string | null
          passed: number
          spec_version: string
          started_at: string
          status: string
          total_cases: number
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          errored?: number
          failed?: number
          family?: string
          finished_at?: string | null
          id?: string
          notes?: string | null
          passed?: number
          spec_version?: string
          started_at?: string
          status?: string
          total_cases?: number
          triggered_by?: string | null
        }
        Update: {
          created_at?: string
          errored?: number
          failed?: number
          family?: string
          finished_at?: string | null
          id?: string
          notes?: string | null
          passed?: number
          spec_version?: string
          started_at?: string
          status?: string
          total_cases?: number
          triggered_by?: string | null
        }
        Relationships: []
      }
      sweep_progress: {
        Row: {
          completed_at: string | null
          created_at: string | null
          error_message: string | null
          fase: number
          id: string
          issuer_name: string | null
          models_completed: number | null
          retry_count: number | null
          started_at: string | null
          status: string
          sweep_id: string
          ticker: string
          updated_at: string | null
          worker_id: number | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          fase: number
          id?: string
          issuer_name?: string | null
          models_completed?: number | null
          retry_count?: number | null
          started_at?: string | null
          status?: string
          sweep_id: string
          ticker: string
          updated_at?: string | null
          worker_id?: number | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          fase?: number
          id?: string
          issuer_name?: string | null
          models_completed?: number | null
          retry_count?: number | null
          started_at?: string | null
          status?: string
          sweep_id?: string
          ticker?: string
          updated_at?: string | null
          worker_id?: number | null
        }
        Relationships: []
      }
      sweep_queue: {
        Row: {
          attempts: number
          completed_at: string | null
          created_at: string
          id: string
          issuer_name: string | null
          last_error: string | null
          lock_expires_at: string | null
          locked_at: string | null
          status: string
          sweep_id: string
          ticker: string
          updated_at: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          id?: string
          issuer_name?: string | null
          last_error?: string | null
          lock_expires_at?: string | null
          locked_at?: string | null
          status?: string
          sweep_id: string
          ticker: string
          updated_at?: string
          worker_id?: string | null
        }
        Update: {
          attempts?: number
          completed_at?: string | null
          created_at?: string
          id?: string
          issuer_name?: string | null
          last_error?: string | null
          lock_expires_at?: string | null
          locked_at?: string | null
          status?: string
          sweep_id?: string
          ticker?: string
          updated_at?: string
          worker_id?: string | null
        }
        Relationships: []
      }
      top_drivers: {
        Row: {
          delta_contrib_abs: number
          direction: string
          evaluation_id: string
          id: number
          label: string
          metric: string
        }
        ComputedFields: never
        Insert: {
          delta_contrib_abs: number
          direction: string
          evaluation_id: string
          id?: number
          label: string
          metric: string
        }
        Update: {
          delta_contrib_abs?: number
          direction?: string
          evaluation_id?: string
          id?: number
          label?: string
          metric?: string
        }
        Relationships: [
          {
            foreignKeyName: "top_drivers_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "evaluation"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "top_drivers_evaluation_id_fkey"
            columns: ["evaluation_id"]
            isOneToOne: false
            referencedRelation: "v_evaluation_composite"
            referencedColumns: ["id"]
          },
        ]
      }
      trading_status_audit: {
        Row: {
          audited_at: string | null
          audited_by: string | null
          id: number
          issuer_id: string
          issuer_name: string
          new_status: boolean | null
          previous_status: boolean | null
          reason: string | null
          source: string | null
          ticker: string
        }
        ComputedFields: never
        Insert: {
          audited_at?: string | null
          audited_by?: string | null
          id?: number
          issuer_id: string
          issuer_name: string
          new_status?: boolean | null
          previous_status?: boolean | null
          reason?: string | null
          source?: string | null
          ticker: string
        }
        Update: {
          audited_at?: string | null
          audited_by?: string | null
          id?: number
          issuer_id?: string
          issuer_name?: string
          new_status?: boolean | null
          previous_status?: boolean | null
          reason?: string | null
          source?: string | null
          ticker?: string
        }
        Relationships: []
      }
      user_activity_logs: {
        Row: {
          browser: string | null
          created_at: string | null
          device_type: string | null
          event_data: Json | null
          event_type: string
          id: string
          page_path: string | null
          page_title: string | null
          referrer: string | null
          screen_width: number | null
          session_id: string
          session_start_at: string | null
          time_on_page_seconds: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          created_at?: string | null
          device_type?: string | null
          event_data?: Json | null
          event_type: string
          id?: string
          page_path?: string | null
          page_title?: string | null
          referrer?: string | null
          screen_width?: number | null
          session_id: string
          session_start_at?: string | null
          time_on_page_seconds?: number | null
          user_id?: string | null
        }
        Update: {
          browser?: string | null
          created_at?: string | null
          device_type?: string | null
          event_data?: Json | null
          event_type?: string
          id?: string
          page_path?: string | null
          page_title?: string | null
          referrer?: string | null
          screen_width?: number | null
          session_id?: string
          session_start_at?: string | null
          time_on_page_seconds?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_activity_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_activity_snapshots: {
        Row: {
          activity_days: number | null
          analysis_batch_id: string
          created_at: string
          favorite_roles: string[] | null
          first_activity: string | null
          id: string
          last_activity: string | null
          mentioned_companies: string[] | null
          persona_id: string | null
          question_patterns: string[] | null
          total_conversations: number | null
          total_documents: number | null
          total_enrichments: number | null
          total_messages: number | null
          user_email: string
          user_id: string
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          activity_days?: number | null
          analysis_batch_id: string
          created_at?: string
          favorite_roles?: string[] | null
          first_activity?: string | null
          id?: string
          last_activity?: string | null
          mentioned_companies?: string[] | null
          persona_id?: string | null
          question_patterns?: string[] | null
          total_conversations?: number | null
          total_documents?: number | null
          total_enrichments?: number | null
          total_messages?: number | null
          user_email: string
          user_id: string
          user_name?: string | null
        }
        Update: {
          activity_days?: number | null
          analysis_batch_id?: string
          created_at?: string
          favorite_roles?: string[] | null
          first_activity?: string | null
          id?: string
          last_activity?: string | null
          mentioned_companies?: string[] | null
          persona_id?: string | null
          question_patterns?: string[] | null
          total_conversations?: number | null
          total_documents?: number | null
          total_enrichments?: number | null
          total_messages?: number | null
          user_email?: string
          user_id?: string
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_activity_snapshots_persona_id_fkey"
            columns: ["persona_id"]
            isOneToOne: false
            referencedRelation: "user_personas"
            referencedColumns: ["id"]
          },
        ]
      }
      user_conversations: {
        Row: {
          created_at: string | null
          id: string
          is_archived: boolean | null
          is_starred: boolean | null
          last_message_at: string | null
          last_report_context: Json | null
          messages_count: number | null
          session_depth_level: string | null
          session_id: string
          session_role_id: string | null
          title: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_archived?: boolean | null
          is_starred?: boolean | null
          last_message_at?: string | null
          last_report_context?: Json | null
          messages_count?: number | null
          session_depth_level?: string | null
          session_id: string
          session_role_id?: string | null
          title?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_archived?: boolean | null
          is_starred?: boolean | null
          last_message_at?: string | null
          last_report_context?: Json | null
          messages_count?: number | null
          session_depth_level?: string | null
          session_id?: string
          session_role_id?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_documents: {
        Row: {
          company_name: string | null
          content_html: string | null
          content_markdown: string | null
          conversation_id: string | null
          created_at: string | null
          document_type: string
          id: string
          is_archived: boolean | null
          is_starred: boolean | null
          metadata: Json | null
          pdf_url: string | null
          ticker: string | null
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_name?: string | null
          content_html?: string | null
          content_markdown?: string | null
          conversation_id?: string | null
          created_at?: string | null
          document_type: string
          id?: string
          is_archived?: boolean | null
          is_starred?: boolean | null
          metadata?: Json | null
          pdf_url?: string | null
          ticker?: string | null
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          company_name?: string | null
          content_html?: string | null
          content_markdown?: string | null
          conversation_id?: string | null
          created_at?: string | null
          document_type?: string
          id?: string
          is_archived?: boolean | null
          is_starred?: boolean | null
          metadata?: Json | null
          pdf_url?: string | null
          ticker?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_documents_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "user_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_engagement_scores: {
        Row: {
          calculated_at: string | null
          created_at: string | null
          current_persona_id: string | null
          depth_score: number | null
          engagement_score: number | null
          frequency_score: number | null
          id: string
          ignored_count_30d: number | null
          last_notification_at: string | null
          last_notification_type: string | null
          lifecycle_stage: string | null
          notifications_sent_24h: number | null
          notifications_sent_30d: number | null
          notifications_sent_7d: number | null
          persona_confidence: number | null
          preferred_days: string[] | null
          preferred_hour: number | null
          recency_score: number | null
          recent_notification_types: string[] | null
          response_score: number | null
          user_id: string
          weight_company_alert: number | null
          weight_data_refresh: number | null
          weight_engagement: number | null
          weight_feature_discovery: number | null
          weight_inactivity: number | null
          weight_newsroom: number | null
          weight_persona_tip: number | null
        }
        ComputedFields: never
        Insert: {
          calculated_at?: string | null
          created_at?: string | null
          current_persona_id?: string | null
          depth_score?: number | null
          engagement_score?: number | null
          frequency_score?: number | null
          id?: string
          ignored_count_30d?: number | null
          last_notification_at?: string | null
          last_notification_type?: string | null
          lifecycle_stage?: string | null
          notifications_sent_24h?: number | null
          notifications_sent_30d?: number | null
          notifications_sent_7d?: number | null
          persona_confidence?: number | null
          preferred_days?: string[] | null
          preferred_hour?: number | null
          recency_score?: number | null
          recent_notification_types?: string[] | null
          response_score?: number | null
          user_id: string
          weight_company_alert?: number | null
          weight_data_refresh?: number | null
          weight_engagement?: number | null
          weight_feature_discovery?: number | null
          weight_inactivity?: number | null
          weight_newsroom?: number | null
          weight_persona_tip?: number | null
        }
        Update: {
          calculated_at?: string | null
          created_at?: string | null
          current_persona_id?: string | null
          depth_score?: number | null
          engagement_score?: number | null
          frequency_score?: number | null
          id?: string
          ignored_count_30d?: number | null
          last_notification_at?: string | null
          last_notification_type?: string | null
          lifecycle_stage?: string | null
          notifications_sent_24h?: number | null
          notifications_sent_30d?: number | null
          notifications_sent_7d?: number | null
          persona_confidence?: number | null
          preferred_days?: string[] | null
          preferred_hour?: number | null
          recency_score?: number | null
          recent_notification_types?: string[] | null
          response_score?: number | null
          user_id?: string
          weight_company_alert?: number | null
          weight_data_refresh?: number | null
          weight_engagement?: number | null
          weight_feature_discovery?: number | null
          weight_inactivity?: number | null
          weight_newsroom?: number | null
          weight_persona_tip?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "user_engagement_scores_current_persona_id_fkey"
            columns: ["current_persona_id"]
            isOneToOne: false
            referencedRelation: "user_personas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_engagement_scores_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notification_preferences: {
        Row: {
          created_at: string
          email_frequency: string | null
          enable_company_alerts: boolean | null
          enable_data_refresh_alerts: boolean | null
          enable_email_notifications: boolean | null
          enable_inactivity_reminders: boolean | null
          enable_newsroom_alerts: boolean | null
          enable_persona_tips: boolean | null
          enable_surveys: boolean | null
          id: string
          quiet_hours_end: string | null
          quiet_hours_start: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_frequency?: string | null
          enable_company_alerts?: boolean | null
          enable_data_refresh_alerts?: boolean | null
          enable_email_notifications?: boolean | null
          enable_inactivity_reminders?: boolean | null
          enable_newsroom_alerts?: boolean | null
          enable_persona_tips?: boolean | null
          enable_surveys?: boolean | null
          id?: string
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email_frequency?: string | null
          enable_company_alerts?: boolean | null
          enable_data_refresh_alerts?: boolean | null
          enable_email_notifications?: boolean | null
          enable_inactivity_reminders?: boolean | null
          enable_newsroom_alerts?: boolean | null
          enable_persona_tips?: boolean | null
          enable_surveys?: boolean | null
          id?: string
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_notification_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notifications: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          content: string
          created_at: string
          created_by: string | null
          dismissed_at: string | null
          expires_at: string | null
          id: string
          is_dismissed: boolean | null
          is_read: boolean | null
          metadata: Json | null
          notification_type: string
          persona_id: string | null
          priority: string | null
          read_at: string | null
          scheduled_for: string | null
          status: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          content: string
          created_at?: string
          created_by?: string | null
          dismissed_at?: string | null
          expires_at?: string | null
          id?: string
          is_dismissed?: boolean | null
          is_read?: boolean | null
          metadata?: Json | null
          notification_type: string
          persona_id?: string | null
          priority?: string | null
          read_at?: string | null
          scheduled_for?: string | null
          status?: string
          title: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          content?: string
          created_at?: string
          created_by?: string | null
          dismissed_at?: string | null
          expires_at?: string | null
          id?: string
          is_dismissed?: boolean | null
          is_read?: boolean | null
          metadata?: Json | null
          notification_type?: string
          persona_id?: string | null
          priority?: string | null
          read_at?: string | null
          scheduled_for?: string | null
          status?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      user_personas: {
        Row: {
          analysis_batch_id: string
          avg_conversations: number | null
          avg_documents: number | null
          avg_enrichments: number | null
          avg_session_frequency: number | null
          characteristics: string[]
          created_at: string
          description: string
          emoji: string
          id: string
          name: string
          user_count: number | null
        }
        ComputedFields: never
        Insert: {
          analysis_batch_id: string
          avg_conversations?: number | null
          avg_documents?: number | null
          avg_enrichments?: number | null
          avg_session_frequency?: number | null
          characteristics?: string[]
          created_at?: string
          description: string
          emoji?: string
          id?: string
          name: string
          user_count?: number | null
        }
        Update: {
          analysis_batch_id?: string
          avg_conversations?: number | null
          avg_documents?: number | null
          avg_enrichments?: number | null
          avg_session_frequency?: number | null
          characteristics?: string[]
          created_at?: string
          description?: string
          emoji?: string
          id?: string
          name?: string
          user_count?: number | null
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          avatar_url: string | null
          company_id: string | null
          created_at: string | null
          email: string
          full_name: string | null
          id: string
          is_active: boolean | null
          is_individual: boolean | null
          last_login: string | null
          login_count: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          company_id?: string | null
          created_at?: string | null
          email: string
          full_name?: string | null
          id: string
          is_active?: boolean | null
          is_individual?: boolean | null
          last_login?: string | null
          login_count?: number | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          company_id?: string | null
          created_at?: string | null
          email?: string
          full_name?: string | null
          id?: string
          is_active?: boolean | null
          is_individual?: boolean | null
          last_login?: string | null
          login_count?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_profiles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "client_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      user_role_preferences: {
        Row: {
          auto_enrich: boolean | null
          created_at: string
          default_role_id: string | null
          favorite_roles: string[] | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_enrich?: boolean | null
          created_at?: string
          default_role_id?: string | null
          favorite_roles?: string[] | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_enrich?: boolean | null
          created_at?: string
          default_role_id?: string | null
          favorite_roles?: string[] | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      weekly_news: {
        Row: {
          brief_news: Json | null
          data_quality_report: Json | null
          generated_at: string | null
          id: string
          keywords: string[] | null
          main_headline: string
          main_story: NonNullable<Json>
          meta_description: string | null
          meta_title: string | null
          published_at: string | null
          raw_data: Json | null
          status: string | null
          stories: NonNullable<Json>
          week_end: string
          week_label: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          brief_news?: Json | null
          data_quality_report?: Json | null
          generated_at?: string | null
          id?: string
          keywords?: string[] | null
          main_headline: string
          main_story: NonNullable<Json>
          meta_description?: string | null
          meta_title?: string | null
          published_at?: string | null
          raw_data?: Json | null
          status?: string | null
          stories?: NonNullable<Json>
          week_end: string
          week_label: string
          week_start: string
        }
        Update: {
          brief_news?: Json | null
          data_quality_report?: Json | null
          generated_at?: string | null
          id?: string
          keywords?: string[] | null
          main_headline?: string
          main_story?: NonNullable<Json>
          meta_description?: string | null
          meta_title?: string | null
          published_at?: string | null
          raw_data?: Json | null
          status?: string | null
          stories?: NonNullable<Json>
          week_end?: string
          week_label?: string
          week_start?: string
        }
        Relationships: []
      }
      weekly_theme_tags: {
        Row: {
          confidence: number
          created_at: string
          model_used: string
          rationale: string | null
          source_count: number
          theme: string
          ticker: string
          updated_at: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          confidence?: number
          created_at?: string
          model_used?: string
          rationale?: string | null
          source_count?: number
          theme: string
          ticker: string
          updated_at?: string
          week_start: string
        }
        Update: {
          confidence?: number
          created_at?: string
          model_used?: string
          rationale?: string | null
          source_count?: number
          theme?: string
          ticker?: string
          updated_at?: string
          week_start?: string
        }
        Relationships: []
      }
    }
    Views: {
      especiales_videodb_consumo_mensual: {
        Row: {
          coste_usd: number | null
          familia: string | null
          mes: string | null
          minutos: number | null
          operaciones: number | null
          secret_name: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "especiales_videodb_uso_secret_name_fkey"
            columns: ["secret_name"]
            isOneToOne: false
            referencedRelation: "especiales_videodb_cuentas"
            referencedColumns: ["secret_name"]
          },
        ]
      }
      rix_runs_v2_cited_urls: {
        Row: {
          batch_execution_date: string | null
          col_label: string | null
          domain: string | null
          id: string | null
          period_from: string | null
          period_to: string | null
          row_model: string | null
          ticker: string | null
          title: string | null
          url: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_evaluation_composite: {
        Row: {
          composite_chatgpt: number | null
          composite_cosine_weighted: string | null
          composite_delta_abs: number | null
          composite_delta_pct: number | null
          composite_perplexity: number | null
          composite_winner: string | null
          created_at: string | null
          id: string | null
          metrics_won_chatgpt: number | null
          metrics_won_perplexity: number | null
          metrics_won_ties: number | null
          period_from: string | null
          period_to: string | null
          similarity_note: string | null
          target_name: string | null
          target_type: string | null
          ticker: string | null
          tz: string | null
        }
        ComputedFields: never
        Insert: {
          composite_chatgpt?: number | null
          composite_cosine_weighted?: string | null
          composite_delta_abs?: number | null
          composite_delta_pct?: number | null
          composite_perplexity?: number | null
          composite_winner?: string | null
          created_at?: string | null
          id?: string | null
          metrics_won_chatgpt?: number | null
          metrics_won_perplexity?: number | null
          metrics_won_ties?: number | null
          period_from?: string | null
          period_to?: string | null
          similarity_note?: string | null
          target_name?: string | null
          target_type?: string | null
          ticker?: string | null
          tz?: string | null
        }
        Update: {
          composite_chatgpt?: number | null
          composite_cosine_weighted?: string | null
          composite_delta_abs?: number | null
          composite_delta_pct?: number | null
          composite_perplexity?: number | null
          composite_winner?: string | null
          created_at?: string | null
          id?: string | null
          metrics_won_chatgpt?: number | null
          metrics_won_perplexity?: number | null
          metrics_won_ties?: number | null
          period_from?: string | null
          period_to?: string | null
          similarity_note?: string | null
          target_name?: string | null
          target_type?: string | null
          ticker?: string | null
          tz?: string | null
        }
        Relationships: []
      }
      v_issuer_scope: {
        Row: {
          ibex_family_code: string | null
          issuer_name: string | null
          sector_category: string | null
          subsector: string | null
          ticker: string | null
          universe: string | null
        }
        ComputedFields: never
        Insert: {
          ibex_family_code?: string | null
          issuer_name?: string | null
          sector_category?: string | null
          subsector?: string | null
          ticker?: string | null
          universe?: never
        }
        Update: {
          ibex_family_code?: string | null
          issuer_name?: string | null
          sector_category?: string | null
          subsector?: string | null
          ticker?: string | null
          universe?: never
        }
        Relationships: []
      }
      v_persona_evolution: {
        Row: {
          analyzed_at: string | null
          batch_id: string | null
          count_change: number | null
          emoji: string | null
          persona_name: string | null
          previous_count: number | null
          user_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_weight_scheme_unpivot: {
        Row: {
          evaluation_id: string | null
          metric: string | null
          weight: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      admin_delete_user: { Args: { target_uid: string }; Returns: undefined }
      admin_update_user_role: {
        Args: { new_role: string; target_uid: string }
        Returns: undefined
      }
      buscar_contexto_similar: {
        Args: {
          limit_results?: number
          query_embedding: string
          session_filter?: string
        }
        Returns: {
          id: string
          mensaje_usuario: string
          respuesta_bot: string
          session_id: string
          similarity: number
          sql_generado: string
        }[]
      }
      claim_next_calib: { Args: Record<PropertyKey, never>; Returns: string }
      claim_next_rix_analysis_record: {
        Args: { p_lock_ttl_seconds?: number; p_worker_id: string }
        Returns: {
          batch_execution_date: string
          id: string
          model_name: string
          period_from: string
          period_to: string
          ticker: string
        }[]
      }
      claim_next_sweep_company: {
        Args: { p_sweep_id: string; p_worker_id: number }
        Returns: {
          id: string
          issuer_name: string
          ticker: string
        }[]
      }
      claim_next_sweep_queue_item: {
        Args: {
          p_lock_ttl_seconds?: number
          p_sweep_id: string
          p_worker_id: string
        }
        Returns: {
          attempts: number
          id: string
          issuer_name: string
          model_name: string
          ticker: string
        }[]
      }
      complete_sweep_queue_item: { Args: { p_id: string }; Returns: undefined }
      count_fresh_rix_analysis_locks: {
        Args: { p_ttl_seconds?: number }
        Returns: number
      }
      elec29n_acierto: { Args: Record<PropertyKey, never>; Returns: Json }
      elec29n_apuesta_publica: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      elec29n_censo_cargar: {
        Args: { p_filas: Json; p_token: string }
        Returns: number
      }
      elec29n_censo_filas: { Args: Record<PropertyKey, never>; Returns: Json }
      elec29n_censo_publico: { Args: Record<PropertyKey, never>; Returns: Json }
      elec29n_conclusion_filas: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      elec29n_conclusion_publico: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      elec29n_conclusion_set: {
        Args: { p_datos: Json; p_munis?: Json; p_token: string }
        Returns: number
      }
      elec29n_export_foto: {
        Args: { p_nivel: string; p_token: string }
        Returns: Json
      }
      elec29n_feed_publico: { Args: Record<PropertyKey, never>; Returns: Json }
      elec29n_oficial_set: {
        Args: { p_datos: Json; p_token: string }
        Returns: undefined
      }
      elec29n_sello_publico: { Args: { p_tipo: string }; Returns: Json }
      elec29n_senado_publico: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      elec29n_senado_set: {
        Args: { p_datos: Json; p_token: string }
        Returns: undefined
      }
      elec29n_visita_ping: {
        Args: { p_movil?: boolean; p_pagina?: string; p_sid: string }
        Returns: undefined
      }
      elec29n_visitas_totales: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      enforce_sweep_completeness: { Args: { p_week?: string }; Returns: Json }
      especiales_visita: {
        Args: { p_slug: string; p_sumar?: boolean }
        Returns: number
      }
      execute_sql: { Args: { sql_query: string }; Returns: Json }
      expand_entity_graph: {
        Args: { p_depth?: number; p_ticker: string }
        Returns: Json
      }
      expand_entity_graph_with_scores: {
        Args: { p_depth?: number; p_ticker: string; p_weeks?: number }
        Returns: Json
      }
      fail_sweep_queue_item: {
        Args: { p_error: string; p_id: string }
        Returns: string
      }
      fuzzy_match_issuers: {
        Args: { brand_in: string; floor_in?: number; limit_in?: number }
        Returns: {
          issuer_name: string
          sim: number
          ticker: string
        }[]
      }
      get_sector_graph: {
        Args: { p_include_scores?: boolean; p_sector: string }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_article_views: {
        Args: { article_slug: string }
        Returns: undefined
      }
      is_admin: { Args: { check_uid?: string }; Returns: boolean }
      list_admin_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          company_id: string
          created_at: string
          email: string
          email_confirmed_at: string
          full_name: string
          id: string
          is_active: boolean
          is_individual: boolean
          last_sign_in_at: string
          role: string
        }[]
      }
      match_documents: {
        Args: { filter?: Json; match_count?: number; query_embedding: string }
        Returns: {
          content: string
          id: number
          metadata: Json
          similarity: number
        }[]
      }
      mun27_cargar: {
        Args: { p_ciudades: Json; p_entidades: Json; p_token: string }
        Returns: Json
      }
      mun27_export_semanal: {
        Args: { p_desde?: string; p_fuente: string; p_token: string }
        Returns: Json
      }
      mun27_guardar_proyeccion: {
        Args: { p_filas: Json; p_token: string }
        Returns: number
      }
      mun27_informe: { Args: Record<PropertyKey, never>; Returns: Json }
      mun27_log: {
        Args: { p_info: Json; p_ok: boolean; p_op: string; p_token: string }
        Returns: undefined
      }
      mun27_prensa_semana: { Args: { p_lunes: string }; Returns: number }
      mun27_resumen: { Args: Record<PropertyKey, never>; Returns: Json }
      mun27_set_cfg: {
        Args: { p_k: string; p_token: string; p_v: Json }
        Returns: undefined
      }
      normalize_stock_price: { Args: { price_text: string }; Returns: number }
      normalize_stock_price_v2: {
        Args: { batch_date?: string; price_text: string; ticker?: string }
        Returns: number
      }
      release_expired_sweep_locks: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      reset_daily_fatigue_counters: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      rix_absent_issuers: {
        Args: { p_week?: string }
        Returns: {
          issuer_name: string
          ticker: string
        }[]
      }
      rix_citations_batch: { Args: { p_tickers: string[] }; Returns: Json }
      rix_comparison_datapack: {
        Args: { p_from?: string; p_tickers: string[]; p_to?: string }
        Returns: Json
      }
      rix_consensus_batch: { Args: { p_tickers: string[] }; Returns: Json }
      rix_consensus_get: {
        Args: { p_ticker: string; p_week?: string }
        Returns: Json
      }
      rix_consensus_series: { Args: { p_ticker: string }; Returns: Json }
      rix_incomplete_cells: {
        Args: { p_week: string }
        Returns: {
          has_bruto: boolean
          id: string
          model_name: string
          ticker: string
        }[]
      }
      rix_model_completeness: {
        Args: { p_week: string }
        Returns: {
          model_name: string
          scored: number
          total: number
        }[]
      }
      rix_profile_datapack: {
        Args: { p_from?: string; p_ticker: string; p_to?: string }
        Returns: Json
      }
      rix_qualitative_signals: { Args: { p_tickers: string[] }; Returns: Json }
      rix_ranking_datapack: {
        Args: {
          p_from?: string
          p_limit?: number
          p_models?: string[]
          p_order_by?: string
          p_sector?: string
          p_subsector?: string
          p_tickers?: string[]
          p_to?: string
          p_universe?: string[]
        }
        Returns: Json
      }
      rix_report_matrix_audit: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      set_sweep_status: {
        Args: { p_in_progress: boolean; p_sweep_id?: string; p_total?: number }
        Returns: undefined
      }
      sweep_queue_throughput: {
        Args: { p_minutes?: number }
        Returns: {
          completed_window: number
          done_total: number
          eta_minutes: number
          pending_total: number
          processing_total: number
          skipped_total: number
          tickers_per_hour: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "manager" | "user" | "press"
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
      app_role: ["admin", "manager", "user", "press"],
    },
  },
} as const
