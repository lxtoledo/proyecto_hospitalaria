import apiClient from '../../../api'; // <-- 1. Importa apiClient

// 2. Ya no se necesita la variable API_URL

export const habitacionService = {
    getAllHabitaciones: () => {
        return apiClient.get('/habitaciones'); // <-- 3. Usa apiClient y la ruta relativa
    },
    getById: (id) => {
        return apiClient.get(`/habitaciones/${id}`);
    },
    create: (data) => {
        return apiClient.post('/habitaciones', data);
    },
    update: (id, data) => {
        return apiClient.put(`/habitaciones/${id}`, data);
    },
    delete: (id) => {
        return apiClient.delete(`/habitaciones/${id}`);
    }
};