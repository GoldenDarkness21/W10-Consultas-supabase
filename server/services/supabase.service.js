const { createClient } = require("@supabase/supabase-js");

// Verificar que las variables de entorno estén configuradas
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_API_KEY) {
  console.error("❌ ERROR: Variables de entorno de Supabase no configuradas");
  console.error("📝 Crea un archivo .env con las siguientes variables:");
  console.error("   SUPABASE_URL=tu_url_de_supabase");
  console.error("   SUPABASE_API_KEY=tu_api_key_de_supabase");
  console.error("📖 Consulta ENDPOINTS_DOCUMENTATION.md para más detalles");
  process.exit(1);
}

// Create a single supabase client for interacting with your database
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_API_KEY
);

module.exports = supabase;
