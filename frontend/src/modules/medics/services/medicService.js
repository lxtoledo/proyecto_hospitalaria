import apiClient from '../../../api'; // <-- 1. Importa apiClient en lugar de axios

// 2. Ya no se necesita la variable API_URL

export const getAllMedics = () => {
    return apiClient.get('/medicos'); // <-- 3. Usa apiClient y la ruta relativa
};

export const getMedicById = (id) => {
    return apiClient.get(`/medicos/${id}`);
};

export const createMedic = (medic) => {
    return apiClient.post('/medicos', medic);
};

export const updateMedic = (id, medic) => {
    return apiClient.put(`/medicos/${id}`, medic);
};

export const deleteMedic = (id) => {
    return apiClient.delete(`/medicos/${id}`);
};