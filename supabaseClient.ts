
import { createClient } from "@supabase/supabase-js";

// Credentials provided by user
const supabaseUrl = "https://pvysvpvyghtilsisrkpc.supabase.co";
const supabaseKey = "sb_publishable_k7QJjbIaoTr-z-WgHbpUYg_Z8NAd3wa";

export const supabase = createClient(supabaseUrl, supabaseKey);
