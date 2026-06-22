import { createClient } from "@supabase/supabase-js";
const SUPABASE_URL = "https://leyymducgxvkyokmpili.supabase.co;;";
const SUPABASE_ANON_KEY = "sb_publishable_vDf98qgcw14on98li8dFEg_bgZxPrO_";
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
