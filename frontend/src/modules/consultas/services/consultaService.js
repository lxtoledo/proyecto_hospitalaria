import apiClient from '../../../api'; // <-- 1. Importa apiClient

// 2. Ya no se necesita la variable API_URL

export const consultaService = {
    /**
     * Obtiene todas las consultas.
     */
    getAllConsultas: () => {
        return apiClient.get('/consultas'); // <-- 3. Usa apiClient y la ruta relativa
    },

    /**
     * Obtiene una consulta por su ID.
     */
    getConsultaById: (id) => {
        return apiClient.get(`/consultas/${id}`);
    },

    /**
     * Crea una nueva consulta.
     */
    createConsulta: (consultaData) => {
        return apiClient.post('/consultas', consultaData);
    },

    /**
     * Actualiza una consulta existente.
     */
    updateConsulta: (id, consultaData) => {
        return apiClient.put(`/consultas/${id}`, consultaData);
    },

    /**
     * Elimina una consulta por su ID.
     */
    deleteConsulta: (id) => {
        return apiClient.delete(`/consultas/${id}`);
    }
};