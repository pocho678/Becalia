
const SUPABASE_URL = "https://hyazvuxplrykrssuibhp.supabase.co";

const SUPABASE_PUBLIC_KEY = "sb_publishable_wj_ZkFu8_5anddUh1gtWWw_ZmdSr43A";

window.BecaliaSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLIC_KEY
);
