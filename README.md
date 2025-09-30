# Backend del Gestor de Tareas (Trello Clone) 

Este repositorio contiene el backend y front para una aplicación de gestión de tareas estilo Trello. La API está construida con **Node.js**, **Express** y **TypeScript**, siguiendo los principios de la **Arquitectura Hexagonal** para un código limpio, escalable y mantenible.

La aplicación está completamente dockerizada para un levantamiento rápido y consistente en cualquier entorno.


## Cómo Empezar

Sigue estos pasos para levantar el proyecto en tu máquina local.

### **Prerrequisitos**

* Tener instalado [**Docker**](https://www.docker.com/products/docker-desktop/) y **Docker Compose**.

### **Pasos de Instalación**

1.  **Clona el repositorio:**
   

2.  **Crea el archivo de variables de entorno:**
    Crea un archivo llamado `.env` en la raíz del proyecto.usar este como base:
    ```ini
    # .env
    MONGO_URI=mongodb://localhost:27017/trello-clone
    PORT=3001
    JWT_SECRET="TU_CLAVE_SECRETA_AQUI"
    ```
    > **Nota**: Docker Compose inyectará sus propias variables, este archivo es útil para el desarrollo local.

3.  **Construye y levanta los contenedores:**
    Este único comando se encargará de construir la imagen de la API, iniciar el contenedor de la base de datos y ejecutar el script para crear los usuarios de prueba.
    ```bash
    docker-compose up --build
    ```
    
   

4.  
    La API estará corriendo en `http://localhost:3001`.


##  Endpoints de la API

La URL base es `http://localhost:3001/api`

### Autenticación
* `POST /users/register`: Registrar un nuevo usuario.
* `POST /users/login`: Iniciar sesión y obtener un token JWT.

### Incidencias (Rutas Protegidas)
* `GET /incidences`: Listar todas las incidencias.
    * **Filtros (Query Params)**:
        * `page`: Número de página.
        * `limit`: Resultados por página.
        * `status`: `open` | `in_progress` | `closed`.
        * `priority`: `low` | `medium` | `high`.
        * `search`: Texto a buscar en título o descripción.
* `POST /incidences`: Crear una nueva incidencia.
* `GET /incidences/:id`: Obtener una incidencia por su ID.
* `PUT /incidences/:id`: Actualizar una incidencia.
* `DELETE /incidences/:id`: Eliminar una incidencia.

# Frontend del Gestor de Tareas (Trello Clone) 


##  Prerrequisitos

Antes de empezar, asegúrate de tener instalado lo siguiente en tu sistema:

* **Node.js**: Versión 18.x o superior.
* **pnpm**: Un gestor de paquetes rápido y eficiente. Puedes instalarlo con `npm install -g pnpm`.

***

## Instalación

Sigue estos pasos para poner en marcha el proyecto en tu máquina local.

1.  **Clona el repositorio** 

2.  **Instala las dependencias** con `pnpm`:
    ```bash
    pnpm install
    ```

***

## 🔧 Configuración

La aplicación necesita saber la URL de tu backend para poder comunicarse con la API.

1.  En la raíz del proyecto, crea un archivo llamado `.env`.

2.  Añade la siguiente línea al archivo `.env`, reemplazando la URL por la del backend:
    ```env
    VITE_API_BASE_URL=http://localhost:3001/api
    ```
   


***

## Ejecutar la Aplicación

Una vez instalado y configurado, iniciar el servidor de desarrollo:

```bash
pnpm run dev
```


## Usuarios de prueba para login

```bash
 {
        name: 'Usuario Uno',
        email: 'user1@test.com',
        password: 'password123',
    },
    {
        name: 'Usuario Dos',
        email: 'user2@test.com',
        password: 'password456',
    },
```