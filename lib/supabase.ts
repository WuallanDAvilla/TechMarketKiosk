import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qzlpbwwivrupbopqngvi.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF6bHBid3dpdnJ1cGJvcHFuZ3ZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyMjE2ODcsImV4cCI6MjA3OTc5NzY4N30.XnDuFP7R1Bvxs31lHYEn6F9dCjzzcnwi9PcmwnGx2Hw';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);