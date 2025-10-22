import apiClient from '../../../api'; // <-- 1. Importa apiClient en lugar de axios

// Importamos los servicios de otros módulos que necesitamos para el formulario
import { getAllPatients } from '../../patients/services/patientService';
import { habitacionService } from '../../habitaciones/services/habitacionService';

// 2. Ya no se necesita la variable API_URL

export const hospitalizacionService = {
    getAllHospitalizaciones: () => {
        return apiClient.get('/hospitalizaciones'); // <-- 3. Usa apiClient y la ruta relativa
    },
    createHospitalizacion: (hospitalizacionData) => {
        return apiClient.post('/hospitalizaciones', hospitalizacionData);
    },
    // Esta función no cambia su lógica interna, porque ya llama a otros servicios que
    // (una vez actualizados) también usarán apiClient.
    fetchRequiredDataForForm: () => {
        return Promise.all([
            getAllPatients(),
            habitacionService.getAllHabitaciones()
        ]);
    }
    // Aquí puedes añadir las funciones de update y delete si las necesitas
};