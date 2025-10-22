-- Creación de la base de datos (si no existe)
CREATE DATABASE IF NOT EXISTS hospital_db;
USE hospital_db;

-- ---------------------------------------------------------------------
-- 1. Módulo de Pacientes
-- ---------------------------------------------------------------------

CREATE TABLE Paciente (
    idPaciente INT PRIMARY KEY AUTO_INCREMENT,
    dni VARCHAR(20) NOT NULL UNIQUE,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    fechaNacimiento DATE,
    sexo CHAR(1), -- M o F
    direccion VARCHAR(255),
    telefono VARCHAR(15),
    correo VARCHAR(100),
    estado VARCHAR(10) NOT NULL -- activo/inactivo
);

CREATE TABLE HistoriaClinica (
    idHistoria INT PRIMARY KEY AUTO_INCREMENT,
    idPaciente INT NOT NULL UNIQUE, -- FK y UNIQUE para 1:1
    fechaApertura DATE NOT NULL,
    observaciones TEXT,
    FOREIGN KEY (idPaciente) REFERENCES Paciente(idPaciente)
);

CREATE TABLE AntecedenteMedico (
    idAntecedente INT PRIMARY KEY AUTO_INCREMENT,
    idHistoria INT NOT NULL, -- FK
    tipo VARCHAR(50) NOT NULL, -- alergias, enfermedades previas
    descripcion TEXT,
    FOREIGN KEY (idHistoria) REFERENCES HistoriaClinica(idHistoria)
);

-- ---------------------------------------------------------------------
-- 3. Módulo de Médicos y Especialidades
-- ---------------------------------------------------------------------

CREATE TABLE Medico (
    idMedico INT PRIMARY KEY AUTO_INCREMENT,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    colegiatura VARCHAR(50) NOT NULL UNIQUE,
    telefono VARCHAR(15),
    correo VARCHAR(100),
    estado VARCHAR(10) NOT NULL -- activo/inactivo
);

CREATE TABLE Especialidad (
    idEspecialidad INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT
);

CREATE TABLE MedicoEspecialidad (
    idMedicoEsp INT PRIMARY KEY AUTO_INCREMENT,
    idMedico INT NOT NULL, -- FK
    idEspecialidad INT NOT NULL, -- FK
    FOREIGN KEY (idMedico) REFERENCES Medico(idMedico),
    FOREIGN KEY (idEspecialidad) REFERENCES Especialidad(idEspecialidad),
    UNIQUE (idMedico, idEspecialidad)
);

-- ---------------------------------------------------------------------
-- 2. Módulo de Citas Médicas
-- ---------------------------------------------------------------------

CREATE TABLE Cita (
    idCita INT PRIMARY KEY AUTO_INCREMENT,
    idPaciente INT NOT NULL, -- FK
    idMedico INT NOT NULL, -- FK
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    motivo TEXT,
    estado VARCHAR(20) NOT NULL, -- programada, atendida, cancelada
    FOREIGN KEY (idPaciente) REFERENCES Paciente(idPaciente),
    FOREIGN KEY (idMedico) REFERENCES Medico(idMedico)
);

-- ---------------------------------------------------------------------
-- 4. Módulo de Consultas y Diagnósticos
-- ---------------------------------------------------------------------

CREATE TABLE Consulta (
    idConsulta INT PRIMARY KEY AUTO_INCREMENT,
    idCita INT NOT NULL UNIQUE, -- FK
    idMedico INT NOT NULL, -- FK
    idPaciente INT NOT NULL, -- FK
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    motivoConsulta TEXT,
    observaciones TEXT,
    FOREIGN KEY (idCita) REFERENCES Cita(idCita),
    FOREIGN KEY (idMedico) REFERENCES Medico(idMedico),
    FOREIGN KEY (idPaciente) REFERENCES Paciente(idPaciente)
);

