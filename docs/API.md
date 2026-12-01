
# 🦉 BookVerse — Documentación de la API

## Información académica

| Información | Descripción |
|---|---|
| Proyecto | BookVerse — Biblioteca virtual |
| Integrantes | Jessica Lorena Arias Bueno y Santiago Cuesta Naranjo |
| Institución | Universitaria Tecnológica de Santander |
| Programa | Tecnología en Desarrollo de Sistemas Informáticos |
| Asignatura | Programación WEB |
| Grupo | E191 |
| Docente | Carlos Adolfo Beltrán Castro |
| Fecha | 1 de diciembre de 2026 |

---

## 1. Introducción

BookVerse implementa una API HTTP propia mediante
Supabase Edge Functions, cuyo propósito es establecer
la comunicación entre la interfaz web, la base de datos
y los servicios de almacenamiento.

La API permite ejecutar operaciones que requieren
validaciones de seguridad y permisos especiales desde
un entorno de backend independiente del navegador.

Las solicitudes se realizan mediante Fetch API y las
respuestas se reciben en formato JSON.

La implementación utiliza un modelo orientado a acciones
mediante solicitudes POST, por lo que no corresponde
estrictamente a una API REST orientada a recursos.

---

## 2. Objetivo de la API

Proporcionar servicios de backend que permitan gestionar
la autorización de usuarios, consultar información
administrativa y realizar operaciones sobre publicaciones
y archivos digitales de manera controlada.

### Objetivos específicos

- Establecer comunicación entre frontend y backend.
- Procesar solicitudes HTTP.
- Intercambiar información mediante JSON.
- Validar la identidad de los usuarios.
- Comprobar los permisos administrativos.
- Consultar información de Firebase y Supabase.
- Gestionar la eliminación de publicaciones y archivos.
- Evitar la exposición de credenciales privadas.

---

## 3. Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| TypeScript | Lenguaje de programación del backend |
| Deno | Entorno de ejecución |
| Supabase Edge Functions | Despliegue de la API |
| Firebase Admin SDK | Validación de usuarios y acceso a Firestore |
| Cloud Firestore | Gestión de información |
| Supabase Storage | Almacenamiento de archivos |
| Fetch API | Consumo de servicios HTTP |
| JSON | Intercambio de información |
| JWT | Validación de identidad |

---

## 4. Arquitectura de comunicación

```mermaid
flowchart TD
    U[Usuario o administrador] --> F[Frontend BookVerse]
    F --> AUTH[Firebase Authentication]
    AUTH --> TOKEN[Token JWT]
    TOKEN --> F
    F --> HTTP[Solicitud HTTP mediante Fetch]
    HTTP --> API[API propia - Edge Functions]
    API --> VALIDAR[Validacion de identidad y permisos]
    VALIDAR --> DB[Cloud Firestore]
    VALIDAR --> STORAGE[Supabase Storage]
    DB --> RESP[Respuesta JSON]
    STORAGE --> RESP
    RESP --> F
```

### Funcionamiento general

1. El usuario inicia sesión.
2. Firebase proporciona un token de identidad.
3. El frontend realiza una solicitud HTTP.
4. La API recibe y valida la solicitud.
5. El backend comprueba los permisos.
6. Se ejecuta la operación correspondiente.
7. La API devuelve una respuesta JSON.
8. El frontend presenta el resultado.

---

## 5. Dirección base

La API se encuentra desplegada en Supabase.

```text
https://<proyecto-supabase>.supabase.co/functions/v1/
```

Las solicitudes utilizan los siguientes encabezados:

```http
Authorization: Bearer <FIREBASE_ID_TOKEN>
apikey: <SUPABASE_PUBLIC_KEY>
Content-Type: application/json
```

Los valores de autenticación deben obtenerse mediante
los mecanismos correspondientes de la aplicación.

---

## 6. Endpoints disponibles

| Método | Endpoint | Descripción |
|---|---|---|
| POST | /autorizar-usuario | Autorizar usuarios para utilizar el almacenamiento |
| POST | /administrar-archivos | Consultar y gestionar información administrativa |

---

## 7. Endpoint de autorización

### POST /autorizar-usuario

Permite verificar la identidad de un usuario autenticado
y asignar los permisos necesarios para utilizar
Supabase Storage.

### Proceso

1. Recibir el token de Firebase.
2. Verificar la autenticidad del token.
3. Comprobar la cuenta del usuario.
4. Asignar el rol necesario para el almacenamiento.
5. Devolver el resultado de la autorización.

### Respuesta exitosa

```json
{
  "success": true,
  "autorizado": true
}
```

Esta autorización no concede permisos administrativos
dentro de BookVerse.

---

## 8. Endpoint administrativo

### POST /administrar-archivos

Permite ejecutar operaciones administrativas sobre
los datos y archivos de BookVerse.

