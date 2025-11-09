-- CreateTable
CREATE TABLE `Usuario` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(255) NOT NULL,
    `correo` VARCHAR(255) NOT NULL,
    `contrasena_encriptada` VARCHAR(255) NOT NULL,
    `rol` VARCHAR(20) NOT NULL,
    `ultimo_inicio_sesion` DATETIME(3) NULL,
    `carga_trabajo` INTEGER NULL,
    `estado_disponibilidad` VARCHAR(20) NULL,

    UNIQUE INDEX `Usuario_correo_key`(`correo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Especialidad` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(255) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Tecnico` (
    `id_usuario` INTEGER NOT NULL,

    PRIMARY KEY (`id_usuario`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TecnicoEspecialidad` (
    `id_tecnico` INTEGER NOT NULL,
    `id_especialidad` INTEGER NOT NULL,

    PRIMARY KEY (`id_tecnico`, `id_especialidad`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AcuerdoNivelServicio` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tiempo_max_respuesta` INTEGER NOT NULL,
    `tiempo_max_resolucion` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Categoria` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(255) NOT NULL,
    `id_acuerdo_nivel_servicio` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Etiqueta` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(255) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CategoriaEtiqueta` (
    `id_categoria` INTEGER NOT NULL,
    `id_etiqueta` INTEGER NOT NULL,

    PRIMARY KEY (`id_categoria`, `id_etiqueta`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CategoriaEspecialidad` (
    `id_categoria` INTEGER NOT NULL,
    `id_especialidad` INTEGER NOT NULL,

    PRIMARY KEY (`id_categoria`, `id_especialidad`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Ticket` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `titulo` VARCHAR(255) NOT NULL,
    `descripcion` TEXT NOT NULL,
    `fecha_creacion` DATETIME(3) NULL,
    `estado` VARCHAR(20) NULL,
    `prioridad` INTEGER NOT NULL,
    `id_solicitante` INTEGER NOT NULL,
    `id_categoria` INTEGER NOT NULL,
    `fecha_cierre` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HistorialTicket` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `id_ticket` INTEGER NOT NULL,
    `estado` VARCHAR(20) NOT NULL,
    `fecha_cambio` DATETIME(3) NULL,
    `id_responsable` INTEGER NOT NULL,
    `observaciones` TEXT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ImagenTicket` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `id_historial` INTEGER NOT NULL,
    `url_imagen` VARCHAR(255) NOT NULL,
    `fecha_carga` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ReglaAutotriage` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(255) NOT NULL,
    `peso_prioridad` INTEGER NULL,
    `peso_tiempo_sla` INTEGER NULL,
    `umbral_carga` INTEGER NULL,
    `activa` BOOLEAN NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Asignacion` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `id_ticket` INTEGER NOT NULL,
    `id_tecnico` INTEGER NOT NULL,
    `fecha_asignacion` DATETIME(3) NULL,
    `metodo` VARCHAR(10) NOT NULL,
    `justificacion` TEXT NULL,
    `id_regla_autotriage` INTEGER NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Notificacion` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tipo` VARCHAR(50) NOT NULL,
    `id_remitente` INTEGER NULL,
    `id_destinatario` INTEGER NOT NULL,
    `fecha` DATETIME(3) NULL,
    `estado` VARCHAR(10) NULL,
    `mensaje` TEXT NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Valoracion` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `id_ticket` INTEGER NOT NULL,
    `puntaje` INTEGER NOT NULL,
    `comentario` TEXT NULL,
    `fecha` DATETIME(3) NULL,

    UNIQUE INDEX `Valoracion_id_ticket_key`(`id_ticket`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Tecnico` ADD CONSTRAINT `Tecnico_id_usuario_fkey` FOREIGN KEY (`id_usuario`) REFERENCES `Usuario`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TecnicoEspecialidad` ADD CONSTRAINT `TecnicoEspecialidad_id_tecnico_fkey` FOREIGN KEY (`id_tecnico`) REFERENCES `Tecnico`(`id_usuario`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TecnicoEspecialidad` ADD CONSTRAINT `TecnicoEspecialidad_id_especialidad_fkey` FOREIGN KEY (`id_especialidad`) REFERENCES `Especialidad`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Categoria` ADD CONSTRAINT `Categoria_id_acuerdo_nivel_servicio_fkey` FOREIGN KEY (`id_acuerdo_nivel_servicio`) REFERENCES `AcuerdoNivelServicio`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CategoriaEtiqueta` ADD CONSTRAINT `CategoriaEtiqueta_id_categoria_fkey` FOREIGN KEY (`id_categoria`) REFERENCES `Categoria`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CategoriaEtiqueta` ADD CONSTRAINT `CategoriaEtiqueta_id_etiqueta_fkey` FOREIGN KEY (`id_etiqueta`) REFERENCES `Etiqueta`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CategoriaEspecialidad` ADD CONSTRAINT `CategoriaEspecialidad_id_categoria_fkey` FOREIGN KEY (`id_categoria`) REFERENCES `Categoria`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CategoriaEspecialidad` ADD CONSTRAINT `CategoriaEspecialidad_id_especialidad_fkey` FOREIGN KEY (`id_especialidad`) REFERENCES `Especialidad`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Ticket` ADD CONSTRAINT `Ticket_id_solicitante_fkey` FOREIGN KEY (`id_solicitante`) REFERENCES `Usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Ticket` ADD CONSTRAINT `Ticket_id_categoria_fkey` FOREIGN KEY (`id_categoria`) REFERENCES `Categoria`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HistorialTicket` ADD CONSTRAINT `HistorialTicket_id_ticket_fkey` FOREIGN KEY (`id_ticket`) REFERENCES `Ticket`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HistorialTicket` ADD CONSTRAINT `HistorialTicket_id_responsable_fkey` FOREIGN KEY (`id_responsable`) REFERENCES `Usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ImagenTicket` ADD CONSTRAINT `ImagenTicket_id_historial_fkey` FOREIGN KEY (`id_historial`) REFERENCES `HistorialTicket`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Asignacion` ADD CONSTRAINT `Asignacion_id_ticket_fkey` FOREIGN KEY (`id_ticket`) REFERENCES `Ticket`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Asignacion` ADD CONSTRAINT `Asignacion_id_tecnico_fkey` FOREIGN KEY (`id_tecnico`) REFERENCES `Tecnico`(`id_usuario`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Asignacion` ADD CONSTRAINT `Asignacion_id_regla_autotriage_fkey` FOREIGN KEY (`id_regla_autotriage`) REFERENCES `ReglaAutotriage`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Notificacion` ADD CONSTRAINT `Notificacion_id_remitente_fkey` FOREIGN KEY (`id_remitente`) REFERENCES `Usuario`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Notificacion` ADD CONSTRAINT `Notificacion_id_destinatario_fkey` FOREIGN KEY (`id_destinatario`) REFERENCES `Usuario`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Valoracion` ADD CONSTRAINT `Valoracion_id_ticket_fkey` FOREIGN KEY (`id_ticket`) REFERENCES `Ticket`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
