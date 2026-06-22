import { createClient } from "@supabase/supabase-js";
const SUPABASE_URL = "https://leyymducgxvkyokmpili.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxleXltZHVjZ3h2a3lva21waWxpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxMDY1NDEsImV4cCI6MjA5NzY4MjU0MX0.3J_Iq4o65ttvYotGEwoLQMIyooky6seMDUGGeoslsx4";
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
