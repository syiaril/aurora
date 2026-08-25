-- Migration: Add is_admin to profiles
-- Adds a boolean flag to identify administrator accounts.
-- Default: false

BEGIN;

-- Add column with safe default
ALTER TABLE IF EXISTS public.profiles
ADD COLUMN IF NOT EXISTS is_admin boolean NOT NULL DEFAULT false;

-- NOTE:
-- This migration only adds the column and default value.
-- Promotion of accounts to admin should be performed via a secure
-- Supabase SQL query (see documentation) or via the Supabase dashboard.

COMMIT;
