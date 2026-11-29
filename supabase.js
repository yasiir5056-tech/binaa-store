
import { createClient } from
  "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "sb_publishable_S30nL0f_kNuDlEd3393S8g_bsD-BGBC";
const SUPABASE_KEY = "sb_secret_07y9uR07oGRMgNHvnCzXuw_RN5WpKix";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
