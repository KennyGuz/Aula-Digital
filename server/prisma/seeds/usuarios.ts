export const usuarios = [
    // Usuario 1: Administrador
    {
        id: 1,
        nombre: "Ana López",
        correo: "ana.lopez@aula-digital.com",
        contrasena_encriptada: "$2b$10$1BaQqXuZYNLDAC42PY5fN.ufSOKjApmjkaZrQUYf7ms71PaS1mASO", 
        rol: "Administrador",
        ultimo_inicio_sesion: new Date("2025-10-15T09:00:00Z"),
        carga_trabajo: null,
        estado_disponibilidad: null
    },
    // Usuario 2: Técnico
    {
        id: 2,
        nombre: "Carlos Ramírez",
        correo: "carlos.ramirez@aula-digital.com",
        contrasena_encriptada: "$2b$10$1BaQqXuZYNLDAC42PY5fN.ufSOKjApmjkaZrQUYf7ms71PaS1mASO", 
        rol: "Tecnico",
        ultimo_inicio_sesion: new Date("2025-10-18T14:30:00Z"),
        carga_trabajo: 5,
        estado_disponibilidad: "Disponible"
    },
    // Usuario 3: Técnico
    {
        id: 3,
        nombre: "María Gómez",
        correo: "maria.gomez@aula-digital.com",
        contrasena_encriptada: "$2b$10$1BaQqXuZYNLDAC42PY5fN.ufSOKjApmjkaZrQUYf7ms71PaS1mASO", 
        rol: "Tecnico",
        ultimo_inicio_sesion: null,
        carga_trabajo: 8,
        estado_disponibilidad: "Ocupado"
    },
    // Usuario 4: Cliente
    {
        id: 4,
        nombre: "Juan Pérez",
        correo: "juan.perez@aula-digital.com",
        contrasena_encriptada: "$2b$10$1BaQqXuZYNLDAC42PY5fN.ufSOKjApmjkaZrQUYf7ms71PaS1mASO", 
        rol: "Cliente",
        ultimo_inicio_sesion: new Date("2025-10-20T08:15:00Z"),
        carga_trabajo: null,
        estado_disponibilidad: null
    },
    // Usuario 5: Cliente
    {
        id: 5,
        nombre: "Laura Martínez",
        correo: "laura.martinez@aula-digital.com",
        contrasena_encriptada: "$2b$10$1BaQqXuZYNLDAC42PY5fN.ufSOKjApmjkaZrQUYf7ms71PaS1mASO", 
        rol: "Cliente",
        ultimo_inicio_sesion: null,
        carga_trabajo: null,
        estado_disponibilidad: null
    },
    // Usuario 6: Técnico
    {
        id: 6,
        nombre: "Diego Fernández",
        correo: "diego.fernandez@aula-digital.com",
        contrasena_encriptada: "$2b$10$1BaQqXuZYNLDAC42PY5fN.ufSOKjApmjkaZrQUYf7ms71PaS1mASO",
        rol: "Tecnico",
        ultimo_inicio_sesion: new Date("2025-10-19T10:45:00Z"),
        carga_trabajo: 3,
        estado_disponibilidad: "Disponible"
    }
];