La función verifica que el usuario se encuentre
autenticado y que tenga permisos administrativos activos.

### Acciones disponibles

| Acción | Descripción |
|---|---|
| listar | Consultar información administrativa |
| eliminar-publicacion | Eliminar una publicación |
| eliminar-huerfano | Eliminar un archivo sin publicación asociada |

---

## 9. Consulta administrativa

### Acción: listar

Permite consultar perfiles de usuarios, publicaciones,
archivos digitales, archivos huérfanos y estadísticas.

### Solicitud

```json
{
  "accion": "listar"
}
```

### Respuesta ilustrativa

```json
{
  "success": true,
  "estadisticas": {
    "usuarios": 3,
    "publicaciones": 0,
    "pdf": 0,
    "epub": 0,
    "archivos": 0,
    "huerfanos": 0,
    "almacenamiento": 0
  },
  "usuarios": [],
  "libros": [],
  "archivos": [],
  "archivosHuerfanos": []
}
```

Los valores son ilustrativos y no corresponden
necesariamente al estado actual de la plataforma.

La respuesta real incluye los registros disponibles
en los servicios de BookVerse.

---

## 10. Eliminación administrativa de publicaciones

### Acción: eliminar-publicacion

Permite eliminar una publicación mediante su identificador.

### Solicitud

```json
{
  "accion": "eliminar-publicacion",
  "libroId": "<ID_DEL_LIBRO>",
  "confirmar": true
}
```

### Validaciones

- Identidad del usuario.
- Permisos administrativos activos.
- Identificador válido.
- Existencia de la publicación.
- Confirmación de la operación.
- Validación de la ruta del archivo.
- Comprobación de otras publicaciones asociadas.

### Respuesta exitosa de ejemplo

```json
{
  "success": true,
  "publicacionEliminada": true,
  "archivoEliminado": true,
  "archivoConservado": false,
  "advertencia": "",
  "mensaje": "Publicación eliminada correctamente."
}
```

La función puede conservar el archivo si se encuentra
asociado a otra publicación o si no cumple las
condiciones necesarias para eliminarlo.

Las operaciones en Firestore y Supabase son
independientes y no constituyen una transacción
atómica entre ambos servicios.

---

## 11. Eliminación de archivos huérfanos

### Acción: eliminar-huerfano

Permite eliminar archivos almacenados en Supabase que
no tienen publicaciones asociadas en Firestore.

### Solicitud

```json
{
  "accion": "eliminar-huerfano",
  "ruta": "<UID>/<ARCHIVO>.pdf",
  "confirmar": true
}
```

### Validaciones

- Usuario autenticado.
- Permisos administrativos activos.
- Ruta válida.
- Existencia del archivo.
- Ausencia de publicaciones asociadas.
- Antigüedad mínima de diez minutos.
- Confirmación de la eliminación.

### Respuesta exitosa de ejemplo

```json
{
  "success": true,
  "archivoEliminado": true,
  "mensaje": "Archivo huérfano eliminado correctamente."
}
```

---

## 12. Consumo de la API mediante Fetch

El frontend utiliza Fetch para realizar solicitudes
HTTP al backend.

Ejemplo simplificado:

```javascript
async function consultarAdministracion(
    supabaseURL,
    clavePublica,
    tokenFirebase
) {
    const respuesta = await fetch(
        `${supabaseURL}/functions/v1/administrar-archivos`,
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${tokenFirebase}`,
                "apikey": clavePublica,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                accion: "listar"
            })
        }
    );

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(
            datos.error || "Error en la solicitud"
        );
    }

    return datos;
}
```

### Elementos utilizados

| Elemento | Función |
|---|---|
| fetch() | Realizar la solicitud HTTP |
| POST | Enviar información al servidor |
| headers | Configurar autenticación y contenido |
| JSON.stringify() | Convertir objetos a JSON |
| await | Esperar operaciones asíncronas |
| response.json() | Interpretar la respuesta |
| response.ok | Verificar el resultado HTTP |
| throw Error | Gestionar errores |

---

## 13. Códigos de respuesta HTTP

| Código | Estado | Descripción |
|---|---|---|
| 200 | OK | Operación exitosa |
| 400 | Bad Request | Solicitud incorrecta |
| 401 | Unauthorized | Autenticación inválida |
| 403 | Forbidden | Permisos insuficientes |
| 404 | Not Found | Recurso no encontrado |
| 409 | Conflict | Conflicto o restricción de la operación |
| 500 | Internal Server Error | Error interno |

---

## 14. Seguridad

La API implementa diferentes mecanismos de seguridad:

- Validación de tokens JWT de Firebase.
- Verificación de identidad.
- Comprobación de permisos administrativos.
- Validación de parámetros.
- Confirmación de operaciones destructivas.
- Protección de archivos asociados a publicaciones.
- Restricción de archivos huérfanos recientes.
- Manejo de errores.
- Almacenamiento privado de credenciales del servidor.

Las claves privadas no deben exponerse en el frontend
ni almacenarse en el repositorio.

La función administrativa verifica los permisos en
el servidor, independientemente de los controles
visuales del frontend.

---

## 15. Diagrama de secuencia

```mermaid
sequenceDiagram
    actor A as Administrador
    participant F as Frontend
    participant AUTH as Firebase Auth
    participant API as Edge Function
    participant DB as Firestore
    participant ST as Supabase Storage

    A->>F: Solicitar informacion administrativa
    F->>AUTH: Obtener token
    AUTH-->>F: Token JWT
    F->>API: POST accion listar
    API->>AUTH: Verificar token
    API->>DB: Comprobar administrador activo
    API->>DB: Consultar usuarios y libros
    API->>ST: Consultar archivos
    DB-->>API: Informacion
    ST-->>API: Archivos y metadatos
    API-->>F: Respuesta JSON
    F-->>A: Mostrar estadisticas
