import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://bqdceaevnkpsoojxfnhh.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjJmZDljZjMyLTgxMzktNDBlZi1iZDUzLTYwZDk0NzlkZDk0OSJ9.eyJwcm9qZWN0SWQiOiJicWRjZWFldm5rcHNvb2p4Zm5oaCIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzc3NTIzNDAyLCJleHAiOjIwOTI4ODM0MDIsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.dgfAFQsR3amN69nYErDfQn9Br-b6kx3G1WxOGneWq90';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };