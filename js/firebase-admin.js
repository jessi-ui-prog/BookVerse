
import {
    auth,
    db
} from "./firebase-config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

import {
    consultarAdministracion,
    eliminarPublicacionAdmin,
    eliminarHuerfanoAdmin
} from "./firebase-admin-storage.js";

const $ = id => document.getElementById(id);

const LIMITE_REFERENCIA = 1000 * 1000 * 1000;

const SECCIONES = [
    "libros",
    "usuarios",
    "archivos",
    "huerfanos"
];

let autorizado = false;
let cargando = false;
let pestanaActual = "libros";
let versionSesion = 0;
let eliminando = false;
let operacionPendiente = null;

let datos = {
    estadisticas: {},
    usuarios: [],
    libros: [],
    archivos: [],
    archivosHuerfanos: []
};


// ======================================
// MENSAJES
// ======================================

function mostrarMensaje(texto, tipo = "") {

    $("msg").textContent = texto;

    $("msg").className =
        `mensaje ${tipo}`;
}


// ======================================
// FORMATO DE DATOS
// ======================================

function formatoBytes(bytes) {

    const cantidad = Number(bytes);

    if (!Number.isFinite(cantidad) || cantidad <= 0) {
        return "0 B";
    }

    if (cantidad < 1000) {
        return `${cantidad} B`;
    }

    if (cantidad < 1000000) {
        return `${(cantidad / 1000).toFixed(2)} KB`;
    }

    if (cantidad < 1000000000) {
        return `${(cantidad / 1000000).toFixed(2)} MB`;
    }

    return `${(cantidad / 1000000000).toFixed(2)} GB`;
}

function formatoFecha(fecha) {

    if (!fecha) {
        return "No disponible";
    }

    const valor = new Date(fecha);

    if (Number.isNaN(valor.getTime())) {
        return "No disponible";
    }

    return valor.toLocaleDateString("es-CO");
}

