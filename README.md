# 🗳️ CRUD de Topics

Aplicación web sencilla y visual para gestionar topics con **Node.js, Express, SQLite y EJS**. Permite crear, editar, eliminar y votar topics desde una interfaz limpia, con actualización dinámica en el frontend.

## ✨ ¿Qué hace?

- Crear nuevos topics
- Listar todos los topics
- Editar títulos en línea
- Eliminar topics
- Dar y quitar votos
- Reordenar automáticamente por cantidad de votos
- Validar campos vacíos e IDs inexistentes

## 🛠️ Tecnologías usadas

- **Node.js**
- **Express**
- **SQLite3**
- **EJS**
- **JavaScript vanilla**
- **Tailwind CSS (CDN)**

## 📁 Estructura

El proyecto está organizado con una estructura tipo **MVC**:

- **Routes**: define las rutas de la aplicación
- **Controllers**: maneja la lógica de cada acción
- **Models**: interactúa con la base de datos SQLite
- **Views**: renderiza la interfaz con EJS
- **Public**: contiene el JavaScript del frontend

## 🚀 Cómo ejecutar

```bash
npm install
node src/models/initDB.js
node index.js
```

Luego abre en tu navegador:

```bash
http://localhost:3000/topics
```

## 💡 Lo destacado

Este proyecto no solo implementa un CRUD básico, sino que también incorpora una experiencia más interactiva con:

- edición sin recargar toda la página
- votos y eliminación desde botones dinámicos
- orden automático de topics según popularidad

## 📌 Nota

`node_modules` no debe subirse a GitHub. Lo ideal es incluir un archivo `.gitignore` para ignorarlo junto con otros archivos generados.

---

Hecho para practicar fundamentos de **backend, bases de datos, rutas, vistas y manipulación del DOM** en una aplicación completa pero clara.
