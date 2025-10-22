import apiClient from '../../../api'; // <-- 1. Importa apiClient

// 2. Ya no se necesita la variable API_URL

export const especialidadService = {
    getAll: () => {
        return apiClient.get('/especialidades'); // <-- 3. Usa apiClient y la ruta relativa
    },
    getById: (id) => {
        return apiClient.get(`/especialidades/${id}`);
    },
    create: (data) => {
        return apiClient.post('/especialidades', data);
    },
    update: (id, data) => {
        return apiClient.put(`/especialidades/${id}`, data);
    },
    delete: (id) => {
        return apiClient.delete(`/especialidades/${id}`);
    },
};