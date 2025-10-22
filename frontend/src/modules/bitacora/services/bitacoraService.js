import apiClient from '../../../api'; // <-- 1. Importa apiClient

// 2. Ya no se necesita la variable API_URL

export const bitacoraService = {
    getAll: () => {
        return apiClient.get('/bitacora'); // <-- 3. Usa apiClient y la ruta relativa
    },
};