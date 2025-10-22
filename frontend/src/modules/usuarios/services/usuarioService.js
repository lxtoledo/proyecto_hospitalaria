import apiClient from '../../../api'; // <-- 1. Importa apiClient en lugar de axios

// 2. Ya no se necesita la variable API_URL

export const usuarioService = {
    getAllUsuarios: () => {
        return apiClient.get('/usuarios'); // <-- 3. Usa apiClient y la ruta relativa
    },
    getUsuarioById: (id) => {
        return apiClient.get(`/usuarios/${id}`);
    },
    createUsuario: (usuario) => {
        return apiClient.post('/usuarios', usuario);
    },
    updateUsuario: (id, usuario) => {
        return apiClient.put(`/usuarios/${id}`, usuario);
    },
    deleteUsuario: (id) => {
        return apiClient.delete(`/usuarios/${id}`);
    }
};