
import { createClient } from
  "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://zzlbaxjaioxahkwxjlsq.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_S30nL0f_kNuDlEd3393S8g_bsD-BGBC";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
