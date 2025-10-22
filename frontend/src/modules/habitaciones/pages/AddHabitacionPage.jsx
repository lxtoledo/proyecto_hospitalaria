// src/modules/habitaciones/pages/AddHabitacionPage.jsx
import React, { useState } from 'react';
import { habitacionService } from '../services/habitacionService';
import { useNavigate } from 'react-router-dom';

const AddHabitacionPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        numero: '',
        tipo: '',
        estado: 'Disponible'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await habitacionService.createHabitacion(formData);
        navigate('/habitaciones');
    };

    return (
        <div className="container mx-auto p-4 max-w-2xl">
            <h1 className="text-3xl font-bold mb-6">Añadir Habitación</h1>
            <div className="bg-white p-8 rounded shadow">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block font-medium">Número</label>
                        <input type="text" name="numero" onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
                    </div>
                    <div>
                        <label className="block font-medium">Tipo</label>
                        <input type="text" name="tipo" onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
                    </div>
                    <div>
                        <label className="block font-medium">Estado</label>
                        <select name="estado" value={formData.estado} onChange={handleChange} className="w-full border px-3 py-2 rounded">
                            <option value="Disponible">Disponible</option>
                            <option value="Ocupada">Ocupada</option>
                            <option value="Mantenimiento">Mantenimiento</option>
                        </select>
                    </div>
                    <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded w-full">Guardar</button>
                </form>
            </div>
        </div>
    );
};

export default AddHabitacionPage;
