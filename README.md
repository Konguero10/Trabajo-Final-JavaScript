# Sistema de Gestion de Seguridad Privada

Proyecto web desarrollado con HTML, CSS y JavaScript puro para gestionar servicios de seguridad privada. La aplicacion permite asignar vigiladores a objetivos, registrar incidentes operativos, filtrar informacion y conservar los datos cargados en el navegador.

## Funcionalidades principales

- Visualizacion de un dashboard con totales de vigiladores, objetivos, asignaciones, incidentes e incidentes de prioridad alta.
- Carga inicial de vigiladores desde `data/vigiladores.json`.
- Carga inicial de objetivos desde `data/objetivos.json`.
- Asignacion de un vigilador a un objetivo activo.
- Validacion para evitar asignaciones duplicadas entre el mismo vigilador y el mismo objetivo.
- Registro de incidentes con descripcion y prioridad: `Alta`, `Media` o `Baja`.
- Busqueda de asignaciones por nombre del vigilador.
- Filtro de incidentes por prioridad.
- Eliminacion de asignaciones e incidentes con confirmacion.
- Persistencia de asignaciones e incidentes usando `localStorage`.
- Mensajes y alertas visuales mediante SweetAlert2.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- JSON
- LocalStorage del navegador
- SweetAlert2 desde CDN

## Estructura del proyecto

```text
Trabajo-Final/
+-- index.html
+-- css/
|   +-- style.css
+-- data/
|   +-- objetivos.json
|   +-- vigiladores.json
+-- js/
    +-- main.js
```

## Como ejecutar el programa

Este proyecto usa `fetch()` para cargar los archivos JSON de la carpeta `data`. Por ese motivo, se recomienda ejecutarlo con un servidor local. Si se abre `index.html` directamente con doble clic, algunos navegadores pueden bloquear la carga de los JSON.

### Opcion recomendada: Live Server en Visual Studio Code

1. Abrir la carpeta del proyecto en Visual Studio Code.
2. Instalar la extension **Live Server**, si no esta instalada.
3. Hacer clic derecho sobre `index.html`.
4. Seleccionar **Open with Live Server**.
5. El navegador abrira una direccion similar a:

```text
http://127.0.0.1:5500/index.html
```

### Opcion alternativa: servidor local con Python

Si tenes Python instalado, desde la carpeta del proyecto ejecutar:

```bash
python -m http.server 5500
```

Luego abrir en el navegador:

```text
http://localhost:5500
```

## Como usar la aplicacion

### Asignar un servicio

1. En el panel **Asignacion de servicios**, seleccionar un vigilador.
2. Seleccionar un objetivo.
3. Presionar **Asignar servicio**.
4. La asignacion aparecera en la seccion **Servicios asignados**.

Si se intenta cargar dos veces la misma combinacion de vigilador y objetivo, el sistema mostrara una alerta indicando que la asignacion ya existe.

### Buscar asignaciones

En **Servicios asignados**, escribir el nombre o parte del nombre del vigilador en el buscador. La lista se actualiza automaticamente.

### Registrar un incidente

1. En el panel **Registro de incidentes**, escribir la descripcion del incidente.
2. Seleccionar una prioridad: `Alta`, `Media` o `Baja`.
3. Presionar **Registrar incidente**.
4. El incidente quedara guardado en el historial.

### Filtrar incidentes

En **Historial de incidentes**, usar el selector de prioridad para ver todos los incidentes o solamente los de prioridad alta, media o baja.

### Eliminar registros

Cada asignacion e incidente tiene un boton **Eliminar**. Al presionarlo, el sistema pide confirmacion antes de borrar el registro.

## Datos iniciales

Los vigiladores y objetivos disponibles se cargan desde archivos JSON:

- `data/vigiladores.json`: contiene los vigiladores iniciales.
- `data/objetivos.json`: contiene los objetivos iniciales.

Cada elemento tiene esta estructura:

```json
{
  "id": 1,
  "nombre": "Nombre del registro"
}
```

Para agregar mas vigiladores u objetivos, editar el archivo JSON correspondiente respetando el formato y usando un `id` unico para cada registro.

## Persistencia de datos

Las asignaciones y los incidentes no se guardan en una base de datos externa. Se almacenan en el `localStorage` del navegador con estas claves:

- `seguridadPrivadaAsignaciones`
- `seguridadPrivadaIncidentes`

Esto significa que:

- Los datos quedan guardados aunque se recargue la pagina.
- Los datos pertenecen al navegador y al dispositivo donde se cargaron.
- Si se abre el proyecto en otro navegador, no apareceran las asignaciones e incidentes anteriores.
- Si se borra el almacenamiento del navegador, se eliminan las asignaciones e incidentes guardados.

## Como reiniciar los datos guardados

Para borrar asignaciones e incidentes cargados durante las pruebas:

1. Abrir la aplicacion en el navegador.
2. Abrir las herramientas de desarrollador.
3. Ir a la pestana **Application** o **Aplicacion**.
4. Entrar en **Local Storage**.
5. Borrar las claves `seguridadPrivadaAsignaciones` y `seguridadPrivadaIncidentes`.
6. Recargar la pagina.

Tambien se puede ejecutar esto desde la consola del navegador:

```js
localStorage.removeItem("seguridadPrivadaAsignaciones");
localStorage.removeItem("seguridadPrivadaIncidentes");
location.reload();
```

## Archivos principales

- `index.html`: define la estructura de la interfaz, formularios, dashboard y listas.
- `css/style.css`: contiene los estilos visuales del sistema.
- `js/main.js`: contiene la logica de carga de datos, eventos, validaciones, renderizado y almacenamiento local.
- `data/vigiladores.json`: datos iniciales de vigiladores.
- `data/objetivos.json`: datos iniciales de objetivos.

## Posibles problemas y soluciones

### No cargan los vigiladores u objetivos

Verificar que el proyecto este corriendo con un servidor local. Si se abre `index.html` directamente como archivo local, `fetch()` puede fallar.

### No aparecen las alertas visuales

La aplicacion usa SweetAlert2 desde CDN:

```html
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
```

Si no hay conexion a internet o el CDN esta bloqueado, las alertas pueden no funcionar correctamente.

### Los datos anteriores siguen apareciendo

Las asignaciones e incidentes quedan guardados en `localStorage`. Para limpiar la informacion, borrar las claves indicadas en la seccion **Como reiniciar los datos guardados**.

## Estado actual del proyecto

El sistema funciona como una aplicacion web estatica de gestion operativa. No requiere instalacion de dependencias locales ni compilacion. Solo necesita un navegador moderno y, preferentemente, un servidor local para cargar correctamente los archivos JSON.
