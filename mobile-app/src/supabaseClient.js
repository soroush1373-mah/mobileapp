import { createClient } from "@supabase/supabase-js";

const subapas_url = "https://shzyptmbitfsgncewgfe.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNoenlwdG1iaXRmc2duY2V3Z2ZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE0NzU3NzEsImV4cCI6MjA3NzA1MTc3MX0.kMhs6U0YKC3PgtH3fib7m5VtYn4BjA97uFDhAV2lYEY";

export const supabase = createClient(subapas_url, SUPABASE_ANON_KEY);
