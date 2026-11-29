import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://antonioarrondo2020-max.github.io",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Método no permitido." }, 405);

  const authorization = req.headers.get("Authorization") || "";
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return json({ error: "Sesión no válida. Inicia sesión de nuevo." }, 401);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Solicitud no válida." }, 400);
  }
  if (body.confirmation !== "ELIMINAR CUENTA") {
    return json({ error: "Falta la confirmación expresa de eliminación." }, 400);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) {
    return json({ error: "El servicio de eliminación no está configurado." }, 503);
  }

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data: authData, error: authError } = await admin.auth.getUser(token);
  if (authError || !authData.user?.id) {
    return json({ error: "No se ha podido verificar tu sesión. Vuelve a iniciar sesión." }, 401);
  }

  // Exigir autenticación reciente también en el servidor; el cliente no puede saltarse la reautenticación.
  const lastSignIn = authData.user.last_sign_in_at ? Date.parse(authData.user.last_sign_in_at) : 0;
  if (!lastSignIn || Date.now() - lastSignIn > 10 * 60 * 1000) {
    return json({ error: "Por seguridad, vuelve a verificar tu contraseña antes de eliminar la cuenta." }, 401);
  }

  // Revocar primero todos los refresh tokens del usuario. Los JWT ya emitidos
  // siguen siendo válidos hasta expirar, según el funcionamiento de Supabase Auth.
  const revokeResponse = await fetch(`${supabaseUrl}/auth/v1/logout?scope=global`, {
    method: "POST",
    headers: { apikey: serviceRoleKey, Authorization: `Bearer ${token}` },
  });
  if (!revokeResponse.ok) {
    return json({ error: "No se pudieron cerrar las sesiones activas. No se ha eliminado la cuenta." }, 409);
  }

  // El UID procede exclusivamente del JWT verificado; nunca se acepta un UID del cliente.
  const { error: deleteError } = await admin.auth.admin.deleteUser(authData.user.id, false);
  if (deleteError) {
    console.error("delete-account failed", { code: deleteError.status, message: deleteError.message });
    return json({ error: "Supabase no pudo completar la eliminación. No se han borrado los datos locales; contacta con soporte." }, 409);
  }

  return json({ success: true });
});
