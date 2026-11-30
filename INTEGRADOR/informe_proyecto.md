# Informe del proyecto: Gestión de Biblioteca ProA

**Integrantes:** Agustin Perez y Ciro Chialvo  
**Curso:** 6.º  
**Docente:** Prof. Evelina Feraudo  
**Fecha:** 30/11/2026

## 1. ¿Para qué sirve la aplicación?

Gestión de Biblioteca ProA es una aplicación web para organizar los libros y las personas socias de una biblioteca escolar. Permite registrar libros y socios, consultar sus listados y llevar un control básico de los préstamos y las devoluciones.

Los datos se guardan en el almacenamiento local (`localStorage`) del navegador. Por eso se conservan al cerrar o recargar la página en el mismo navegador y dispositivo.

## 2. Funcionalidades principales

- Registrar socios con nombre y DNI. La aplicación verifica que no haya otro socio registrado con el mismo DNI.
- Registrar libros con título y autor.
- Consultar el catálogo y el listado de socios.
- Prestar un libro disponible a un socio seleccionado.
- Devolver un libro prestado.
- Guardar y recuperar libros y socios usando `localStorage`.

## 3. Organización del proyecto

El proyecto está dividido en tres archivos:

- `index.html` contiene la estructura de la página, los formularios y las listas.
- `style.css` define los colores, la distribución visual y el diseño adaptable a pantallas angostas.
- `app.js` contiene las clases, las operaciones de la biblioteca, la actualización de la interfaz y el guardado de datos.

Se utilizaron HTML, CSS y JavaScript, sin frameworks externos.

## 4. Uso de la programación orientada a objetos

La programación orientada a objetos se utiliza para representar los elementos principales de la biblioteca como objetos. Cada objeto agrupa datos y métodos relacionados con esos datos.

### Clase `Libro`

La clase `Libro` representa un libro del catálogo. Cada instancia guarda un identificador, título, autor, estado de disponibilidad y, si está prestado, el DNI de la persona que lo tiene.

Sus atributos se declaran privados con `#`, para que el resto del programa no los cambie directamente. Los getters permiten consultar esos datos:

- `id`, `titulo` y `autor` devuelven los datos descriptivos del libro.
- `estado` indica si está disponible.
- `prestadoA` devuelve el DNI asociado al préstamo.

Sus métodos principales son:

- `prestar(dniSocio)` registra el préstamo si el libro está disponible. Devuelve `true` si pudo realizarlo y `false` si ya estaba prestado.
- `devolver()` marca el libro como disponible y elimina el DNI asociado al préstamo.
- `toJSON()` devuelve los datos del libro en un formato que se puede convertir a JSON para guardarlo.

### Clase `Socio`

La clase `Socio` representa a una persona registrada en la biblioteca. Sus atributos privados son el nombre y el DNI.

- Los getters `nombre` y `dni` permiten consultar esos datos.
- `toJSON()` devuelve los datos del socio en un formato que se puede guardar como JSON.

### Relación entre objetos

Cuando se presta un libro, el programa obtiene el DNI del socio seleccionado y lo pasa a `Libro.prestar(dniSocio)`. De esta manera, el libro registra a quién fue prestado. Al devolverlo, `Libro.devolver()` actualiza su estado.

La clase `Socio` no realiza por sí misma el préstamo: el registro del préstamo queda guardado en el libro mediante el DNI del socio. Las funciones principales coordinan las clases con los formularios y las listas de la página.

### Encapsulamiento

El uso de atributos privados y getters aplica encapsulamiento: los datos internos se consultan a través de una interfaz definida. En el caso del estado del libro, las modificaciones se realizan con los métodos `prestar()` y `devolver()`, que representan acciones concretas y permiten controlar la disponibilidad. El proyecto no declara setters con la palabra clave `set`.

## 5. Funciones principales de `app.js`

- `cargarDatos()` lee los datos guardados en el navegador, crea nuevamente instancias de `Libro` y `Socio`, y actualiza la pantalla.
- `guardarDatos()` convierte las instancias a JSON y las guarda en `localStorage`.
- Los eventos de envío de los formularios registran socios y libros, guardan los cambios y limpian los formularios.
- `interactuarLibro(idLibro, accion)` busca el libro indicado y ejecuta el préstamo o la devolución.
- `actualizarUI()` refresca el selector de socios y las listas de libros y socios para mostrar los datos actuales.

Al iniciar la página se llama a `cargarDatos()` para recuperar la información guardada.

## 6. Persistencia de datos

Los libros se guardan bajo la clave `libros` y los socios bajo la clave `socios` de `localStorage`. JSON almacena los datos, pero no conserva las instancias ni los métodos de las clases. Por eso, al iniciar, `cargarDatos()` usa esos datos para crear objetos `Libro` y `Socio` nuevamente.

La información queda guardada únicamente en el navegador donde se usa la aplicación; no se envía a un servidor ni se comparte entre dispositivos.

## 7. Interfaz y diseño

La página presenta formularios para registrar socios y libros, un selector de socios para los préstamos y listas para consultar los registros. Los estilos de `style.css` organizan estas secciones en una cuadrícula de dos columnas en pantallas amplias. En pantallas de hasta 768 píxeles, la cuadrícula pasa a una sola columna.

## 8. Conclusión

El proyecto ofrece una herramienta sencilla para administrar un catálogo de biblioteca escolar y registrar préstamos y devoluciones. Las clases `Libro` y `Socio` modelan los datos principales; sus métodos controlan las acciones propias de cada objeto. El uso de `localStorage` permite conservar los registros en el navegador entre visitas.
