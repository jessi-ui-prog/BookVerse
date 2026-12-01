

import { auth } from "./firebase-config.js";

import {
    SUPABASE_URL,
    SUPABASE_KEY
} from "./supabase-config.js";

const FUNCTION_URL =
    `${SUPABASE_URL}/functions/v1/administrar-archivos`;

// ==========================================
// COMUNICACIÓN CON LA EDGE FUNCTION
// ==========================================

async function ejecutarAccionAdministrativa(
    accion,
    parametros = {}
) {

    const usuario = auth.currentUser;

    if (!usuario) {
        throw new Error("Debes iniciar sesión.");
    }

    const token = await usuario.getIdToken();

    let respuesta;

    try {

        respuesta = await fetch(FUNCTION_URL, {

            method: "POST",

            headers: {
                "Authorization": `Bearer ${token}`,
                "apikey": SUPABASE_KEY,
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                ...parametros,
                accion
            }),

            signal: AbortSignal.timeout(90000)

        });

    } catch (error) {

        if (
            error.name === "TimeoutError" ||
            error.name === "AbortError"
        ) {

            if (accion !== "listar") {
                throw new Error(
                    "No se confirmó el resultado de la eliminación. " +
                    "Actualiza los datos antes de volver a intentarlo."
                );
            }

            throw new Error(
                "La consulta tardó demasiado. Intenta nuevamente."
            );
        }

        if (accion !== "listar") {
            throw new Error(
                "Se perdió la conexión con Supabase. " +
                "Actualiza los datos para comprobar el resultado."
            );
        }

        throw new Error(
            "No se pudo conectar con Supabase."
        );
    }

    const datos = await respuesta
        .json()
        .catch(() => ({}));

    // Comprobar que la sesión no haya cambiado.

    if (auth.currentUser?.uid !== usuario.uid) {

        throw new Error(
            "La sesión cambió durante la operación."
        );
    }

    // Gestionar errores de autenticación.

    if (respuesta.status === 401) {

        throw new Error(
            "Sesión inválida o expirada. " +
            "Inicia sesión nuevamente."
        );
    }

    // Gestionar errores de permisos.

    if (respuesta.status === 403) {

        throw new Error(
            "No tienes permisos de administrador."
        );
    }

    // Gestionar errores de la operación.

    if (!respuesta.ok || datos.success !== true) {

        throw new Error(
            datos.error ||
            `Error de Supabase (${respuesta.status}).`
        );
    }

    return datos;
}

// ==========================================
// CONSULTAR PANEL ADMINISTRATIVO
// ==========================================

export async function consultarAdministracion() {

    return ejecutarAccionAdministrativa("listar");
}

// ==========================================
// ELIMINAR PUBLICACIÓN
// ==========================================

export async function eliminarPublicacionAdmin(
    libroId,
    confirmar = false
) {

    if (
        typeof libroId !== "string" ||
        !libroId.trim() ||
        libroId.includes("/") ||
        libroId === "." ||
        libroId === ".." ||
        libroId.length > 500
    ) {

        throw new Error(
            "Identificador de publicación no válido."
        );
    }

    if (confirmar !== true) {

        throw new Error(
            "Debes confirmar la eliminación."
        );
    }

    return ejecutarAccionAdministrativa(
        "eliminar-publicacion",
        {
            libroId,
            confirmar: true
        }
    );
}

// ==========================================
// ELIMINAR ARCHIVO HUÉRFANO
// ==========================================

export async function eliminarHuerfanoAdmin(
    ruta,
    confirmar = false
) {

    if (
        typeof ruta !== "string" ||
        !ruta.trim() ||
        ruta.length > 500
    ) {

        throw new Error(
            "Ruta de archivo no válida."
        );
    }

    const partes = ruta.split("/");

    if (
        partes.length !== 2 ||
        partes.some(parte =>
            !parte ||
            parte === "." ||
            parte === ".." ||
            parte.includes("\\") ||
            parte.includes("\0")
        )
    ) {

        throw new Error(
            "La ruta del archivo no es válida."
        );
    }

    if (!/\.(pdf|epub)$/i.test(partes[1])) {

        throw new Error(
            "Solo se pueden eliminar archivos PDF o EPUB."
        );
    }

    if (confirmar !== true) {

        throw new Error(
            "Debes confirmar la eliminación."
        );
    }

    return ejecutarAccionAdministrativa(
        "eliminar-huerfano",
        {
            ruta,
            confirmar: true
        }
    );
}
