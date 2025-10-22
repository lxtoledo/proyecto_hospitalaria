import apiClient from '../../../api'; // <-- 1. Importa apiClient

// 2. Ya no se necesita la variable API_URL

export const diagnosticoService = {
    // Obtener todos los diagnósticos
    getAllDiagnosticos: () => {
        return apiClient.get('/diagnosticos'); // <-- 3. Usa apiClient y la ruta relativa
    },

    // Obtener un diagnóstico por ID
    getDiagnosticoById: (id) => {
        return apiClient.get(`/diagnosticos/${id}`);
    },

    // Crear un nuevo diagnóstico
    createDiagnostico: (diagnosticoData) => {
        return apiClient.post('/diagnosticos', diagnosticoData);
    },

    // Actualizar un diagnóstico existente
    updateDiagnostico: (id, updatedData) => {
        return apiClient.put(`/diagnosticos/${id}`, updatedData);
    },

    // Eliminar un diagnóstico por ID
    deleteDiagnostico: (id) => {
        return apiClient.delete(`/diagnosticos/${id}`);
    }
};