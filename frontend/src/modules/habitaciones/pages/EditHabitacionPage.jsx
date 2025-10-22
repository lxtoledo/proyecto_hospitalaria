// src/modules/habitaciones/pages/EditHabitacionPage.jsx
import React, { useEffect, useState } from 'react';
import { habitacionService } from '../services/habitacionService';
import { useNavigate, useParams } from 'react-router-dom';

const EditHabitacionPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [formData, setFormData] = useState({
        numero: '',
        tipo: '',
        estado: 'Disponible'
    });

    useEffect(() => {
        const fetchHabitacion = async () => {
            const response = await habitacionService.getHabitacionById(id);
            setFormData(response.data);
        };
        fetchHabitacion();
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await habitacionService.updateHabitacion(id, formData);
        navigate('/habitaciones');
    };

    return (
        <div className="container mx-auto p-4 max-w-2xl">
            <h1 className="text-3xl font-bold mb-6">Editar Habitación</h1>
            <div className="bg-white p-8 rounded shadow">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block font-medium">Número</label>
                        <input type="text" name="numero" value={formData.numero} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
                    </div>
                    <div>
                        <label className="block font-medium">Tipo</label>
                        <input type="text" name="tipo" value={formData.tipo} onChange={handleChange} required className="w-full border px-3 py-2 rounded" />
                    </div>
                    <div>
                        <label className="block font-medium">Estado</label>
                        <select name="estado" value={formData.estado} onChange={handleChange} className="w-full border px-3 py-2 rounded">
                            <option value="Disponible">Disponible</option>
                            <option value="Ocupada">Ocupada</option>
                            <option value="Mantenimiento">Mantenimiento</option>
                        </select>
                    </div>
                    <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded w-full">Actualizar</button>
                </form>
            </div>
        </div>
    );
};

export default EditHabitacionPage;
