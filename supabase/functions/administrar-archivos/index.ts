
import { initializeApp, cert, getApps } from "npm:firebase-admin@13/app";
import { getAuth } from "npm:firebase-admin@13/auth";
import { initializeFirestore } from "npm:firebase-admin@13/firestore";
import { createClient } from "npm:@supabase/supabase-js@2";

const PROJECT_ID = "bookverse-3fdca";
const BUCKET = "libros";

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

// ==========================================
// CONFIGURACIÓN DE FIREBASE
// ==========================================

const secreto = Deno.env.get("FIREBASE_SERVICE_ACCOUNT");

if (!secreto) {
  throw new Error("Falta FIREBASE_SERVICE_ACCOUNT.");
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

const db = initializeFirestore(app, {
  preferRest: true
});

// ==========================================
// CONFIGURACIÓN DE SUPABASE
// ==========================================

const supabaseURL = Deno.env.get("SUPABASE_URL");
const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

if (!supabaseURL || !supabaseKey) {
  throw new Error("Faltan las credenciales de Supabase.");
}

const supabase = createClient(
  supabaseURL,
  supabaseKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  }
);

const STORAGE_ORIGIN = new URL(supabaseURL).origin;
const STORAGE_PREFIX = "/storage/v1/object/public/libros/";

// ==========================================
// VALIDACIÓN DE RUTAS
// ==========================================

function rutaValida(ruta: unknown): ruta is string {
  if (typeof ruta !== "string" || ruta.length > 500) {
    return false;
  }

  const partes = ruta.split("/");

  if (partes.length !== 2) {
    return false;
  }

  const [propietario, archivo] = partes;

  if (!propietario || !archivo) {
    return false;
  }

  if (
    partes.some(p =>
      p === "." ||
      p === ".." ||
      p.includes("\\") ||
      p.includes("\0")
    )
  ) {
    return false;
  }

  if (archivo === ".emptyFolderPlaceholder") {
    return false;
  }

  return /\.(pdf|epub)$/i.test(archivo);
}

function obtenerRutaStorage(enlace: unknown): string | null {
  if (typeof enlace !== "string" || !enlace) {
    return null;
  }

  try {
    const url = new URL(enlace);

    if (
      url.origin !== STORAGE_ORIGIN ||
      !url.pathname.startsWith(STORAGE_PREFIX)
    ) {
      return null;
    }

    const ruta = decodeURIComponent(
      url.pathname.slice(STORAGE_PREFIX.length)
    );

    return rutaValida(ruta) ? ruta : null;

  } catch {
    return null;
  }
}

// ==========================================
// LISTAR CONTENIDO DE SUPABASE
// ==========================================

async function listarContenido(carpeta = "") {
  const resultado = [];
  let offset = 0;
  const limit = 100;

  while (true) {
    const { data, error } = await supabase.storage
      .from(BUCKET)
      .list(carpeta, {
        limit,
        offset,
        sortBy: {
          column: "name",
          order: "asc"
        }
      });

    if (error) {
      throw new Error(error.message);
    }

    resultado.push(...(data ?? []));

    if (!data || data.length < limit) {
      break;
    }

    offset += limit;
  }

  return resultado;
}

// ==========================================
// LISTAR ARCHIVOS
// ==========================================

async function listarArchivos() {
  const archivos = [];
  const carpetas = await listarContenido();

  for (const carpeta of carpetas) {
    if (carpeta.id !== null) {
      continue;
    }

    const contenido = await listarContenido(carpeta.name);

    for (const archivo of contenido) {

      if (
        !archivo.id ||
        archivo.name === ".emptyFolderPlaceholder"
      ) {
        continue;
      }

      const ruta = `${carpeta.name}/${archivo.name}`;

      const { data } = supabase.storage
        .from(BUCKET)
        .getPublicUrl(ruta);

      archivos.push({
        nombre: archivo.name,
        ruta,
        propietario: carpeta.name,
        tipo: archivo.name.split(".").pop()?.toLowerCase(),
        tamano: Number(archivo.metadata?.size ?? 0),
        fecha: archivo.created_at,
        url: data.publicUrl
      });
    }
  }

  return archivos;
}

// ==========================================
// COMPROBAR REFERENCIAS DE UN ARCHIVO
// ==========================================

