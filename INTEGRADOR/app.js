// ==========================================
// CLASE 1: LIBRO
// ==========================================
// Modela un libro y controla sus datos y el estado de su préstamo.
class Libro {
    // Propiedades privadas (Encapsulamiento)
    #id;
    #titulo;
    #autor;
    #estado; // true = disponible, false = prestado
    #prestadoA; // DNI del socio que lo tiene

    // Inicializa los datos de un libro; por defecto queda disponible.
    constructor(id, titulo, autor, estado = true, prestadoA = null) {
        this.#id = id;
        this.#titulo = titulo;
        this.#autor = autor;
        this.#estado = estado;
        this.#prestadoA = prestadoA;
    }

    // Getters para consultar los atributos privados desde el resto del programa.
    get id() { return this.#id; }
    get titulo() { return this.#titulo; }
    get autor() { return this.#autor; }
    get estado() { return this.#estado; }
    get prestadoA() { return this.#prestadoA; }

    // Presta el libro al socio indicado solo si está disponible.
    prestar(dniSocio) {
        if (this.#estado) {
            this.#estado = false;
            this.#prestadoA = dniSocio;
            return true;
        }
        return false;
    }

    // Registra la devolución y deja el libro disponible nuevamente.
    devolver() {
        this.#estado = true;
        this.#prestadoA = null;
    }

    // Devuelve los datos del libro para poder guardarlos como JSON.
    toJSON() {
        return {
            id: this.#id,
            titulo: this.#titulo,
            autor: this.#autor,
            estado: this.#estado,
            prestadoA: this.#prestadoA
        };
    }
}

// ==========================================
// CLASE 2: SOCIO
// ==========================================
// Modela a una persona socia de la biblioteca.
class Socio {
    #nombre;
    #dni;
    
    // Inicializa los datos de una persona socia.
    constructor(nombre, dni) {
        this.#nombre = nombre;
        this.#dni = dni;
    }

    // Getters para consultar los atributos privados del socio.
    get nombre() { return this.#nombre; }
    get dni() { return this.#dni; }

    // Devuelve los datos del socio para guardarlos como JSON.
    toJSON() {
        return {
            nombre: this.#nombre,
            dni: this.#dni
        };
    }
}

// ==========================================
// LÓGICA PRINCIPAL Y LOCALSTORAGE
// ==========================================
// Colecciones en memoria con las instancias activas de cada clase.
let catalogoLibros = [];
let listaSocios = [];

// Recupera los datos guardados y los reconstruye como objetos de sus clases.
function cargarDatos() {
    const librosGuardados = JSON.parse(localStorage.getItem('libros')) || [];
    const sociosGuardados = JSON.parse(localStorage.getItem('socios')) || [];

    // Reinstanciar los objetos de las clases (porque JSON pierde los métodos)
    catalogoLibros = librosGuardados.map(l => new Libro(l.id, l.titulo, l.autor, l.estado, l.prestadoA));
    listaSocios = sociosGuardados.map(s => new Socio(s.nombre, s.dni));
    
    actualizarUI();
}

// Convierte los objetos a JSON y guarda las colecciones en el navegador.
function guardarDatos() {
    localStorage.setItem('libros', JSON.stringify(catalogoLibros.map(l => l.toJSON())));
    localStorage.setItem('socios', JSON.stringify(listaSocios.map(s => s.toJSON())));
}

// ==========================================
// INTERACCIÓN CON EL DOM (INTERFAZ)
// ==========================================

// Referencias a formularios, listas y selector definidos en index.html.
const formSocio = document.getElementById('form-socio');
const formLibro = document.getElementById('form-libro');
const ulLibros = document.getElementById('lista-libros');
const ulSocios = document.getElementById('lista-socios');
const selectSocios = document.getElementById('select-socios');

// Valida y registra un socio enviado desde el formulario.
formSocio.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre-socio').value;
    const dni = document.getElementById('dni-socio').value;

    if (listaSocios.some(s => s.dni === dni)) {
        alert("Ya existe un socio con ese DNI");
        return;
    }

    const nuevoSocio = new Socio(nombre, dni);
    listaSocios.push(nuevoSocio);
    guardarDatos();
    actualizarUI();
    formSocio.reset();
});

// Crea y registra un libro enviado desde el formulario.
formLibro.addEventListener('submit', (e) => {
    e.preventDefault();
    const titulo = document.getElementById('titulo-libro').value;
    const autor = document.getElementById('autor-libro').value;
    const id = Date.now(); // Generamos un ID único

    const nuevoLibro = new Libro(id, titulo, autor);
    catalogoLibros.push(nuevoLibro);
    guardarDatos();
    actualizarUI();
    formLibro.reset();
});

// Busca un libro y ejecuta la acción de préstamo o devolución solicitada.
function interactuarLibro(idLibro, accion) {
    const libro = catalogoLibros.find(l => l.id === idLibro);
    
    if (accion === 'prestar') {
        const dniSocio = selectSocios.value;
        if (!dniSocio) {
            alert("Por favor, seleccione un socio del menú desplegable primero.");
            return;
        }
        
        // El libro registra el DNI del socio al que se realiza el préstamo.
        if(libro.prestar(dniSocio)) {
            guardarDatos();
            actualizarUI();
        }
    } else if (accion === 'devolver') {
        libro.devolver();
        guardarDatos();
        actualizarUI();
    }
}

// Vuelve a dibujar el selector y las listas con los datos actuales.
function actualizarUI() {
    // Actualizar Select de Socios
    selectSocios.innerHTML = '<option value="">-- Seleccionar Socio para préstamo --</option>';
    listaSocios.forEach(socio => {
        selectSocios.innerHTML += `<option value="${socio.dni}">${socio.nombre} (DNI: ${socio.dni})</option>`;
    });

    // Actualizar Lista de Socios
    ulSocios.innerHTML = '';
    listaSocios.forEach(socio => {
        ulSocios.innerHTML += `<li><strong>${socio.nombre}</strong> - DNI: ${socio.dni}</li>`;
    });

    // Actualizar Lista de Libros
    ulLibros.innerHTML = '';
    catalogoLibros.forEach(libro => {
        const estadoHTML = libro.estado 
            ? `<span class="disponible">Disponible</span> <button class="btn-accion btn-prestar" onclick="interactuarLibro(${libro.id}, 'prestar')">Prestar</button>`
            : `<span class="prestado">Prestado al DNI: ${libro.prestadoA}</span> <button class="btn-accion btn-devolver" onclick="interactuarLibro(${libro.id}, 'devolver')">Devolver</button>`;

        ulLibros.innerHTML += `
            <li>
                <div>
                    <strong>${libro.titulo}</strong> - ${libro.autor}
                </div>
                <div>${estadoHTML}</div>
            </li>
        `;
    });
}

// Carga los registros guardados al abrir la aplicación.
cargarDatos();