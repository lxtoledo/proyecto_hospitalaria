import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { consultaService } from '../services/consultaService';
import { getPatientById } from '../../patients/services/patientService';
import { getMedicById } from '../../medics/services/medicService';

const AddConsultaPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    
    const [pacienteName, setPacienteName] = useState('');
    const [medicoName, setMedicoName] = useState('');

    const [formData, setFormData] = useState({
        idCita: '',
        idPaciente: '',
        idMedico: '',
        fecha: new Date().toISOString().slice(0, 10),
        hora: new Date().toTimeString().slice(0, 5),
        motivoConsulta: '',
        observaciones: ''
    });

    useEffect(() => {
        const citaId = searchParams.get('citaId');
        const pacienteId = searchParams.get('pacienteId');
        const medicoId = searchParams.get('medicoId');

        if (citaId && pacienteId && medicoId) {
            setFormData(prev => ({
                ...prev,
                idCita: citaId,
                idPaciente: pacienteId,
                idMedico: medicoId
            }));

            getPatientById(pacienteId).then(res => setPacienteName(`${res.data.nombres} ${res.data.apellidos}`));
            getMedicById(medicoId).then(res => setMedicoName(`${res.data.nombres} ${res.data.apellidos}`));
        }
    }, [searchParams]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await consultaService.createConsulta(formData);
            alert('Consulta registrada exitosamente');
            navigate('/citas');
        } catch (error) {
            console.error('Error al registrar la consulta:', error);
            alert('No se pudo registrar la consulta.');
        }
    };

    return (
        <div className="container mx-auto p-6 max-w-2xl">
            <h1 className="text-4xl font-extrabold mb-8 text-gray-900">Registrar Nueva Consulta</h1>
            <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="mb-6 p-4 bg-gray-100 rounded-lg text-gray-700">
                    <p><strong>Paciente:</strong> {pacienteName || 'Cargando...'}</p>
                    <p><strong>Médico:</strong> {medicoName || 'Cargando...'}</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Motivo de la Consulta</label>
                        <textarea
                            name="motivoConsulta"
                            value={formData.motivoConsulta}
                            onChange={handleChange}
                            rows="4"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Observaciones Médicas</label>
                        <textarea
                            name="observaciones"
                            value={formData.observaciones}
                            onChange={handleChange}
                            rows="4"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-md transition-colors duration-200"
                    >
                        Guardar Consulta
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddConsultaPage;
