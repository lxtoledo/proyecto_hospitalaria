import apiClient from '../../../api'; // <-- 1. Importa apiClient

// Importamos los servicios de otros módulos que necesitamos
import { getAllPatients } from '../../patients/services/patientService';
import { getAllMedics } from '../../medics/services/medicService';

// 2. Ya no se necesita la variable API_URL

export const citaService = {
    /**
     * Obtiene todas las citas del backend.
     */
    getAllCitas: () => {
        return apiClient.get('/citas'); // <-- 3. Usa apiClient y la ruta relativa
    },

    /**
     * Obtiene una cita específica por su ID.
     */
    getCitaById: (id) => {
        return apiClient.get(`/citas/${id}`);
    },

    /**
     * Crea una nueva cita en el backend.
     */
    createCita: (citaData) => {
        return apiClient.post('/citas', citaData);
    },

    /**
     * Actualiza una cita existente.
     */
    updateCita: (id, citaData) => {
        return apiClient.put(`/citas/${id}`, citaData);
    },

    /**
     * Elimina una cita por su ID.
     */
    deleteCita: (id) => {
        return apiClient.delete(`/citas/${id}`);
    },

    /**
     * Función auxiliar para cargar datos necesarios para los formularios de citas.
     * Esta función no cambia, ya que llama a otros servicios que ya hemos actualizado.
     */
    fetchRequiredDataForForm: () => {
        return Promise.all([
            getAllPatients(),
            getAllMedics()
        ]);
    }
};