import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://xwrlqaaheobnyjzajxvl.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh3cmxxYWFoZW9ibnlqemFqeHZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI3MjcyMzUsImV4cCI6MjA4ODMwMzIzNX0.oeab7o02ymea1xmNNbef0v9QlCD9A3qtmXEVM95OTm4'

export const supabase = createClient(supabaseUrl, supabaseKey)