import apiClient from '../../../api'; // <-- 1. Importa apiClient en lugar de axios

// 2. Ya no se necesita la variable API_URL

export const recetaService = {
    // Obtener todas las recetas
    getAllRecetas: () => {
        return apiClient.get('/recetas'); // <-- 3. Usa apiClient y la ruta relativa
    },

    // Obtener una receta por ID
    getRecetaById: (id) => {
        return apiClient.get(`/recetas/${id}`);
    },

    // Crear una nueva receta
    createReceta: (recetaData) => {
        return apiClient.post('/recetas', recetaData);
    },

    // Actualizar una receta existente
    updateReceta: (id, updatedData) => {
        return apiClient.put(`/recetas/${id}`, updatedData);
    },

    // Eliminar una receta por ID
    deleteReceta: (id) => {
        return apiClient.delete(`/recetas/${id}`);
    }
};