function normalizar(texto) {

    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function enlaceSeguro(enlace) {

    try {

        const url = new URL(enlace);

        if (url.protocol !== "https:") {
            return null;
        }

        return url.href;

    } catch {

        return null;
    }
}


// ======================================
// PROPIETARIOS
// ======================================

function obtenerPropietario(uid) {

    return datos.usuarios.find(
        usuario => usuario.uid === uid
    );
}

function nombrePropietario(uid) {

    if (!uid) {
        return "No identificado";
    }

    const usuario = obtenerPropietario(uid);

    return usuario?.nombre ||
           usuario?.correo ||
           uid;
}

function mostrarPropietario(uid) {

    const usuario = obtenerPropietario(uid);

    if (!usuario) {

        alert(
            "No se encontró un perfil asociado.\n\n" +
            "UID: " + (uid || "No disponible")
        );

        return;
    }

    alert(
        "Información del propietario\n\n" +
        "Nombre: " + (usuario.nombre || "No disponible") +
        "\nCorreo: " + (usuario.correo || "No disponible") +
        "\nUID: " + usuario.uid
    );
}


// ======================================
// ELEMENTOS HTML SEGUROS
// ======================================

function crearRegistro(titulo) {

    const registro = document.createElement("article");

    registro.className = "registro";

    const encabezado = document.createElement("h3");

    encabezado.textContent = titulo;

    registro.append(encabezado);

    return registro;
}

function agregarTexto(contenedor, etiqueta, valor) {

    const parrafo = document.createElement("p");

    const fuerte = document.createElement("strong");

    fuerte.textContent = `${etiqueta}: `;

    parrafo.append(
        fuerte,
        document.createTextNode(
            String(valor ?? "No disponible")
        )
    );

    contenedor.append(parrafo);
}

function crearAcciones() {

    const acciones = document.createElement("div");

    acciones.className = "registro-acciones";

    return acciones;
}

function crearBoton(texto, accion) {

    const boton = document.createElement("button");

    boton.className = "btn secundario";

    boton.textContent = texto;

    boton.addEventListener("click", accion);

    return boton;
}

function crearEnlace(texto, enlace) {

    const url = enlaceSeguro(enlace);

    if (!url) {
        return null;
    }

    const elemento = document.createElement("a");

    elemento.className = "btn secundario";

    elemento.textContent = texto;

    elemento.href = url;

    elemento.target = "_blank";

    elemento.rel = "noopener noreferrer";

    return elemento;
}

function mostrarVacio(contenedor, mensaje) {

    const elemento = document.createElement("div");

    elemento.className = "vacio";

    elemento.textContent = mensaje;

    contenedor.append(elemento);
}


// ======================================
// ESTADÍSTICAS
// ======================================

function actualizarEstadisticas() {

    const estadisticas = datos.estadisticas;

    $("total-usuarios").textContent =
        estadisticas.usuarios ?? 0;

    $("total-libros").textContent =
        estadisticas.publicaciones ?? 0;

    $("total-pdf").textContent =
        estadisticas.pdf ?? 0;

    $("total-epub").textContent =
        estadisticas.epub ?? 0;

    $("total-archivos").textContent =
        estadisticas.archivos ?? 0;

    $("total-huerfanos").textContent =
        estadisticas.huerfanos ?? 0;

    const espacio = Math.max(
        0,
        Number(estadisticas.almacenamiento) || 0
    );

    const porcentaje =
        (espacio / LIMITE_REFERENCIA) * 100;

    $("espacio-utilizado").textContent =
        formatoBytes(espacio);

    $("barra-almacenamiento").value =
        Math.min(porcentaje, 100);

    $("porcentaje-almacenamiento").textContent =
        `${porcentaje.toFixed(2)} % de la referencia utilizada`;
}


// ======================================
// BÚSQUEDA
// ======================================

function coincideBusqueda(...valores) {

    const busqueda = normalizar(
        $("buscar").value.trim()
    );

    if (!busqueda) {
        return true;
    }

    return valores.some(
        valor => normalizar(valor).includes(busqueda)
    );
}

function actualizarCantidad(cantidad) {

    $("cantidad-resultados").textContent =
        `${cantidad} resultado(s)`;
}


// ======================================
// PUBLICACIONES
// ======================================

function renderizarLibros() {

    const contenedor = $("libros");

    contenedor.replaceChildren();

    const libros = datos.libros.filter(libro =>

        coincideBusqueda(
            libro.titulo,
            libro.autor,
            libro.genero,
            libro.creadoPor,
            nombrePropietario(libro.creadoPor)
        )

    );

    actualizarCantidad(libros.length);

    if (!libros.length) {

        mostrarVacio(
            contenedor,
            "No se encontraron publicaciones."
        );

        return;
    }

    for (const libro of libros) {

        const registro = crearRegistro(
            libro.titulo || "Sin título"
        );

        agregarTexto(
            registro,
            "Autor",
            libro.autor || "No disponible"
        );

        agregarTexto(
            registro,
            "Género",
            libro.genero || "No disponible"
        );

        agregarTexto(
            registro,
            "Publicado por",
            nombrePropietario(libro.creadoPor)
        );

        agregarTexto(
            registro,
            "Visibilidad",
            libro.publico ? "Público" : "Privado"
        );

        const acciones = crearAcciones();

        const enlace = crearEnlace(
            "Ver archivo",
            libro.archivoURL
        );

        if (enlace) {
            acciones.append(enlace);
        }

        acciones.append(
            crearBoton(
                "Ver propietario",
                () => mostrarPropietario(libro.creadoPor)
            )
        );
        acciones.append(
            crearBotonEliminar(
                "🗑 Eliminar publicación",
                () => abrirModalEliminacion(
                 "publicacion",
                 libro
        )
    )
);
        registro.append(acciones);

        contenedor.append(registro);
    }
}


// ======================================
// USUARIOS
// ======================================

function renderizarUsuarios() {

    const contenedor = $("usuarios");

    contenedor.replaceChildren();

    const usuarios = datos.usuarios.filter(usuario =>

        coincideBusqueda(
            usuario.nombre,
            usuario.correo,
            usuario.uid
        )

    );

    actualizarCantidad(usuarios.length);

    if (!usuarios.length) {

        mostrarVacio(
            contenedor,
            "No se encontraron perfiles."
        );

        return;
    }

    for (const usuario of usuarios) {

        const registro = crearRegistro(
            usuario.nombre || "Usuario"
        );

        agregarTexto(
            registro,
            "Correo",
            usuario.correo || "No disponible"
        );

        agregarTexto(
            registro,
            "UID",
            usuario.uid
        );

        const cantidad = datos.libros.filter(
            libro => libro.creadoPor === usuario.uid
        ).length;

        agregarTexto(
            registro,
            "Publicaciones",
            cantidad
        );

        const acciones = crearAcciones();

        acciones.append(
            crearBoton("Ver publicaciones", () => {

                cambiarPestana("libros");

                $("buscar").value = usuario.uid;

                renderizarActual();
            })
        );

        registro.append(acciones);

        contenedor.append(registro);
    }
}


// ======================================
// ARCHIVOS DE SUPABASE
// ======================================

function rutaDesdeEnlace(enlace) {

    try {

        const url = new URL(enlace);

        const prefijo =
            "/storage/v1/object/public/libros/";

        if (
            url.origin !==
                "https://zhrjpdahqesjlzkovggq.supabase.co" ||
            !url.pathname.startsWith(prefijo)
        ) {
            return null;
        }

        return decodeURIComponent(
            url.pathname.slice(prefijo.length)
        );

    } catch {

        return null;
    }
}

function buscarPublicacionesArchivo(archivo) {

    return datos.libros.filter(libro =>

        rutaDesdeEnlace(libro.archivoURL) === archivo.ruta

    );
}

function renderizarArchivos(soloHuerfanos = false) {

    const contenedor = soloHuerfanos
        ? $("huerfanos")
        : $("archivos");

    contenedor.replaceChildren();

    const origen = soloHuerfanos
        ? datos.archivosHuerfanos
        : datos.archivos;

    const filtro = $("filtro-tipo").value;

    const archivos = origen.filter(archivo => {

        const publicaciones =
            buscarPublicacionesArchivo(archivo);

        const tipoCorrecto =
            filtro === "todos" ||
            archivo.tipo === filtro;

        return tipoCorrecto && coincideBusqueda(
            archivo.nombre,
            archivo.ruta,
            archivo.tipo,
            archivo.propietario,
            nombrePropietario(archivo.propietario),
            ...publicaciones.map(libro => libro.titulo)
        );
    });

    actualizarCantidad(archivos.length);

    if (!archivos.length) {

        mostrarVacio(
            contenedor,
            soloHuerfanos
                ? "No se encontraron posibles archivos huérfanos."
                : "No se encontraron archivos."
        );

        return;
    }

    for (const archivo of archivos) {

        const publicaciones =
            buscarPublicacionesArchivo(archivo);

        const titulo = publicaciones.length
            ? publicaciones.map(libro =>
                libro.titulo || "Sin título"
              ).join(" / ")
            : archivo.nombre;

        const registro = crearRegistro(titulo);

        const tipo = document.createElement("span");

        tipo.className = "tipo-archivo";

        tipo.textContent =
            (archivo.tipo || "Archivo").toUpperCase();

        registro.append(tipo);

        agregarTexto(
            registro,
            "Nombre en Storage",
            archivo.nombre
        );

        agregarTexto(
            registro,
            "Tamaño",
            formatoBytes(archivo.tamano)
        );

        agregarTexto(
            registro,
            "Propietario",
            nombrePropietario(archivo.propietario)
        );

        agregarTexto(
            registro,
            "Fecha de subida",
            formatoFecha(archivo.fecha)
        );

        agregarTexto(
            registro,
            "Estado",
            publicaciones.length
                ? "Asociado a una publicación"
                : "Sin publicación detectada"
        );

        const acciones = crearAcciones();

        const enlace = crearEnlace(
            "Abrir archivo",
            archivo.url
        );

        if (enlace) {
            acciones.append(enlace);
        }

        acciones.append(
            crearBoton(
                "Ver propietario",
                () => mostrarPropietario(archivo.propietario)
            )
        );
        if (soloHuerfanos) {

    acciones.append(
        crearBotonEliminar(
            "🗑 Eliminar archivo huérfano",
            () => abrirModalEliminacion(
                "huerfano",
                archivo
            )
        )
    );
}
        registro.append(acciones);

        contenedor.append(registro);
    }
}


// ======================================
// PESTAÑAS
// ======================================

function renderizarActual() {

    if (!autorizado) {
        return;
    }

    switch (pestanaActual) {

        case "libros":
            renderizarLibros();
            break;

        case "usuarios":
            renderizarUsuarios();
            break;

        case "archivos":
            renderizarArchivos(false);
            break;

        case "huerfanos":
            renderizarArchivos(true);
            break;
    }
}

function cambiarPestana(nombre) {

    if (!SECCIONES.includes(nombre)) {
        return;
    }

    pestanaActual = nombre;

    for (const seccion of SECCIONES) {

        $(`seccion-${seccion}`).hidden =
            seccion !== nombre;
    }

    document.querySelectorAll(".pestana")
        .forEach(boton => {

            const activa = boton.dataset.tab === nombre;

            boton.classList.toggle("activa", activa);

            boton.setAttribute(
                "aria-pressed",
                String(activa)
            );
        });

    const placeholders = {
        libros: "Buscar título, autor o propietario...",
        usuarios: "Buscar nombre, correo o UID...",
        archivos: "Buscar archivo, libro o propietario...",
        huerfanos: "Buscar posibles archivos huérfanos..."
    };

    $("buscar").placeholder = placeholders[nombre];

    $("buscar").value = "";

    $("filtro-tipo").value = "todos";

    $("filtro-tipo").hidden =
        nombre !== "archivos" &&
        nombre !== "huerfanos";

    renderizarActual();
}


// ======================================
// CARGAR DATOS
// ======================================

function limpiarDatos() {

    datos = {
        estadisticas: {},
        usuarios: [],
        libros: [],
        archivos: [],
        archivosHuerfanos: []
    };

    for (const seccion of SECCIONES) {
        $(seccion).replaceChildren();
    }

    $("contenido-admin").hidden = true;
}

async function cargar() {

    if (!autorizado || cargando) {
        return;
    }

    const sesion = versionSesion;

    cargando = true;

    $("recargar").disabled = true;

    mostrarMensaje(
        "Consultando Firebase y Supabase..."
    );

    try {

        const respuesta =
            await consultarAdministracion();

        if (
            sesion !== versionSesion ||
            !autorizado
        ) {
            return;
        }

        datos = {

            estadisticas:
                respuesta.estadisticas || {},

            usuarios:
                respuesta.usuarios || [],

            libros:
                respuesta.libros || [],

            archivos:
                respuesta.archivos || [],

            archivosHuerfanos:
                respuesta.archivosHuerfanos || []
        };

        actualizarEstadisticas();

        $("contenido-admin").hidden = false;

        renderizarActual();

        mostrarMensaje(
            "Datos actualizados correctamente.",
            "exito"
        );

    } catch (error) {

        if (sesion !== versionSesion) {
            return;
        }

        limpiarDatos();

        mostrarMensaje(
            "Error de carga: " + error.message,
            "error"
        );

    } finally {

        if (sesion === versionSesion) {

            cargando = false;

            $("recargar").disabled = false;
        }
    }
}


// ======================================
// EVENTOS
// ======================================

document.querySelectorAll(".pestana")
    .forEach(boton => {

        boton.addEventListener("click", () => {

            cambiarPestana(boton.dataset.tab);
        });
    });

$("buscar").addEventListener(
    "input",
    renderizarActual
);

$("filtro-tipo").addEventListener(
    "change",
    renderizarActual
);

$("recargar").addEventListener(
    "click",
    () => {

        if (!eliminando) {
            cargar();
        }
    }
);
$("salir").addEventListener("click", async () => {

    $("salir").disabled = true;

    try {

        await signOut(auth);

        location.replace("../login/index.html");

    } catch {

        mostrarMensaje(
            "No se pudo cerrar la sesión.",
            "error"
        );

        $("salir").disabled = false;
    }
});


// ======================================
// SEGURIDAD ADMINISTRATIVA
// ======================================

onAuthStateChanged(auth, async usuario => {

    const sesion = ++versionSesion;

    autorizado = false;

cargando = false;

eliminando = false;

operacionPendiente = null;

if ($("modal-confirmacion").open) {
    $("modal-confirmacion").close();
}

$("modal-progreso").hidden = true;
$("modal-cancelar").disabled = false;
$("modal-eliminar").disabled = true;

$("recargar").disabled = false;
$("salir").disabled = false;

limpiarDatos();

    if (!usuario) {

        location.replace("../login/index.html");

        return;
    }

    mostrarMensaje(
        "Verificando permisos administrativos..."
    );

    try {

        const administrador = await getDoc(

            doc(
                db,
                "administradores",
                usuario.uid
            )

        );

        if (sesion !== versionSesion) {
            return;
        }

        if (
            !administrador.exists() ||
            administrador.data()?.activo !== true
        ) {

            location.replace("../usuario/dashboard.html");

            return;
        }

        autorizado = true;

        cambiarPestana("libros");

        await cargar();

    } catch (error) {

        if (sesion !== versionSesion) {
            return;
        }

        autorizado = false;

        limpiarDatos();

        mostrarMensaje(
            "No se pudo verificar el acceso: " +
            error.message,
            "error"
        );
    }
});

// ==========================================
// ELIMINACIONES ADMINISTRATIVAS
// ==========================================

function crearBotonEliminar(texto, accion) {

    const boton = crearBoton(texto, accion);

    boton.className = "btn peligro";

    boton.disabled = eliminando;

    return boton;
}
function abrirModalEliminacion(tipo, elemento) {

    if (!autorizado || eliminando || cargando) {
        return;
    }

    const modal = $("modal-confirmacion");

    if (modal.open) {
        return;
    }

    const esLibro = tipo === "publicacion";

    const identificador = esLibro
        ? elemento.id
        : elemento.ruta;

    if (
        typeof identificador !== "string" ||
        !identificador.trim()
    ) {

        mostrarMensaje(
            "No se encontró el identificador del elemento.",
            "error"
        );

        return;
    }

    operacionPendiente = {
        tipo,
        identificador,
        sesion: versionSesion,
        uid: auth.currentUser?.uid
    };

    $("modal-titulo").textContent = esLibro
        ? "¿Eliminar publicación?"
        : "¿Eliminar archivo huérfano?";

    $("modal-descripcion").textContent =
        "Estás a punto de eliminar:";

    $("modal-elemento").textContent = esLibro
        ? elemento.titulo || "Sin título"
        : elemento.nombre || elemento.ruta;

    $("modal-detalle").textContent = esLibro
        ? "Se eliminará la publicación. Su archivo asociado " +
          "podrá conservarse si está siendo utilizado por otro libro."
        : "El archivo se eliminará permanentemente de Supabase " +
          "si el servidor confirma que no está asociado a una publicación.";

    $("modal-error").hidden = true;
    $("modal-error").textContent = "";

    $("modal-progreso").hidden = true;

    $("modal-cancelar").disabled = false;
    $("modal-eliminar").disabled = false;

    $("modal-eliminar").textContent =
        "Eliminar definitivamente";

    modal.showModal();

    $("modal-cancelar").focus();
}

function cerrarModalEliminacion() {

    if (eliminando) {
        return;
    }

    operacionPendiente = null;

    $("modal-confirmacion").close();
}

function mismaSesion(operacion) {

    return autorizado &&
        operacion.sesion === versionSesion &&
        operacion.uid === auth.currentUser?.uid;
}

async function confirmarEliminacion() {

    if (
        !autorizado ||
        eliminando ||
        cargando ||
        !operacionPendiente
    ) {
        return;
    }

    const operacion = operacionPendiente;

    if (!mismaSesion(operacion)) {

        cerrarModalEliminacion();

        mostrarMensaje(
            "La sesión ha cambiado.",
            "error"
        );

        return;
    }

    eliminando = true;

    $("modal-cancelar").disabled = true;
    $("modal-eliminar").disabled = true;

    $("recargar").disabled = true;
    $("salir").disabled = true;

    $("modal-error").hidden = true;
    $("modal-progreso").hidden = false;

    $("modal-progreso-texto").textContent =
        "Procesando eliminación...";

    $("modal-eliminar").textContent =
        "Eliminando...";

    let mensajeFinal = "";
    let tipoMensaje = "exito";

    try {

        let respuesta;

        if (operacion.tipo === "publicacion") {

            respuesta = await eliminarPublicacionAdmin(
                operacion.identificador,
                true
            );

        } else {

            respuesta = await eliminarHuerfanoAdmin(
                operacion.identificador,
                true
            );
        }

        if (!mismaSesion(operacion)) {
            return;
        }

        mensajeFinal =
            respuesta.advertencia ||
            respuesta.mensaje ||
            "Operación completada correctamente.";

        if (respuesta.advertencia) {
            tipoMensaje = "advertencia";
        }

    } catch (error) {

        mensajeFinal =
            "Resultado de la operación: " +
            error.message;

        tipoMensaje = "error";

    } finally {

        if (mismaSesion(operacion)) {

            $("modal-progreso-texto").textContent =
                "Actualizando información...";

            await cargar();

            if (mismaSesion(operacion)) {

                const cargaCorrecta =
                    !$("contenido-admin").hidden;

                eliminando = false;

                operacionPendiente = null;

                $("modal-progreso").hidden = true;

                $("modal-confirmacion").close();

                $("recargar").disabled = false;
                $("salir").disabled = false;

                renderizarActual();

                if (!cargaCorrecta) {

                    mensajeFinal +=
                        " No se pudieron actualizar los datos. " +
                        "Pulsa Actualizar datos antes de intentar otra eliminación.";

                    tipoMensaje = "advertencia";
                }

                mostrarMensaje(
                    mensajeFinal,
                    tipoMensaje
                );
            }
        }
    }
}


// ==========================================
// EVENTOS DE LA VENTANA
// ==========================================

$("modal-cancelar").addEventListener(
    "click",
    cerrarModalEliminacion
);

$("modal-eliminar").addEventListener(
    "click",
    confirmarEliminacion
);

$("modal-confirmacion").addEventListener(
    "cancel",
    evento => {

        evento.preventDefault();

        if (!eliminando) {
            cerrarModalEliminacion();
        }
    }
);

$("modal-confirmacion").addEventListener(
    "click",
    evento => {

        if (
            evento.target === $("modal-confirmacion") &&
            !eliminando
        ) {
            cerrarModalEliminacion();
        }
    }
);
