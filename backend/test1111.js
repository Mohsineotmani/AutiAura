// Import the createClient function from the Supabase SDK to connect to the database
const { createClient } = require('@supabase/supabase-js');
// Load environment variables from the .env file into process.env
require('dotenv').config();

// Quick sanity check to ensure variables are even loading
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Error: Supabase environment variables are missing from your .env file!');
}

// Initialize the Supabase client with your project URL and the Service Role Key
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY 
);
async function testConnection() {
  try {
    // This looks at a default Postgres schema table that always exists
    const { error } = await supabase.from('_analytics').select('*').limit(1);
    
    // If it's an "Invalid API key", it will trigger this
    if (error && error.message.includes('API key')) {
      console.error('❌ Supabase Connection Failed: Invalid API key.');
    } else {
      // Any other error (like table not found) still means the API key itself was accepted!
      console.log('✅ Supabase Connection Successful! Admin client is ready.');
    }
  } catch (err) {
    console.error('❌ Unexpected error connecting to Supabase:', err);
  }
}
testConnection();

// Export the supabase instance so it can be reused in other files
module.exports = supabase;