```

---

## 16. Ubicación del código fuente

```text
BookVerse/
├── js/
│   ├── firebase-autorizacion.js
│   ├── firebase-admin-storage.js
│   ├── firebase-admin.js
│   └── supabase-config.js
└── supabase/
    └── functions/
        ├── autorizar-usuario/
        │   └── index.ts
        └── administrar-archivos/
            └── index.ts
```

### Archivos principales

| Archivo | Responsabilidad |
|---|---|
| firebase-autorizacion.js | Solicitar autorización de almacenamiento |
| firebase-admin-storage.js | Consumir la API administrativa |
| firebase-admin.js | Gestionar la interfaz administrativa |
| supabase-config.js | Configurar la conexión con Supabase |
| autorizar-usuario/index.ts | Backend de autorización |
| administrar-archivos/index.ts | Backend administrativo |

---

## 17. Pruebas realizadas

| Prueba | Resultado |
|---|---|
| Autorización automática de usuarios | Exitoso |
| Consulta administrativa | Exitoso |
| Obtención de estadísticas | Exitoso |
| Consulta de archivos PDF y EPUB | Exitoso |
| Eliminación administrativa de PDF | Exitoso |
| Eliminación administrativa de EPUB | Exitoso |
| Actualización de Firestore | Exitoso |
| Eliminación de archivos en Supabase | Exitoso |
| Detección de archivos huérfanos | Exitoso |
| Protección de archivos recientes | Exitoso |
| Eliminación de archivos huérfanos | Exitoso |
| Actualización de estadísticas | Exitoso |
| Restricción del panel a usuarios normales | Exitoso |
| Revocación de acceso al panel | Exitoso |

Los resultados corresponden a pruebas funcionales
manuales realizadas durante el desarrollo.

Las pruebas directas de acceso no autorizado a los
endpoints y una auditoría integral de seguridad
requieren verificaciones adicionales.

---

## 18. Diferencias frente a una API REST tradicional

BookVerse utiliza una API HTTP propia orientada a
acciones mediante solicitudes POST.

| Característica | API REST tradicional | BookVerse |
|---|---|---|
| Comunicación | HTTP | HTTP |
| Intercambio de datos | JSON | JSON |
| Backend | Diversas tecnologías | Supabase Edge Functions |
| Métodos | GET, POST, PUT, DELETE | Principalmente POST |
| Organización | Recursos | Acciones |
| Base de datos | Relacional o NoSQL | Firestore |
| Consumo | Cliente HTTP | Fetch |
| Despliegue | Local o nube | Nube |

La implementación permite aplicar conceptos de
comunicación cliente-servidor, procesamiento de
solicitudes, autenticación y gestión de respuestas.

No utiliza Node.js, Express y SQLite como arquitectura
del backend de la actividad académica independiente.

---

## 19. Conclusiones

La implementación de la API de BookVerse permitió
integrar servicios de backend personalizados con
una aplicación web desarrollada mediante JavaScript.

El uso de Supabase Edge Functions permitió centralizar
operaciones administrativas, validar identidades y
gestionar información distribuida entre Firestore
y Supabase Storage.

Mediante Fetch API se estableció la comunicación
entre el frontend y el backend, utilizando solicitudes
HTTP y respuestas en formato JSON.

La solución representa una aplicación práctica de
los conceptos de programación web, servicios en la
nube y arquitectura cliente-servidor.

---

## 20. Referencias

- Supabase Edge Functions:
  https://supabase.com/docs/guides/functions

- Firebase Admin SDK:
  https://firebase.google.com/docs/admin/setup

- Firebase Authentication:
  https://firebase.google.com/docs/auth

- Fetch API:
  https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

- Deno:
  https://docs.deno.com/

---

**BookVerse — Biblioteca virtual**

Jessica Lorena Arias Bueno  
Santiago Cuesta Naranjo

Programación WEB — E191 — 2026