async function buscarReferencias(ruta: string) {
  const snapshot = await db.collection("libros").get();

  return snapshot.docs.filter(doc => {
    return obtenerRutaStorage(
      doc.data().archivoURL
    ) === ruta;
  });
}

// ==========================================
// ELIMINAR ARCHIVO DE SUPABASE
// ==========================================

async function eliminarArchivoStorage(ruta: string) {
  if (!rutaValida(ruta)) {
    throw new Error("Ruta de archivo no válida.");
  }

  const { data, error } = await supabase.storage
    .from(BUCKET)
    .remove([ruta]);

  if (error) {
    throw new Error(error.message);
  }

  return Array.isArray(data) && data.length > 0;
}

// ==========================================
// ELIMINAR PUBLICACIÓN
// ==========================================

async function eliminarPublicacion(
  libroId: unknown,
  administradorUid: string
) {

  if (
    typeof libroId !== "string" ||
    !libroId.trim() ||
    libroId.includes("/") ||
    libroId === "." ||
    libroId === ".." ||
    libroId.length > 500
  ) {
    return responder({
      error: "Identificador de publicación no válido."
    }, 400);
  }

  const referencia = db.collection("libros").doc(libroId);
  const documento = await referencia.get();

  if (!documento.exists) {
    return responder({
      error: "La publicación no existe."
    }, 404);
  }

  const libro = documento.data()!;
  const ruta = obtenerRutaStorage(libro.archivoURL);

  // Eliminar primero la publicación.
  // La precondición evita borrar una versión modificada
  // después de haber consultado el documento.

  await referencia.delete({
    lastUpdateTime: documento.updateTime!
  });

  let archivoEliminado = false;
  let archivoConservado = false;
  let advertencia = "";

  if (ruta) {

    try {

      // Comprobar que el archivo pertenece al autor
      // de la publicación.

      const propietario = ruta.split("/")[0];

      if (propietario !== libro.creadoPor) {

        archivoConservado = true;

        advertencia =
          "El archivo se conservó porque su propietario " +
          "no coincide con el creador de la publicación.";

      } else {

        // Revisar si otro libro utiliza el mismo archivo.

        const referencias = await buscarReferencias(ruta);

        if (referencias.length > 0) {

          archivoConservado = true;

          advertencia =
            "El archivo se conservó porque está asociado " +
            "a otra publicación.";

        } else {

          archivoEliminado =
            await eliminarArchivoStorage(ruta);

          if (!archivoEliminado) {
            advertencia =
              "La publicación fue eliminada, pero no se " +
              "confirmó la eliminación del archivo.";
          }
        }
      }

    } catch (error) {

      console.error(
        "Error al limpiar archivo:",
        error instanceof Error
          ? error.message
          : String(error)
      );

      advertencia =
        "La publicación fue eliminada, pero no se pudo " +
        "completar la limpieza del archivo. Revisa Huérfanos.";
    }

  } else if (libro.archivoURL) {

    archivoConservado = true;

    advertencia =
      "El enlace no corresponde a un archivo válido " +
      "del almacenamiento de BookVerse.";
  }

  console.info("Eliminación administrativa", {
    administrador: administradorUid,
    libroId,
    archivoEliminado,
    archivoConservado
  });

  return responder({
    success: true,
    publicacionEliminada: true,
    archivoEliminado,
    archivoConservado,
    advertencia,
    mensaje: advertencia ||
      "Publicación eliminada correctamente."
  });
}

// ==========================================
// ELIMINAR ARCHIVO HUÉRFANO
// ==========================================

async function eliminarHuerfano(
  ruta: unknown,
  administradorUid: string
) {

  if (!rutaValida(ruta)) {
    return responder({
      error: "Ruta de archivo no válida."
    }, 400);
  }

  const [propietario, nombre] = ruta.split("/");

  const contenido = await listarContenido(propietario);

  const archivo = contenido.find(
    item => item.id && item.name === nombre
  );

  if (!archivo) {
    return responder({
      error: "El archivo no existe."
    }, 404);
  }

  // Evitar eliminar archivos que todavía podrían
  // estar en proceso de publicación.

  const fechaCreacion = Date.parse(
    archivo.created_at ?? ""
  );

  const tiempoMinimo = 10 * 60 * 1000;

  if (
    !Number.isFinite(fechaCreacion) ||
    Date.now() - fechaCreacion < tiempoMinimo
  ) {
    return responder({
      error:
        "El archivo es reciente o no tiene una fecha " +
        "válida. No se puede eliminar todavía."
    }, 409);
  }

  // Verificar nuevamente las referencias en Firestore.

  const referencias = await buscarReferencias(ruta);

  if (referencias.length > 0) {
    return responder({
      error:
        "El archivo está asociado a una publicación " +
        "y no puede eliminarse como huérfano."
    }, 409);
  }

  const eliminado = await eliminarArchivoStorage(ruta);

  if (!eliminado) {
    return responder({
      error: "No se confirmó la eliminación del archivo."
    }, 500);
  }

  console.info("Archivo huérfano eliminado", {
    administrador: administradorUid,
    ruta
  });

  return responder({
    success: true,
    archivoEliminado: true,
    mensaje: "Archivo huérfano eliminado correctamente."
  });
}

