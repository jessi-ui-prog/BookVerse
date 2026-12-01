

## Estructura
BookVerse/
├── admin/
├── css/
├── firebase/
├── js/
├── login/
├── supabase/
├── usuario/
└── README.md

<div align="center">

# 🦉 BookVerse

### Biblioteca virtual — Descubre, comparte y disfruta la lectura

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Deno](https://img.shields.io/badge/Deno-000000?style=for-the-badge&logo=deno&logoColor=white)

## Documentación complementaria

- [Diagrama y modelo de base de datos](docs/DER.md)
- [Documentación de la API propia](docs/API.md)
- [Reglas de seguridad de Firebase](firebase/firestore.rules)
- [Políticas de seguridad de Supabase](supabase/storage-policies.sql)
- [Código fuente del backend](supabase/functions/)

**Proyecto integrador — Tercer corte**

</div>

---

## 1. Información académica

| Información | Descripción |
|---|---|
| Institución | Universitaria Tecnológica de Santander |
| Programa | Tecnología en Desarrollo de Sistemas Informáticos |
| Asignatura | Programación WEB |
| Grupo | E191 |
| Docente | Carlos Adolfo Beltrán Castro |
| Integrante | Jessica Lorena Arias Bueno |
| Integrante | Santiago Cuesta Naranjo |
| Fecha de entrega | 1 de diciembre de 2026 |

---

## 2. Presentación del proyecto

BookVerse es una aplicación web orientada a la gestión de una biblioteca virtual que permite a los usuarios descubrir, consultar, compartir y organizar libros digitales mediante una plataforma interactiva.

El sistema integra tecnologías de desarrollo web, autenticación de usuarios, bases de datos no relacionales, almacenamiento de archivos en la nube y servicios de backend propios.

Los usuarios pueden crear cuentas, explorar un catálogo de libros, gestionar favoritos, registrar su progreso de lectura y publicar archivos en formatos PDF y EPUB.

Adicionalmente, BookVerse dispone de un panel administrativo que permite consultar información general del sistema, supervisar las publicaciones, gestionar archivos almacenados y eliminar contenido cuando sea necesario.

La aplicación presenta una identidad visual inspirada en las bibliotecas tradicionales, utilizando colores negros, dorados y blancos, acompañados de elementos gráficos relacionados con la lectura.

---

## 3. Temática

La temática principal del proyecto es el desarrollo de una biblioteca virtual colaborativa.

BookVerse busca integrar la tecnología y la lectura mediante un espacio digital en el que los usuarios puedan compartir contenido autorizado, organizar sus libros y acceder a recursos literarios desde un navegador web.

### Áreas de aplicación

- Bibliotecas digitales.
- Gestión de recursos literarios.
- Lectura digital.
- Intercambio de contenido autorizado.
- Organización de bibliotecas personales.
- Administración de información en la nube.

---

## 4. Planteamiento del problema

Actualmente, muchas personas almacenan sus libros digitales en diferentes dispositivos, carpetas y plataformas, lo que dificulta su organización, consulta y seguimiento.

Asimismo, compartir libros digitales y mantener un registro de las lecturas realizadas puede resultar complicado cuando no se dispone de una herramienta centralizada.

Por esta razón, surge la necesidad de desarrollar una aplicación web que permita organizar recursos literarios, gestionar usuarios y facilitar el acceso a contenido digital mediante tecnologías modernas de almacenamiento y procesamiento de información.

---

## 5. Justificación

El desarrollo de BookVerse permite aplicar los conocimientos adquiridos durante la asignatura de Programación WEB mediante la construcción de una aplicación funcional que integra frontend, backend y servicios en la nube.

La utilización de Firebase permite gestionar la autenticación y almacenar información de manera persistente mediante una base de datos no relacional.

Por otra parte, Supabase proporciona almacenamiento de archivos digitales y permite implementar funciones de backend personalizadas para atender las necesidades administrativas del sistema.

La integración de estas tecnologías permite desarrollar una solución centralizada, organizada y accesible desde diferentes navegadores, sin depender exclusivamente del almacenamiento local del dispositivo.

El proyecto también fortalece competencias relacionadas con:

- Desarrollo de interfaces web.
- Programación con JavaScript.
- Gestión de bases de datos no relacionales.
- Consumo de servicios HTTP.
- Desarrollo de servicios de backend.
- Autenticación y autorización de usuarios.
- Almacenamiento de archivos en la nube.
- Control de versiones mediante Git y GitHub.

---

## 6. Objetivos

### 6.1. Objetivo general

Desarrollar una aplicación web de biblioteca virtual que permita gestionar usuarios, consultar y compartir libros digitales, organizar lecturas personales y administrar recursos mediante tecnologías web y servicios en la nube.

### 6.2. Objetivos específicos

- Diseñar una interfaz web atractiva, intuitiva y organizada para facilitar la navegación.

- Implementar un sistema de registro, autenticación y cierre de sesión mediante Firebase Authentication.

- Gestionar la información de usuarios, libros y preferencias mediante una base de datos no relacional.

- Implementar funcionalidades para publicar, consultar, editar y eliminar libros digitales.

- Integrar un servicio de almacenamiento en la nube para archivos PDF y EPUB.

- Desarrollar funcionalidades de favoritos y seguimiento del estado de lectura.

- Incorporar un lector digital EPUB con opciones de personalización.

- Implementar perfiles de usuario global y administrador con diferentes permisos.

- Desarrollar servicios de backend propios mediante Supabase Edge Functions.

- Aplicar mecanismos de seguridad para proteger la información y las operaciones administrativas.

- Utilizar Git y GitHub para gestionar y documentar el código fuente del proyecto.

---

## 7. Alcance del proyecto

BookVerse permite gestionar una biblioteca virtual colaborativa mediante una aplicación web conectada a servicios en la nube.

El alcance implementado comprende:

- Registro e inicio de sesión.
- Gestión de perfiles de acceso.
- Catálogo de libros.
- Biblioteca personal.
- Favoritos.
- Seguimiento de lectura.
- Publicación de libros digitales.
- Gestión de publicaciones propias.
- Almacenamiento de archivos PDF y EPUB.
- Lectura digital.
- Panel administrativo.
- Consulta de estadísticas.
- Administración de publicaciones y archivos.
- Detección y eliminación de archivos huérfanos.
- Comunicación con servicios de backend.
- Protección de operaciones mediante reglas de seguridad.

El sistema está orientado al intercambio de libros de dominio público, contenido propio o materiales cuya distribución haya sido autorizada.

---

## 8. Requerimientos funcionales

Los requerimientos funcionales describen las operaciones que puede realizar el sistema.

| Código | Requerimiento | Estado |
|---|---|---|
| RF-01 | Registrar nuevos usuarios. | Implementado |
| RF-02 | Iniciar sesión mediante correo y contraseña. | Implementado |
| RF-03 | Cerrar la sesión del usuario. | Implementado |
| RF-04 | Restringir el acceso a páginas protegidas. | Implementado |
| RF-05 | Diferenciar usuarios globales y administradores. | Implementado |
| RF-06 | Consultar el catálogo de libros. | Implementado |
| RF-07 | Visualizar información detallada de un libro. | Implementado |
| RF-08 | Agregar y eliminar libros favoritos. | Implementado |
| RF-09 | Registrar el estado de lectura. | Implementado |
| RF-10 | Publicar nuevos libros. | Implementado |
| RF-11 | Editar publicaciones propias. | Implementado |
| RF-12 | Eliminar publicaciones propias. | Implementado |
| RF-13 | Cargar archivos PDF y EPUB. | Implementado |
| RF-14 | Almacenar archivos digitales en la nube. | Implementado |
| RF-15 | Consultar libros digitales publicados. | Implementado |
| RF-16 | Visualizar documentos PDF. | Implementado |
| RF-17 | Leer libros EPUB mediante un lector integrado. | Implementado |
| RF-18 | Personalizar el tamaño de letra del lector EPUB. | Implementado |
| RF-19 | Seleccionar temas visuales de lectura. | Implementado |
| RF-20 | Consultar el índice de un libro EPUB. | Implementado |
| RF-21 | Registrar el progreso de lectura EPUB. | Implementado |
| RF-22 | Recuperar la última posición de lectura EPUB. | Implementado |
| RF-23 | Consultar información administrativa. | Implementado |
| RF-24 | Consultar estadísticas de usuarios y publicaciones. | Implementado |
| RF-25 | Consultar estadísticas de almacenamiento. | Implementado |
| RF-26 | Eliminar publicaciones mediante permisos administrativos. | Implementado |
| RF-27 | Detectar archivos sin publicaciones asociadas. | Implementado |
| RF-28 | Eliminar archivos huérfanos autorizados. | Implementado |
| RF-29 | Solicitar confirmación antes de eliminar contenido administrativo. | Implementado |
| RF-30 | Sincronizar información de la biblioteca personal entre navegadores. | Implementado |
| RF-31 | Autorizar automáticamente a los nuevos usuarios para cargar archivos. | Implementado |
| RF-32 | Consumir servicios HTTP propios mediante Fetch. | Implementado |

---

## 9. Requerimientos no funcionales

| Código | Categoría | Descripción |
|---|---|---|
| RNF-01 | Seguridad | Utilizar autenticación mediante Firebase Authentication. |
| RNF-02 | Autorización | Restringir las operaciones según los permisos del usuario. |
| RNF-03 | Usabilidad | Proporcionar una interfaz clara e intuitiva. |
| RNF-04 | Diseño | Mantener una identidad visual coherente. |
| RNF-05 | Persistencia | Almacenar información mediante servicios en la nube. |
| RNF-06 | Integridad | Validar la información antes de ejecutar operaciones. |
| RNF-07 | Mantenibilidad | Organizar el código en archivos y módulos independientes. |
| RNF-08 | Compatibilidad | Permitir el funcionamiento en navegadores modernos. |
| RNF-09 | Adaptabilidad | Favorecer la visualización en diferentes tamaños de pantalla. |
| RNF-10 | Rendimiento | Evitar operaciones innecesarias y gestionar eficientemente los recursos. |
| RNF-11 | Confidencialidad | Mantener las credenciales privadas fuera del frontend y del repositorio. |
| RNF-12 | Disponibilidad | Utilizar servicios en la nube para facilitar el acceso a la información. |
| RNF-13 | Control de versiones | Gestionar los cambios del proyecto mediante Git y GitHub. |
| RNF-14 | Prevención de errores | Solicitar confirmación antes de realizar operaciones destructivas. |
| RNF-15 | Costos | Utilizar servicios gratuitos dentro de los límites establecidos por sus proveedores. |

Los requerimientos no funcionales representan criterios de diseño del sistema. No constituyen una certificación de seguridad, disponibilidad o rendimiento.

---

## 10. Tecnologías utilizadas

### Frontend

| Tecnología | Función |
|---|---|
| HTML5 | Estructura de las páginas web. |
| CSS3 | Diseño, estilos, animaciones y presentación visual. |
| JavaScript | Interactividad, lógica del cliente y comunicación con servicios externos. |
| Fetch API | Envío de solicitudes HTTP al backend. |
| JSON | Intercambio de información entre el frontend y el backend. |
| EPUB.js | Visualización y navegación de libros EPUB. |

### Backend y servicios en la nube

| Tecnología | Función |
|---|---|
| Firebase Authentication | Registro, autenticación y gestión de sesiones. |
| Cloud Firestore | Base de datos no relacional. |
| Firebase Admin SDK | Operaciones autorizadas desde el servidor. |
| Supabase Storage | Almacenamiento de archivos PDF y EPUB. |
| Supabase Edge Functions | Implementación de servicios de backend propios. |
| TypeScript | Desarrollo de las funciones de backend. |
| Deno | Entorno de ejecución de las Edge Functions. |
| PostgreSQL / SQL | Definición de políticas de acceso en Supabase. |
| JWT | Validación de identidad mediante tokens. |

### Herramientas de desarrollo

| Herramienta | Función |
|---|---|
| Visual Studio Code | Editor de código fuente. |
| Live Server | Ejecución local del frontend. |
| Git | Control de versiones. |
| GitHub | Repositorio y respaldo del código fuente. |
| Firebase Console | Configuración y administración de Firebase. |
| Supabase Dashboard | Administración de almacenamiento y funciones de backend. |
| Chrome y Edge | Pruebas de funcionamiento. |

---

## 11. Arquitectura del sistema

BookVerse utiliza una arquitectura cliente-servidor que integra servicios en la nube.

El frontend se encarga de presentar la información, gestionar la interacción del usuario y enviar solicitudes a los servicios correspondientes.

Firebase Authentication administra la identidad de los usuarios, mientras que Cloud Firestore almacena los datos estructurados del sistema.

Supabase Storage almacena los archivos digitales y Supabase Edge Functions ejecuta operaciones de backend que requieren permisos especiales.

```mermaid
flowchart TD
    U[Usuario global] --> F[Frontend BookVerse]
    A[Administrador] --> F

    F --> AUTH[Firebase Authentication]
    F --> DB[Cloud Firestore]
    F --> ST[Supabase Storage]
    F --> API[API HTTP propia]

    API --> EF[Supabase Edge Functions]
    EF --> AUTH
    EF --> DB
    EF --> ST

    DB --> L[Libros y publicaciones]
    DB --> P[Perfiles y biblioteca personal]
    ST --> PDF[Archivos PDF]
    ST --> EPUB[Archivos EPUB]
```

### Componentes principales

1. **Capa de presentación:** páginas HTML, estilos CSS e interacción mediante JavaScript.

2. **Capa de autenticación:** registro, inicio de sesión y validación de identidad.

3. **Capa de datos:** almacenamiento de documentos y colecciones mediante Firestore.

4. **Capa de almacenamiento:** gestión de archivos digitales mediante Supabase Storage.

5. **Capa de backend:** ejecución de operaciones personalizadas mediante Edge Functions.

6. **Capa de seguridad:** validación de tokens, reglas de Firestore y políticas de acceso al almacenamiento.

---

## 12. Perfiles de usuario

### 12.1. Usuario global

El usuario global dispone de las funcionalidades principales de la biblioteca virtual.

Puede:

- Registrarse e iniciar sesión.
- Consultar el catálogo.
- Visualizar información de los libros.
- Agregar libros a favoritos.
- Gestionar sus estados de lectura.
- Publicar libros digitales.
- Editar sus publicaciones.
- Eliminar sus publicaciones.
- Consultar archivos PDF.
- Utilizar el lector EPUB.
- Cerrar sesión.

No puede realizar operaciones administrativas ni modificar publicaciones pertenecientes a otros usuarios.

### 12.2. Administrador

El administrador dispone de un panel especializado para supervisar el funcionamiento de BookVerse.

Puede:

- Consultar perfiles de usuarios.
- Consultar publicaciones.
- Visualizar estadísticas generales.
- Consultar archivos PDF y EPUB almacenados.
- Consultar el espacio de almacenamiento utilizado.
- Identificar archivos huérfanos.
- Eliminar publicaciones.
- Eliminar archivos huérfanos cuando cumplen las validaciones correspondientes.
- Actualizar la información administrativa.
- Cerrar sesión.

Los permisos administrativos se verifican mediante una colección específica en Firestore y mediante validaciones realizadas en el backend.

### Comparación de permisos

| Funcionalidad | Usuario global | Administrador |
|---|:---:|:---:|
| Autenticación | Sí | Sí |
| Consulta del catálogo | Sí | Sí |
| Gestión de biblioteca personal | Sí | Mediante vista de usuario |
| Publicación de libros | Sí | Mediante vista de usuario |
| Edición de publicaciones propias | Sí | Mediante vista de usuario |
| Eliminación de publicaciones propias | Sí | Sí |
| Acceso al panel administrativo | No | Sí |
| Consulta de perfiles registrados | No | Sí |
| Consulta de estadísticas generales | No | Sí |
| Eliminación administrativa de publicaciones | No | Sí |
| Eliminación de archivos huérfanos | No | Sí |

---

## 13. Base de datos

### 13.1. Tipo de base de datos

BookVerse utiliza Cloud Firestore, una base de datos NoSQL orientada a documentos.

A diferencia de las bases de datos relacionales tradicionales, Firestore organiza la información mediante colecciones, documentos y subcolecciones.

La aplicación no requiere una base de datos SQLite, MySQL o PostgreSQL local para almacenar su catálogo principal.

### 13.2. Colección usuarios

Almacena los perfiles registrados en BookVerse.

Ruta:

```text
usuarios/{uid}
```

| Campo | Tipo | Descripción |
|---|---|---|
| uid | String | Identificador único del usuario. |
| nombre | String | Nombre del usuario. |
| correo | String | Correo electrónico asociado a la cuenta. |

Las contraseñas no se almacenan directamente en esta colección. Su gestión corresponde a Firebase Authentication.

### 13.3. Colección libros

Almacena la información de los libros publicados.

Ruta:

```text
libros/{idLibro}
```

| Campo | Tipo | Descripción |
|---|---|---|
| titulo | String | Título del libro. |
| autor | String | Autor del libro. |
| genero | String | Género literario. |
| descripcion | String | Descripción del contenido. |
| publico | Boolean | Visibilidad de la publicación. |
| archivoURL | String | Dirección del archivo digital. |
| creadoPor | String | UID del usuario propietario. |

### 13.4. Subcolección biblioteca

Almacena información personalizada relacionada con los favoritos y estados de lectura.

Ruta:

```text
usuarios/{uid}/biblioteca/estado-general
```

| Campo | Descripción |
|---|---|
| favoritos | Identificadores de los libros favoritos del usuario. |
| lecturas | Información sobre los estados de lectura registrados. |

Los estados de lectura disponibles son:

- Por leer.
- Leyendo.
- Terminado.

### 13.5. Colección administradores

Almacena los identificadores de los usuarios autorizados para acceder al módulo administrativo.

Ruta:

```text
administradores/{uid}
```

| Campo | Tipo | Descripción |
|---|---|---|
| activo | Boolean | Determina si los permisos administrativos están habilitados. |

El identificador del documento corresponde al UID de Firebase Authentication.

### 13.6. Modelo conceptual de datos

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

Este diagrama representa las relaciones conceptuales entre los componentes de BookVerse.

Las relaciones no corresponden a claves foráneas SQL implementadas físicamente, debido a que el sistema utiliza una base de datos NoSQL y un servicio independiente de almacenamiento de archivos.

---

## 14. Almacenamiento de archivos

BookVerse utiliza Supabase Storage para almacenar los archivos digitales.

### Configuración general

| Propiedad | Valor |
|---|---|
| Servicio | Supabase Storage |
| Bucket | libros |
| Formatos admitidos | PDF y EPUB |
| Tamaño máximo configurado por archivo | 50 MB |
| Organización | Carpetas identificadas mediante UID |
| Lectura de archivos | Pública mediante URL |
| Carga y eliminación | Restringidas mediante políticas |

### Organización del almacenamiento

```text
libros/
├── UID_USUARIO_1/
│   ├── identificador-unico.pdf
│   └── identificador-unico.epub
└── UID_USUARIO_2/
    └── identificador-unico.pdf
```

Los archivos reciben identificadores únicos para reducir conflictos entre nombres.

La URL correspondiente se almacena en Firestore como parte de la información del libro.

### Proceso de publicación

1. El usuario inicia sesión.
2. Completa el formulario de publicación.
3. Selecciona un archivo PDF o EPUB.
4. El sistema valida el formato y el tamaño.
5. El archivo se almacena en Supabase.
6. Se obtiene su URL.
7. Se registra la información del libro en Firestore.
8. La publicación queda disponible en el catálogo.

Los archivos del bucket público pueden consultarse mediante su URL. Por esta razón, no deben cargarse documentos privados, confidenciales o cuya distribución no esté autorizada.

---

## 15. API HTTP propia

BookVerse implementa servicios de backend personalizados mediante Supabase Edge Functions.

Estas funciones permiten recibir solicitudes HTTP, validar la identidad del usuario, ejecutar operaciones sobre Firebase y Supabase y devolver respuestas en formato JSON.

La API es consumida desde JavaScript mediante Fetch.

Su implementación está orientada a acciones mediante solicitudes POST. Por lo tanto, corresponde a una API HTTP propia de estilo RPC y no a una implementación estrictamente REST basada en recursos y métodos HTTP diferenciados.

### 15.1. Tecnologías de la API

- Supabase Edge Functions.
- Deno.
- TypeScript.
- Firebase Admin SDK.
- Supabase JavaScript SDK.
- Fetch API.
- JSON.
- Tokens JWT de Firebase.

### 15.2. Dirección base

```text
https://<proyecto-supabase>.supabase.co/functions/v1/
```

### 15.3. Endpoints

| Método | Endpoint | Función |
|---|---|---|
| POST | /autorizar-usuario | Autorizar al usuario autenticado para utilizar el almacenamiento. |
| POST | /administrar-archivos | Ejecutar consultas y operaciones administrativas. |

### 15.4. Endpoint autorizar-usuario

Permite verificar la identidad del usuario y asignar la autorización necesaria para utilizar Supabase Storage.

```text
POST /functions/v1/autorizar-usuario
```

Encabezados:

```http
Authorization: Bearer <FIREBASE_ID_TOKEN>
apikey: <SUPABASE_PUBLIC_KEY>
Content-Type: application/json
```

Respuesta exitosa de ejemplo:

```json
{
  "success": true,
  "autorizado": true
}
```

La función verifica el token de Firebase antes de asignar los permisos necesarios.

### 15.5. Endpoint administrar-archivos

Permite consultar información del sistema y ejecutar operaciones administrativas.

```text
POST /functions/v1/administrar-archivos
```

Acciones disponibles:

| Acción | Descripción |
|---|---|
| listar | Consultar usuarios, publicaciones, estadísticas y archivos. |
| eliminar-publicacion | Eliminar una publicación y gestionar su archivo asociado. |
| eliminar-huerfano | Eliminar un archivo sin publicaciones asociadas. |

#### Consultar información administrativa

Solicitud:

```json
{
  "accion": "listar"
}
```

Respuesta ilustrativa:

```json
{
  "success": true,
  "estadisticas": {
    "usuarios": 3,
    "publicaciones": 1,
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

Los valores anteriores son únicamente ilustrativos. La respuesta real contiene los registros y estadísticas correspondientes al estado actual del sistema.

#### Eliminar una publicación

Solicitud:

```json
{
  "accion": "eliminar-publicacion",
  "libroId": "<ID_DEL_LIBRO>",
  "confirmar": true
}
```

Respuesta exitosa de ejemplo:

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

El backend verifica si el archivo está asociado a otras publicaciones antes de intentar eliminarlo.

La eliminación en Firestore y Supabase corresponde a operaciones independientes. Si alguna operación presenta un inconveniente, el sistema puede informar una advertencia para facilitar su revisión.

#### Eliminar un archivo huérfano

Solicitud:

```json
{
  "accion": "eliminar-huerfano",
  "ruta": "<UID>/<ARCHIVO>.pdf",
  "confirmar": true
}
```

Respuesta exitosa de ejemplo:

```json
{
  "success": true,
  "archivoEliminado": true,
  "mensaje": "Archivo huérfano eliminado correctamente."
}
```

La función verifica:

- Que el usuario tenga permisos administrativos.
- Que la ruta del archivo sea válida.
- Que el archivo exista.
- Que no tenga publicaciones asociadas.
- Que haya transcurrido el período mínimo de protección de diez minutos.
- Que la eliminación haya sido confirmada.

### 15.6. Consumo de la API mediante Fetch

Ejemplo simplificado de una consulta administrativa:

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
                "Content-Type": "application/json",
                "Authorization": `Bearer ${tokenFirebase}`,
                "apikey": clavePublica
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

### 15.7. Códigos de respuesta HTTP

| Código | Descripción |
|---|---|
| 200 | Operación exitosa. |
| 400 | Solicitud incorrecta o parámetros inválidos. |
| 401 | Usuario no autenticado o token inválido. |
| 403 | Usuario sin permisos suficientes. |
| 404 | Recurso no encontrado. |
| 409 | Conflicto o condición que impide la operación. |
| 500 | Error interno del servidor. |

### 15.8. Flujo de comunicación

```mermaid
sequenceDiagram
    actor Usuario
    participant Frontend
    participant FirebaseAuth
    participant API as Edge Function
    participant Firestore
    participant Storage as Supabase Storage

    Usuario->>Frontend: Solicita operación administrativa
    Frontend->>FirebaseAuth: Obtiene token de identidad
    FirebaseAuth-->>Frontend: Token JWT
    Frontend->>API: Solicitud HTTP POST
    API->>FirebaseAuth: Verifica token
    API->>Firestore: Comprueba permisos administrativos
    API->>Firestore: Consulta o modifica información
    API->>Storage: Consulta o gestiona archivos
    API-->>Frontend: Respuesta JSON
    Frontend-->>Usuario: Presenta resultado
```

---

## 16. Seguridad del sistema

La seguridad de BookVerse se implementa mediante diferentes mecanismos de autenticación, autorización y validación.

### 16.1. Autenticación

Firebase Authentication permite gestionar el registro y el inicio de sesión mediante correo electrónico y contraseña.

El sistema utiliza la identidad autenticada para determinar los permisos del usuario.

### 16.2. Reglas de Firestore

Las reglas de seguridad permiten restringir las operaciones sobre las colecciones de la base de datos.

Entre las principales restricciones se encuentran:

- Consulta de publicaciones públicas.
- Creación de publicaciones por usuarios autenticados.
- Edición y eliminación según la propiedad del documento.
- Acceso restringido a la biblioteca personal.
- Verificación de administradores activos.
- Validación de los campos de las publicaciones.

Las reglas se encuentran documentadas en:

```text
firebase/firestore.rules
```

### 16.3. Políticas de Supabase

Las políticas de acceso al almacenamiento permiten controlar las operaciones de consulta, carga y eliminación realizadas por usuarios autenticados.

Las políticas implementadas son:

| Política | Operación |
|---|---|
| bookverse_consultar_archivos | SELECT |
| bookverse_subir_archivos | INSERT |
| bookverse_eliminar_archivos | DELETE |

Las políticas verifican la identidad del usuario y la correspondencia entre su UID y la carpeta del archivo.

La lectura pública mediante URL se encuentra habilitada para los libros compartidos.

El código SQL de las políticas se encuentra en:

```text
supabase/storage-policies.sql
```

### 16.4. Seguridad del backend

Las Edge Functions incorporan mecanismos para:

- Verificar tokens de Firebase.
- Comprobar la identidad del usuario.
- Validar permisos administrativos.
- Validar parámetros de las solicitudes.
- Solicitar confirmación de operaciones destructivas.
- Restringir la eliminación de archivos asociados.
- Proteger archivos huérfanos recientemente cargados.

### 16.5. Protección de credenciales

Las credenciales privadas necesarias para el funcionamiento del backend deben mantenerse en las variables de entorno del servidor.

No deben almacenarse en el frontend ni publicarse en GitHub:

- Claves privadas de Firebase Admin.
- Archivos de cuentas de servicio.
- Claves service_role de Supabase.
- Tokens privados de usuarios.
- Archivos de entorno con información confidencial.

Las claves públicas de configuración del cliente no sustituyen las reglas de seguridad ni los controles de autorización.

---

## 17. Módulos principales

### 17.1. Registro e inicio de sesión

Permite crear cuentas, autenticar usuarios y gestionar sus sesiones mediante Firebase Authentication.

### 17.2. Catálogo de libros

Presenta las publicaciones disponibles y permite consultar información sobre títulos, autores, géneros y descripciones.

### 17.3. Favoritos

Permite guardar libros de interés y mantener esta información asociada a la cuenta del usuario.

### 17.4. Seguimiento de lectura

Permite clasificar libros según su estado:

- Por leer.
- Leyendo.
- Terminado.

### 17.5. Mis publicaciones

Permite realizar operaciones CRUD sobre las publicaciones propias:

| Operación | Descripción |
|---|---|
| Create | Crear una publicación. |
| Read | Consultar las publicaciones propias. |
| Update | Editar información de una publicación. |
| Delete | Eliminar una publicación. |

### 17.6. Lector digital

Permite acceder a documentos PDF y utilizar un lector integrado para archivos EPUB.

El lector EPUB dispone de:

- Navegación entre páginas.
- Consulta del índice.
- Ajuste del tamaño de letra.
- Temas de lectura.
- Indicador de progreso.
- Recuperación de la última posición de lectura.

### 17.7. Panel administrativo

Permite consultar y gestionar información general de BookVerse.

Presenta estadísticas relacionadas con:

- Perfiles de usuarios registrados.
- Publicaciones.
- Archivos PDF.
- Archivos EPUB.
- Archivos almacenados.
- Archivos huérfanos.
- Espacio de almacenamiento utilizado.

También incorpora filtros, búsquedas y ventanas de confirmación para las operaciones de eliminación.

### 17.8. Gestión de archivos huérfanos

Identifica archivos almacenados en Supabase que no tienen una publicación asociada en Firestore.

El administrador puede eliminarlos después de que el backend verifique las condiciones de seguridad establecidas.

---

## 18. Estructura del proyecto

La siguiente estructura resume los directorios y archivos principales del sistema:

```text
BookVerse/
│
├── admin/
│   └── firebase.html
│
├── css/
│   └── admin.css
│
├── firebase/
│   └── firestore.rules
│
├── js/
│   ├── firebase-config.js
│   ├── firebase-panel.js
│   ├── firebase-catalogo.js
│   ├── firebase-biblioteca.js
│   ├── firebase-publicar.js
│   ├── firebase-autorizacion.js
│   ├── firebase-admin.js
│   ├── firebase-admin-storage.js
│   ├── supabase-config.js
│   └── supabase-storage.js
│
├── login/
│   ├── index.html
│   └── js/
│       ├── login.js
│       └── registro-firebase.js
│
├── supabase/
│   ├── functions/
│   │   ├── autorizar-usuario/
│   │   │   └── index.ts
│   │   └── administrar-archivos/
│   │       └── index.ts
│   └── storage-policies.sql
│
├── usuario/
│   └── dashboard.html
│
└── README.md
```

### Descripción de los directorios

| Directorio | Contenido |
|---|---|
| admin | Interfaz administrativa. |
| css | Hojas de estilo. |
| firebase | Reglas de seguridad de Firestore. |
| js | Lógica de la aplicación e integración con servicios. |
| login | Interfaces y lógica de autenticación. |
| supabase | Código fuente del backend y políticas de almacenamiento. |
| usuario | Panel principal del usuario. |

---

## 19. Instalación y ejecución

### 19.1. Requisitos

Para ejecutar el frontend se requiere:

- Un navegador web moderno.
- Conexión a Internet.
- Visual Studio Code.
- Extensión Live Server.
- Git, si se desea clonar el repositorio.

### 19.2. Clonar el repositorio

```bash
git clone https://github.com/jessi-ui-prog/BookVerse.git
```

### 19.3. Acceder al proyecto

```bash
cd BookVerse
```

### 19.4. Abrir en Visual Studio Code

```bash
code .
```

### 19.5. Ejecutar la aplicación

1. Abrir la carpeta del proyecto en Visual Studio Code.
2. Instalar la extensión Live Server si no está disponible.
3. Abrir el archivo `login/index.html`.
4. Seleccionar la opción **Open with Live Server**.
5. Registrar una cuenta o iniciar sesión.

Dirección local de ejemplo:

```text
http://127.0.0.1:5500/login/index.html
```

El puerto puede variar según la configuración de Live Server.

### 19.6. Configuración de los servicios

La versión del proyecto utiliza servicios previamente configurados en Firebase y Supabase.

Para reproducir la infraestructura en proyectos independientes se requiere:

#### Firebase

- Crear un proyecto de Firebase.
- Habilitar Firebase Authentication mediante correo y contraseña.
- Crear una base de datos Cloud Firestore.
- Configurar las reglas de seguridad.
- Actualizar `js/firebase-config.js`.
- Configurar los dominios autorizados correspondientes.
- Crear los documentos administrativos necesarios.

#### Supabase

- Crear un proyecto de Supabase.
- Crear un bucket público denominado `libros`.
- Configurar los formatos y límites de almacenamiento.
- Configurar la integración de autenticación con Firebase.
- Aplicar las políticas de almacenamiento.
- Configurar los secretos requeridos por las Edge Functions.
- Desplegar las funciones de backend.
- Actualizar `js/supabase-config.js`.

El secreto de Firebase Admin utilizado por el backend debe configurarse de manera privada con el nombre:

```text
FIREBASE_SERVICE_ACCOUNT
```

La configuración del gateway de las Edge Functions debe permitir que las funciones reciban los tokens de Firebase y realicen su propia validación de identidad.

No es necesario instalar Deno para ejecutar únicamente el frontend mediante Live Server, puesto que las Edge Functions se encuentran desplegadas en la nube.

---

## 20. Pruebas de funcionamiento

Durante el desarrollo se realizaron pruebas funcionales para verificar el comportamiento de los principales módulos.

| Prueba | Resultado |
|---|---|
| Registro de usuarios | Exitoso |
| Inicio de sesión | Exitoso |
| Cierre de sesión | Exitoso |
| Protección de páginas sin sesión | Exitoso |
| Consulta del catálogo | Exitoso |
| Sincronización de favoritos | Exitoso |
| Sincronización de estados de lectura | Exitoso |
| Publicación de libros | Exitoso |
| Edición de publicaciones propias | Exitoso |
| Eliminación de publicaciones propias | Exitoso |
| Carga de archivos PDF | Exitoso |
| Carga de archivos EPUB | Exitoso |
| Consulta de archivos desde otra cuenta | Exitoso |
| Autorización automática de usuarios | Exitoso |
| Acceso al panel administrativo | Exitoso |
| Consulta de estadísticas | Exitoso |
| Búsqueda y filtros administrativos | Exitoso |
| Ventana de confirmación de eliminación | Exitoso |
| Cancelación de eliminación | Exitoso |
| Eliminación administrativa de PDF | Exitoso |
| Eliminación administrativa de EPUB | Exitoso |
| Actualización de Firestore después de eliminar | Exitoso |
| Eliminación de archivos en Supabase | Exitoso |
| Detección de archivos huérfanos | Exitoso |
| Protección de archivos recién cargados | Exitoso |
| Eliminación de archivos huérfanos | Exitoso |
| Restricción del panel a usuarios normales | Exitoso |
| Revocación de acceso al panel administrativo | Exitoso |
| Recuperación de permisos administrativos | Exitoso |
| Funcionamiento después de actualizar reglas | Exitoso |

### Pruebas entre navegadores

Se realizaron pruebas utilizando Google Chrome y Microsoft Edge para verificar la persistencia y sincronización de información asociada a una misma cuenta.

Los resultados permitieron comprobar que los favoritos, estados de lectura y publicaciones se conservan mediante los servicios en la nube.

Las pruebas anteriores corresponden a comprobaciones funcionales manuales y no representan una auditoría integral de seguridad.

---

## 21. Control de versiones

El proyecto utiliza Git como sistema de control de versiones y GitHub como plataforma de almacenamiento del código fuente.

### Repositorio

https://github.com/jessi-ui-prog/BookVerse

### Ramas utilizadas

| Rama | Propósito |
|---|---|
| main | Versión principal del proyecto. |
| etapa12-admin | Desarrollo e integración del módulo administrativo. |

Los cambios administrativos fueron integrados posteriormente en la rama principal.

El repositorio incluye el código del frontend, las funciones de backend y las reglas de seguridad necesarias para documentar la infraestructura utilizada.

---

## 22. Correspondencia con los requerimientos académicos

| Requerimiento académico | Implementación en BookVerse |
|---|---|
| Repositorio GitHub | Repositorio con código fuente y documentación. |
| Documento README | Presentación, objetivos, justificación y requerimientos. |
| Registro e inicio de sesión | Firebase Authentication. |
| Base de datos no relacional o en la nube | Cloud Firestore. |
| Desarrollo web | HTML, CSS y JavaScript. |
| Perfil administrador | Panel administrativo con permisos diferenciados. |
| Perfil usuario global | Panel de biblioteca virtual. |
| Consumo de servicios HTTP | Fetch API y Supabase Edge Functions. |
| Backend propio | Funciones desarrolladas en TypeScript y Deno. |
| Gestión CRUD | Operaciones sobre publicaciones propias. |
| Seguridad | Autenticación, reglas y validaciones del servidor. |
| Cierre de sesión | Gestión de sesiones mediante Firebase. |
| Presentación del proyecto | Sustentación académica. |

### Consideraciones académicas

BookVerse utiliza Firebase Authentication en lugar de implementar el registro y el inicio de sesión mediante arreglos JSON almacenados en LocalStorage o JSONServer.

La API propia utiliza Supabase Edge Functions en lugar de la arquitectura Node.js, Express y SQLite correspondiente a la actividad independiente de API REST.

La interfaz utiliza estilos CSS personalizados. No se declara el uso de un framework de presentación que no haya sido verificado.

El CRUD implementado corresponde principalmente a las publicaciones de libros. El panel administrativo permite consultar perfiles, pero no se declara un CRUD completo de cuentas de usuarios mediante Fetch.

La actividad específica de artículos, el cambio de contraseña y otros elementos particulares del menú académico no se consideran implementados dentro del alcance verificado de esta versión.

---

## 23. Limitaciones y posibles mejoras

La versión actual de BookVerse se encuentra orientada a las funcionalidades principales de una biblioteca virtual.

Entre las limitaciones y oportunidades de mejora se encuentran:

- Dependencia de una conexión a Internet.
- Límites de almacenamiento y transferencia de los planes gratuitos.
- Necesidad de contar con autorización para distribuir los archivos publicados.
- Ausencia de una auditoría integral de seguridad.
- Posibilidad de ampliar la gestión administrativa de cuentas.
- Incorporación de un módulo de artículos.
- Integración de música ambiental para la lectura.
- Ampliación de las opciones de accesibilidad.
- Optimización adicional para dispositivos móviles.
- Implementación de pruebas automatizadas.
- Fortalecimiento de la consistencia entre Firestore y Supabase.
- Incorporación de una API REST orientada a recursos.

Estas mejoras se consideran propuestas futuras y no forman parte de las funcionalidades verificadas de la entrega actual.

---

## 24. Conclusiones

El desarrollo de BookVerse permitió aplicar los conocimientos adquiridos durante la asignatura de Programación WEB mediante la construcción de una aplicación de biblioteca virtual que integra interfaces web, bases de datos no relacionales y servicios en la nube.

La utilización de Firebase Authentication y Cloud Firestore facilitó la gestión de usuarios y el almacenamiento persistente de información, mientras que Supabase permitió incorporar el almacenamiento de archivos digitales y desarrollar servicios de backend personalizados.

La implementación de diferentes perfiles de usuario permitió establecer mecanismos de autorización y separar las funcionalidades de consulta, publicación y administración.

Asimismo, la integración de solicitudes HTTP mediante Fetch permitió establecer comunicación entre el frontend y las funciones de backend, fortaleciendo los conocimientos relacionados con el desarrollo de aplicaciones cliente-servidor.

Las pruebas realizadas permitieron comprobar el funcionamiento de los principales módulos, incluyendo la autenticación, la gestión de publicaciones, la sincronización de información y la eliminación administrativa de archivos.

Finalmente, BookVerse representa una solución tecnológica orientada a la organización y consulta de libros digitales, que puede ampliarse mediante nuevas funcionalidades y mejoras de seguridad en futuras versiones.

---

## 25. Referencias y documentación técnica

- Firebase. Documentación oficial.  
  https://firebase.google.com/docs

- Firebase Authentication.  
  https://firebase.google.com/docs/auth

- Cloud Firestore.  
  https://firebase.google.com/docs/firestore

- Firebase Security Rules.  
  https://firebase.google.com/docs/rules

- Supabase. Documentación oficial.  
  https://supabase.com/docs

- Supabase Storage.  
  https://supabase.com/docs/guides/storage

- Supabase Edge Functions.  
  https://supabase.com/docs/guides/functions

- MDN Web Docs. Fetch API.  
  https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

- EPUB.js.  
  https://github.com/futurepress/epub.js

- Git.  
  https://git-scm.com/doc

- GitHub Docs.  
  https://docs.github.com/

- Deno.  
  https://docs.deno.com/

---

<div align="center">

## 🦉 BookVerse

**Descubre nuevos mundos a través de la lectura.**

Desarrollado por:

**Jessica Lorena Arias Bueno**

**Santiago Cuesta Naranjo**

Tecnología en Desarrollo de Sistemas Informáticos

Programación WEB — Grupo E191

2026

</div>
