import React, { useState, useEffect } from 'react';
import { hospitalizacionService } from '../services/hospitalizacionService';
import { useNavigate } from 'react-router-dom';

const AddHospitalizacionPage = () => {
    const navigate = useNavigate();
    const [pacientes, setPacientes] = useState([]);
    const [habitaciones, setHabitaciones] = useState([]);
    const [formData, setFormData] = useState({
        idPaciente: '',
        idHabitacion: '',
        fechaIngreso: new Date().toISOString().slice(0, 16), // Fecha y hora actual
        diagnosticoIngreso: '',
        estado: 'activo'
    });

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const [pacientesRes, habitacionesRes] = await hospitalizacionService.fetchRequiredDataForForm();
                setPacientes(pacientesRes.data);
                // Filtramos para mostrar solo habitaciones disponibles
                setHabitaciones(habitacionesRes.data.filter(h => h.estado === 'disponible'));
            } catch (error) {
                console.error("Error al cargar datos:", error);
            }
        };
        loadInitialData();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await hospitalizacionService.createHospitalizacion(formData);
            alert('Ingreso registrado exitosamente.');
            navigate('/hospitalizaciones');
        } catch (error) {
            console.error("Error al registrar el ingreso:", error);
            alert('No se pudo registrar el ingreso.');
        }
    };

    return (
        <div className="container mx-auto p-4 max-w-2xl">
            <h1 className="text-3xl font-bold mb-6">Registrar Ingreso de Paciente</h1>
            <div className="bg-white p-8 rounded-lg shadow-md">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Paciente</label>
                        <select name="idPaciente" value={formData.idPaciente} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border rounded-md">
                            <option value="">Seleccione un paciente</option>
                            {pacientes.map(p => (
                                <option key={p.idPaciente} value={p.idPaciente}>{p.nombres} {p.apellidos}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Habitación Disponible</label>
                        <select name="idHabitacion" value={formData.idHabitacion} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border rounded-md">
                            <option value="">Seleccione una habitación</option>
                            {habitaciones.map(h => (
                                <option key={h.idHabitacion} value={h.idHabitacion}>N° {h.numero} ({h.tipo})</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Fecha y Hora de Ingreso</label>
                        <input type="datetime-local" name="fechaIngreso" value={formData.fechaIngreso} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border rounded-md" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Diagnóstico de Ingreso</label>
                        <textarea name="diagnosticoIngreso" value={formData.diagnosticoIngreso} onChange={handleChange} rows="3" className="mt-1 block w-full px-3 py-2 border rounded-md"></textarea>
                    </div>
                    <div className="pt-4">
                        <button type="submit" className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                            Registrar Ingreso
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddHospitalizacionPage;