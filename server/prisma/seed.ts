import { acuerdonivelservicio } from './seeds/acuerdonivelservicio';
import { categorias } from './seeds/categorias';
import { especialidades } from './seeds/especialidades';
import { usuarios } from './seeds/usuarios';
import { tecnicos } from './seeds/tecnicos';
import { PrismaClient } from '../generated/prisma';
import { reglasautotriages } from './seeds/reglaautotriages';
import { historialestickets } from './seeds/historialtickets';
import { etiquetas } from './seeds/etiquetas';
import { categoriasetiquetas } from './seeds/categoriasetiquetas';
import { categoriasespecialidades } from './seeds/categoriasespecialidades';
import { valoraciones } from './seeds/valoraciones';
import { tecnicoespecialidades } from './seeds/tecnicoespecialidades';

const prisma = new PrismaClient();
const main = async () => {
    try {
        //Acuerdo Nivel Servicio
        await prisma.acuerdoNivelServicio.createMany({
            data: acuerdonivelservicio,
        });

        //Categorias
        await prisma.categoria.createMany({
            data: categorias,
        });

        //Etiquetas
        await prisma.etiqueta.createMany({
            data: etiquetas
        })

        //Categorias-Etiquetas
        await prisma.categoriaEtiqueta.createMany({
            data: categoriasetiquetas
        })

        //Especialidades
        await prisma.especialidad.createMany({
            data: especialidades,
        });

        //Categorias-Especialidades
        await prisma.categoriaEspecialidad.createMany({
            data: categoriasespecialidades,
        });

        //Usuarios
        await prisma.usuario.createMany({
            data: usuarios,
        });

        //Tecnicos
        await prisma.tecnico.createMany({
            data: tecnicos,
        });

        //Regla Autoritage
        await prisma.reglaAutotriage.createMany({
            data: reglasautotriages
        })

        //Tickets 

        //Ticket 1
        await prisma.ticket.create({
            data: {
                titulo: "Problema de Hardware",
                descripcion: "Eh tenido un problema con el hardware porque...",
                fecha_creacion: new Date("2025-9-30"),
                estado: "Asignado",
                prioridad: 1,
                id_solicitante: 4,
                id_categoria: 1,
                fecha_cierre: null
            },
        })

        //Ticket 2
        await prisma.ticket.create({
            data: {
                titulo: "Problema de Software",
                descripcion: "Eh tenido un problema con el software porque...",
                fecha_creacion: new Date("2025-3-30"),
                estado: "Resuelto",
                prioridad: 2,
                id_solicitante: 5,
                id_categoria: 2,
                fecha_cierre: new Date("2025-4-1")
            },
        })

        //Ticket 3
        await prisma.ticket.create({
            data: {
                titulo: "Soporte a Usuario Final",
                descripcion: "Eh tenido un problema con la maquina porque...",
                fecha_creacion: new Date("2025-7-28"),
                estado: "Asignado",
                prioridad: 2,
                id_solicitante: 5,
                id_categoria: 2,
                fecha_cierre: null
            },
        })

        //Ticket 4
        await prisma.ticket.create({
            data: {
                titulo: "Actualizacion incorrecta",
                descripcion: "Eh tenido un problema a la hora de actualizar ya que...",
                fecha_creacion: new Date("2025-7-28"),
                estado: "Pendiente",
                prioridad: 2,
                id_solicitante: 5,
                id_categoria: 2,
                fecha_cierre: null
            },
        })

        //Ticket 5
        await prisma.ticket.create({
            data: {
                titulo: "Ayuda",
                descripcion: "No se como active el...",
                fecha_creacion: new Date("2025-7-28"),
                estado: "Pendiente",
                prioridad: 2,
                id_solicitante: 5,
                id_categoria: 2,
                fecha_cierre: null
            },
        })

        //Ticket 6
        await prisma.ticket.create({
            data: {
                titulo: "Falla en la parte visual",
                descripcion: "Despues de encender la computadora...",
                fecha_creacion: new Date("2025-7-28"),
                estado: "Pendiente",
                prioridad: 2,
                id_solicitante: 5,
                id_categoria: 2,
                fecha_cierre: null
            },
        })

        //Historial Tickets
        await prisma.historialTicket.createMany({
            data: historialestickets
        })

        //Asignacion 1
        await prisma.asignacion.create({
            data: {
                id_ticket: 1,
                id_tecnico: 2,
                fecha_asignacion: new Date("2025-09-27"),
                metodo: "metodo 1",
                justificacion: "justificacion 1",
                id_regla_autotriage: 1,
                }
            }
        )

        //Asignacion 2
        await prisma.asignacion.create({
            data: {
                id_ticket: 2,
                id_tecnico: 3,
                fecha_asignacion: new Date("2025-09-27"),
                metodo: "metodo 2",
                justificacion: "justificacion 2",
                id_regla_autotriage: 2,
                }
            }
        )

        //Asignacion 3
        await prisma.asignacion.create({
            data: {
                id_ticket: 3,
                id_tecnico: 6,
                fecha_asignacion: new Date("2025-09-27"),
                metodo: "metodo 3",
                justificacion: "justificacion 3",
                id_regla_autotriage: 3,
                }
            }
        )

        //Valoraciones
        await prisma.valoracion.createMany({
            data: valoraciones
        })

        //Tecnico Especialidad
        await prisma.tecnicoEspecialidad.createMany({
            data: tecnicoespecialidades
        })

    } catch (error) {
        throw error;
    }
};

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
    });