CREATE TABLE Diagnostico (
    idDiagnostico INT PRIMARY KEY AUTO_INCREMENT,
    idConsulta INT NOT NULL, -- FK
    descripcion TEXT,
    tipo VARCHAR(20) NOT NULL, -- presuntivo/definitivo
    FOREIGN KEY (idConsulta) REFERENCES Consulta(idConsulta)
);

CREATE TABLE RecetaMedica (
    idReceta INT PRIMARY KEY AUTO_INCREMENT,
    idConsulta INT NOT NULL UNIQUE, -- FK
    indicaciones TEXT,
    FOREIGN KEY (idConsulta) REFERENCES Consulta(idConsulta)
);

CREATE TABLE DetalleReceta (
    idDetalleReceta INT PRIMARY KEY AUTO_INCREMENT,
    idReceta INT NOT NULL, -- FK
    medicamento VARCHAR(150) NOT NULL,
    dosis VARCHAR(50),
    frecuencia VARCHAR(50),
    duracion VARCHAR(50),
    FOREIGN KEY (idReceta) REFERENCES RecetaMedica(idReceta)
);

-- ---------------------------------------------------------------------
-- 5. Módulo de Hospitalización
-- ---------------------------------------------------------------------

CREATE TABLE Habitacion (
    idHabitacion INT PRIMARY KEY AUTO_INCREMENT,
    numero VARCHAR(10) NOT NULL UNIQUE,
    tipo VARCHAR(50) NOT NULL, -- UCI, general, emergencia
    estado VARCHAR(20) NOT NULL -- disponible, ocupada, mantenimiento
);

CREATE TABLE Hospitalizacion (
    idHosp INT PRIMARY KEY AUTO_INCREMENT,
    idPaciente INT NOT NULL, -- FK
    idHabitacion INT NOT NULL, -- FK
    fechaIngreso DATETIME NOT NULL,
    fechaAlta DATETIME,
    diagnosticoIngreso TEXT,
    estado VARCHAR(20) NOT NULL, -- activo, dado de alta
    FOREIGN KEY (idPaciente) REFERENCES Paciente(idPaciente),
    FOREIGN KEY (idHabitacion) REFERENCES Habitacion(idHabitacion)
);

-- ---------------------------------------------------------------------
-- 6. Módulo de Facturación
-- ---------------------------------------------------------------------

CREATE TABLE Factura (
    idFactura INT PRIMARY KEY AUTO_INCREMENT,
    idPaciente INT NOT NULL, -- FK
    fechaEmision DATETIME NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    estado VARCHAR(20) NOT NULL, -- pendiente, pagado
    FOREIGN KEY (idPaciente) REFERENCES Paciente(idPaciente)
);

CREATE TABLE DetalleFactura (
    idDetalleFactura INT PRIMARY KEY AUTO_INCREMENT,
    idFactura INT NOT NULL, -- FK
    concepto VARCHAR(150) NOT NULL, -- consulta, medicamento, procedimiento
    monto DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (idFactura) REFERENCES Factura(idFactura)
);

-- ---------------------------------------------------------------------
-- 7. Módulo de Administración y Seguridad
-- ---------------------------------------------------------------------

CREATE TABLE Usuario (
    idUsuario INT PRIMARY KEY AUTO_INCREMENT,
    nombreUsuario VARCHAR(50) NOT NULL UNIQUE,
    contraseña VARCHAR(255) NOT NULL, -- RNF2: Debe encriptarse en la aplicación
    rol VARCHAR(50) NOT NULL -- admin, medico, recepcionista, enfermera
);

CREATE TABLE Bitacora (
    idBitacora INT PRIMARY KEY AUTO_INCREMENT,
    idUsuario INT, -- FK
    accion VARCHAR(255) NOT NULL,
    fechaHora DATETIME NOT NULL,
    FOREIGN KEY (idUsuario) REFERENCES Usuario(idUsuario)
);

select * from factura;