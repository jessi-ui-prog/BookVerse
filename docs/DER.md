
# Modelo de datos — BookVerse

## Información académica

- **Integrantes:** Jessica Lorena Arias Bueno y Santiago Cuesta Naranjo.
- **Asignatura:** Programación WEB.
- **Grupo:** E191.
- **Docente:** Carlos Adolfo Beltrán Castro.
- **Fecha:** 1 de diciembre de 2026.

## 1. Descripción

BookVerse utiliza Cloud Firestore como base de datos
no relacional orientada a documentos, Firebase
Authentication para la gestión de identidades y
Supabase Storage para almacenar archivos PDF y EPUB.

El siguiente diagrama representa el modelo conceptual
de datos y las relaciones lógicas entre los componentes.

## 2. Diagrama entidad-relación conceptual

```mermaid
erDiagram
    CUENTA_AUTH ||--o| USUARIO : identifica
    CUENTA_AUTH ||--o| ADMINISTRADOR : autoriza
    USUARIO ||--o{ LIBRO : publica
    USUARIO ||--o| BIBLIOTECA : posee
    BIBLIOTECA }o--o{ LIBRO : referencia
    LIBRO }o--o| ARCHIVO_STORAGE : referencia

    CUENTA_AUTH {
        string uid PK
        string correo
    }

    USUARIO {
        string uid PK
        string nombre
        string correo
    }

    ADMINISTRADOR {
        string uid PK
        boolean activo
    }

    LIBRO {
        string idLibro PK
        string titulo
        string autor
        string genero
        string descripcion
        boolean publico
        string archivoURL
        string creadoPor FK
    }

    BIBLIOTECA {
        string idDocumento
        string uidUsuario
        array favoritos
        map lecturas
    }

    ARCHIVO_STORAGE {
        string ruta PK
        string nombre
        string tipo
        number tamano
    }
```

## 3. Diccionario de datos

### Usuarios

Ruta: `usuarios/{uid}`

| Campo | Tipo | Descripción |
|---|---|---|
| uid | String | Identificador del usuario |
| nombre | String | Nombre registrado |
| correo | String | Correo electrónico |

### Libros

Ruta: `libros/{idLibro}`

| Campo | Tipo | Descripción |
|---|---|---|
| idLibro | String | Identificador del documento |
| titulo | String | Título del libro |
| autor | String | Autor de la obra |
| genero | String | Género literario |
| descripcion | String | Descripción del libro |
| publico | Boolean | Visibilidad |
| archivoURL | String | URL del archivo |
| creadoPor | String | UID del propietario |

### Administradores

Ruta: `administradores/{uid}`

| Campo | Tipo | Descripción |
|---|---|---|
| uid | String | Identificador del documento |
| activo | Boolean | Permiso administrativo |

### Biblioteca personal

Ruta: `usuarios/{uid}/biblioteca/estado-general`

| Campo | Descripción |
|---|---|
| favoritos | Identificadores de libros favoritos |
| lecturas | Estados de lectura del usuario |

### Archivos digitales

Servicio: Supabase Storage.

Bucket: `libros`.

| Propiedad | Descripción |
|---|---|
| ruta | Ubicación única del archivo |
| nombre | Nombre del archivo almacenado |
| tipo | Formato PDF o EPUB |
| tamano | Tamaño del archivo |

## 4. Relaciones

- Una cuenta autenticada puede tener un perfil de usuario.
- Una cuenta autenticada puede tener permisos administrativos.
- Un usuario puede publicar múltiples libros.
- Un usuario puede tener una biblioteca personal.
- Una biblioteca puede referenciar múltiples libros.
- Un libro puede aparecer en varias bibliotecas personales.
- Una publicación puede referenciar un archivo digital.
- Un archivo puede estar asociado a varias publicaciones
  o permanecer temporalmente sin una publicación asociada.

## 5. Estructura de Firestore

```text
Cloud Firestore
├── usuarios
│   └── {uid}
│       ├── uid
│       ├── nombre
│       ├── correo
│       └── biblioteca
│           └── estado-general
│               ├── favoritos
│               └── lecturas
├── libros
│   └── {idLibro}
│       ├── titulo
│       ├── autor
│       ├── genero
│       ├── descripcion
│       ├── publico
│       ├── archivoURL
│       └── creadoPor
└── administradores
    └── {uid}
        └── activo
```

## 6. Estructura de Supabase Storage

```text
libros/
├── {uidUsuario1}/
│   ├── {uuid}.pdf
│   └── {uuid}.epub
└── {uidUsuario2}/
    └── {uuid}.pdf
```

## 7. Integridad y seguridad

- Las contraseñas son gestionadas por Firebase Authentication.
- Las reglas de Firestore controlan el acceso a los documentos.
- Las publicaciones identifican a su propietario mediante el UID.
- Las políticas de Supabase restringen la carga y eliminación.
- Los permisos administrativos requieren un administrador activo.
- Las funciones de backend validan las operaciones administrativas.
- Los archivos huérfanos pueden detectarse y eliminarse mediante
  el panel administrativo.

## 8. Consideraciones del modelo

Este diagrama es una representación conceptual de una
arquitectura NoSQL.

Los identificadores PK y FK representan relaciones lógicas,
no restricciones físicas de una base de datos SQL.

Algunos atributos representan identificadores de documentos
o metadatos de almacenamiento, y no campos almacenados
directamente en Firestore.

La consistencia entre Firestore y Supabase se gestiona
mediante la lógica de la aplicación y del backend.
Las operaciones entre ambos servicios no son atómicas.
