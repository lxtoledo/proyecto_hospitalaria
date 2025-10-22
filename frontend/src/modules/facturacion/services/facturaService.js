import apiClient from '../../../api'; // <-- 1. IMPORTA apiClient EN LUGAR DE axios
import { getAllPatients } from '../../patients/services/patientService';

// 2. Ya no se necesita la URL base aquí

export const facturaService = {
    getAllFacturas: () => {
        return apiClient.get('/facturas'); // <-- 3. USA apiClient Y RUTAS RELATIVAS
    },
    getFacturaById: (id) => {
        return apiClient.get(`/facturas/${id}`);
    },
    createFactura: (facturaData) => {
        return apiClient.post('/facturas', facturaData);
    },
    updateFactura: (id, facturaData) => {
        return apiClient.put(`/facturas/${id}`, facturaData);
    },
    deleteFactura: (id) => {
        return apiClient.delete(`/facturas/${id}`);
    },
    fetchRequiredDataForForm: () => {
        return getAllPatients();
    }
};