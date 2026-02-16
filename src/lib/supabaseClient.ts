import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bkfqlvqawbbspzsriufm.supabase.co'
const supabaseKey = 'sb_publishable_bWTIFcQzaGNvn3K_T9IMpQ_88u00War'

export const supabase = createClient(supabaseUrl, supabaseKey)
