import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://pfeiqmqiihtyyymyzdkq.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBmZWlxbXFpaWh0eXl5bXl6ZGtxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ0NzI5MDIsImV4cCI6MjA5MDA0ODkwMn0.dGzNCF3yw7MCL_9iyXWfOjNPDkNuyinXbPSM8op-mEU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)