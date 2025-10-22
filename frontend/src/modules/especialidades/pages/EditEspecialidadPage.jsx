import React, { useEffect, useState } from 'react';
import { especialidadService } from '../services/especialidadService';
import { useNavigate, useParams } from 'react-router-dom';

const EditEspecialidadPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [formData, setFormData] = useState({ nombre: '', descripcion: '' });

    useEffect(() => {
        const fetchData = async () => {
            const response = await especialidadService.getById(id);
            setFormData(response.data);
        };
        fetchData();
    }, [id]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await especialidadService.update(id, formData);
        navigate('/especialidades');
    };

    return (
        <div className="container mx-auto p-4 max-w-2xl">
            <h1 className="text-3xl font-bold mb-6">Editar Especialidad</h1>
            <div className="bg-white p-8 rounded-lg shadow-md">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nombre</label>
                        <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border rounded-md" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Descripción</label>
                        <textarea name="descripcion" value={formData.descripcion} onChange={handleChange} rows="3" className="mt-1 block w-full px-3 py-2 border rounded-md"></textarea>
                    </div>
                    <div className="pt-4">
                        <button type="submit" className="w-full bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Actualizar</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditEspecialidadPage;
