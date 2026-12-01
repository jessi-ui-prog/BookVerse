
import {
  initializeApp,
  cert,
  getApps
} from "npm:firebase-admin@13/app";

import {
  getAuth
} from "npm:firebase-admin@13/auth";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

function responder(datos: object, estado = 200) {
  return new Response(JSON.stringify(datos), {
    status: estado,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json"
    }
  });
}

const PROJECT_ID = "bookverse-3fdca";

const secreto = Deno.env.get("FIREBASE_SERVICE_ACCOUNT");

if (!secreto) {
  throw new Error("Falta la credencial de Firebase.");
}

const credenciales = JSON.parse(secreto);

if (credenciales.project_id !== PROJECT_ID) {
  throw new Error("Proyecto Firebase incorrecto.");
}

const app = getApps()[0] ?? initializeApp({
  credential: cert(credenciales),
  projectId: PROJECT_ID
});

const auth = getAuth(app);

Deno.serve(async (req) => {

  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders
    });
  }

  if (req.method !== "POST") {
    return responder({
      error: "Método no permitido."
    }, 405);
  }

  const authorization =
    req.headers.get("Authorization");

  if (!authorization?.startsWith("Bearer ")) {
    return responder({
      error: "Debes iniciar sesión."
    }, 401);
  }

  const token = authorization.slice(7);

  let identidad;

  try {

    identidad = await auth.verifyIdToken(token, true);

  } catch {

    return responder({
      error: "Token inválido o sesión expirada."
    }, 401);

  }

  try {

    const usuario = await auth.getUser(identidad.uid);

    if (usuario.disabled) {
      return responder({
        error: "Cuenta deshabilitada."
      }, 403);
    }

    if (usuario.customClaims?.role === "authenticated") {
      return responder({
        success: true,
        autorizado: true,
        mensaje: "El usuario ya estaba autorizado."
      });
    }

    await auth.setCustomUserClaims(usuario.uid, {
      ...(usuario.customClaims || {}),
      role: "authenticated"
    });

    return responder({
      success: true,
      autorizado: true,
      mensaje: "Usuario autorizado correctamente."
    });

  } catch (error) {

    console.error(
      "Error de autorización:",
      error instanceof Error ? error.name : "Error"
    );

    return responder({
      error: "No se pudo autorizar al usuario."
    }, 500);

  }

});
