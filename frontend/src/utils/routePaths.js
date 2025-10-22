// Rutas para el módulo de pacientes
export const PATIENT_ROUTES = {
    LIST: '/pacientes',
    ADD: '/pacientes/agregar',
    EDIT: (id) => `/pacientes/editar/${id}`,
};

// Rutas para el módulo de médicos
export const MEDIC_ROUTES = {
    LIST: '/medicos',
    ADD: '/medicos/agregar',
    EDIT: (id) => `/medicos/editar/${id}`,
};

// Rutas para el módulo de citas
export const CITA_ROUTES = {
    LIST: '/citas',
    ADD: '/citas/agregar',
    EDIT: (id) => `/citas/editar/${id}`,
};

// Rutas para el módulo de consultas
export const CONSULTA_ROUTES = {
    LIST: '/consultas',
    ADD: '/consultas/agregar',
    DETAIL: (id) => `/consultas/${id}`,
};

// Rutas para el módulo de diagnósticos
export const DIAGNOSTICO_ROUTES = {
    ADD: '/diagnosticos/add',
};


// Rutas para el módulo de especialidades
export const ESPECIALIDAD_ROUTES = {
    LIST: '/especialidades',
    ADD: '/especialidades/agregar',
    EDIT: (id) => `/especialidades/editar/${id}`,
};

// Rutas para el módulo de habitaciones
export const HABITACION_ROUTES = {
    LIST: '/habitaciones',
    ADD: '/habitaciones/agregar',
    EDIT: (id) => `/habitaciones/editar/${id}`,
};

// Rutas para el módulo de hospitalizaciones
export const HOSPITALIZACION_ROUTES = {
    LIST: '/hospitalizaciones',
    ADD: '/hospitalizaciones/agregar',
};

// Rutas para el módulo de facturación
export const FACTURACION_ROUTES = {
    LIST: '/facturacion',
    ADD: '/facturacion/agregar',
    DETAIL: (id) => `/facturacion/${id}`,
};

// Rutas para el módulo de usuarios
export const USUARIO_ROUTES = {
    LIST: '/usuarios',
    ADD: '/usuarios/agregar',
    EDIT: (id) => `/usuarios/editar/${id}`,
};

// Otras rutas
export const OTHER_ROUTES = {
    DASHBOARD: '/dashboard',
    LOGIN: '/login',
    BITACORA: '/bitacora',
};