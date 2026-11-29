-- Applied to Supabase project trqeezjhdsoazeakouft on 2026-11-29.
-- Removed after Supabase Performance Advisor reported no usage; the app filters
-- user_app_data by its user_id primary key and does not order/filter by updated_at.
drop index if exists public.user_app_data_updated_at_idx;