// ==========================================
// CONSULTAR INFORMACIÓN DEL PANEL
// ==========================================

async function listarPanel() {

  const [archivos, librosSnapshot, usuariosSnapshot] =
    await Promise.all([
      listarArchivos(),
      db.collection("libros").get(),
      db.collection("usuarios").get()
    ]);

  const libros = librosSnapshot.docs.map(doc => ({
    ...doc.data(),
    id: doc.id
  }));

  const usuarios = usuariosSnapshot.docs.map(doc => ({
    uid: doc.id,
    nombre: doc.data().nombre ?? "",
    correo: doc.data().correo ?? ""
  }));

  const rutasPublicadas = new Set<string>();

  for (const libro of librosSnapshot.docs) {

    const ruta = obtenerRutaStorage(
      libro.data().archivoURL
    );

    if (ruta) {
      rutasPublicadas.add(ruta);
    }
  }

  const archivosHuerfanos = archivos.filter(
    archivo => !rutasPublicadas.has(archivo.ruta)
  );

  const almacenamiento = archivos.reduce(
    (total, archivo) => total + archivo.tamano,
    0
  );

  return responder({
    success: true,

    estadisticas: {
      usuarios: usuarios.length,
      publicaciones: libros.length,
      archivos: archivos.length,
      pdf: archivos.filter(a => a.tipo === "pdf").length,
      epub: archivos.filter(a => a.tipo === "epub").length,
      almacenamiento,
      huerfanos: archivosHuerfanos.length
    },

    usuarios,
    libros,
    archivos,
    archivosHuerfanos
  });
}

// ==========================================
// SERVIDOR PRINCIPAL
// ==========================================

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

  // Verificar identidad de Firebase.

  const authorization = req.headers.get("Authorization");

  if (!authorization?.startsWith("Bearer ")) {
    return responder({
      error: "Debes iniciar sesión."
    }, 401);
  }

  let identidad;

  try {

    identidad = await auth.verifyIdToken(
      authorization.slice(7),
      true
    );

  } catch {

    return responder({
      error: "Token inválido o sesión expirada."
    }, 401);
  }

  try {

    // Verificar permisos administrativos.

    const administrador = await db
      .collection("administradores")
      .doc(identidad.uid)
      .get();

    if (
      !administrador.exists ||
      administrador.data()?.activo !== true
    ) {
      return responder({
        error: "No tienes permisos de administrador."
      }, 403);
    }

    const cuerpo = await req.json().catch(() => null);

    if (!cuerpo) {
      return responder({
        error: "Solicitud no válida."
      }, 400);
    }

    // Ejecutar la acción solicitada.

    switch (cuerpo.accion) {

      case "listar":

        return await listarPanel();

      case "eliminar-publicacion":

        if (cuerpo.confirmar !== true) {
          return responder({
            error: "Debes confirmar la eliminación."
          }, 400);
        }

        return await eliminarPublicacion(
          cuerpo.libroId,
          identidad.uid
        );

      case "eliminar-huerfano":

        if (cuerpo.confirmar !== true) {
          return responder({
            error: "Debes confirmar la eliminación."
          }, 400);
        }

        return await eliminarHuerfano(
          cuerpo.ruta,
          identidad.uid
        );

      default:

        return responder({
          error: "Acción no válida."
        }, 400);
    }

  } catch (error) {

    console.error(
      "Error administrativo:",
      error instanceof Error
        ? error.message
        : String(error)
    );

    console.error(
      "Código del error:",
      (error as any)?.code ?? "Sin código"
    );

    return responder({
      error: "No se pudo completar la operación."
    }, 500);
  }
});
