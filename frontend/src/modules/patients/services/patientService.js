import apiClient from '../../../api'; // <-- 1. Importa apiClient en lugar de axios

// 2. Ya no necesitamos la variable API_URL aquí

// Función para obtener todos los pacientes
export const getAllPatients = () => {
    return apiClient.get('/pacientes'); // <-- 3. Usa apiClient y la ruta relativa
};

// Función para obtener un paciente por su ID
export const getPatientById = (id) => {
    return apiClient.get(`/pacientes/${id}`);
};

// Función para crear un nuevo paciente
export const createPatient = (patient) => {
    return apiClient.post('/pacientes', patient);
};

// Función para actualizar un paciente
export const updatePatient = (id, patient) => {
    return apiClient.put(`/pacientes/${id}`, patient);
};

// Función para eliminar un paciente
export const deletePatient = (id) => {
    return apiClient.delete(`/pacientes/${id}`);
};