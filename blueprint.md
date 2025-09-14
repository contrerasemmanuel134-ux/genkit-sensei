# Blueprint del Proyecto: Genki-Sensei

## 1. Visión General

Genki-Sensei es un agente conversacional de IA especializado en desarrollo web con Astro y Firebase. Su propósito es actuar como un co-piloto de desarrollo inteligente, capaz de mantener conversaciones fluidas, interactuar de forma segura con los recursos de un proyecto Firebase principal y utilizar herramientas para realizar tareas como análisis de código, consultas de datos y búsquedas web.

La arquitectura se compone de un backend API (Cloud Functions con Genkit) y un cliente ligero (CLI/Web) para la interacción.

## 2. Características Implementadas

*(Esta sección se actualizará a medida que se completen las tareas)*

- **Versión Inicial:** Ninguna.

## 3. Plan de Acción Actual

El siguiente plan se ejecutará para desarrollar la primera versión funcional del prototipo.

### Fase 1: Establecer la Fundación

1.  **Corregir Compilación**: Sanear y reescribir `functions/src/chat.ts` y `functions/src/genkit-sample.ts` utilizando la sintaxis correcta para la versión `1.19.2` de Genkit, basándose en la importación directa de funciones como `configureGenkit`, `defineFlow`, y `generate`.
2.  **Primer Despliegue Exitoso**: Ejecutar `firebase deploy --only functions` para verificar que el entorno está limpio y el código base compila y se despliega correctamente.

### Fase 2: Implementar la Lógica del Agente

1.  **Añadir Memoria (Conversación Multi-Turno)**:
    -   Modificar el `inputSchema` del `chatFlow` para que acepte un objeto `{ prompt: z.string(), history: z.array(z.any()) }`.
    -   Pasar el `history` a la llamada de `generate()` de Genkit para mantener el contexto de la conversación.
2.  **Crear Herramienta Segura de Acceso a Datos**:
    -   Definir una nueva herramienta `getFirestoreCollections` usando `defineTool`.
    -   En el código de la herramienta:
        -   Instruir al usuario sobre cómo crear una cuenta de servicio con permisos de "Lector de datos de Cloud Datastore" para el proyecto principal (`expanded-system-469904-v9`).
        -   Cargar las credenciales de esta cuenta de servicio (que se almacenarán de forma segura).
        -   Inicializar una instancia secundaria del Admin SDK de Firebase (`mainApp`) con estas credenciales.
        -   Usar `mainApp.firestore().listCollections()` para obtener los datos del proyecto principal.
    -   Añadir esta herramienta a la lista de `tools` disponibles en el `chatFlow`.

### Fase 3: Crear la Interfaz de Usuario

1.  **Crear Directorio `public`**: Crear una carpeta `public` en la raíz del proyecto.
2.  **Desarrollar `index.html`**:
    -   Dentro de `public`, crear un archivo `index.html`.
    -   Añadir una estructura HTML básica con un `<input>` para el prompt, un `<button>` para enviar, y un `<div>` para mostrar el log de la conversación.
    -   Escribir un script de JavaScript que:
        -   Al hacer clic en el botón, capture el `prompt` y el `history` actual.
        -   Realice una llamada `fetch` a la URL de la Cloud Function `chat`.
        -   Muestre la respuesta del Sensei y la añada al historial.

### Fase 4: Configuración y Despliegue Final

1.  **Actualizar `firebase.json`**: Modificar el archivo para incluir la configuración de `hosting`, apuntando a la carpeta `public`.
2.  **Despliegue Completo**: Ejecutar `firebase deploy` para subir tanto las `functions` como el sitio de `hosting`.
3.  **Probar Prototipo**: Acceder a la URL de Firebase Hosting para interactuar con la primera versión de Genki-Sensei.
