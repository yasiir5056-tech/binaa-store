
import { createClient } from
  "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "sb_publishable_S30nL0f_kNuDlEd3393S8g_bsD-BGBC";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp6bGJheGphaW94YWhrd3hqbHNxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5NzU1ODYsImV4cCI6MjExMTU1MTU4Nn0.P-O5PKwFzAQ7DkId6Qfy48AEFmIPo1kO5vcMFxsrxjE";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
