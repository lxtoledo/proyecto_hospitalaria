import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { recetaService } from '../services/recetaService';

const AddRecetaPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    
    // Estado para los datos principales de la receta
    const [indicaciones, setIndicaciones] = useState('');
    const [idConsulta, setIdConsulta] = useState('');

    // Estado para la lista de medicamentos (detalles)
    const [detalles, setDetalles] = useState([]);
    
    // Estado para el medicamento que se está escribiendo actualmente
    const [detalleActual, setDetalleActual] = useState({
        medicamento: '',
        dosis: '',
        frecuencia: '',
        duracion: ''
    });

    useEffect(() => {
        const consultaId = searchParams.get('consultaId');
        if (consultaId) {
            setIdConsulta(consultaId);
        }
    }, [searchParams]);

    const handleDetailChange = (e) => {
        const { name, value } = e.target;
        setDetalleActual(prev => ({ ...prev, [name]: value }));
    };

    const handleAddDetail = () => {
        if (!detalleActual.medicamento) {
            alert('El nombre del medicamento es obligatorio.');
            return;
        }
        setDetalles([...detalles, detalleActual]);
        // Limpiar el formulario de detalle para el siguiente medicamento
        setDetalleActual({ medicamento: '', dosis: '', frecuencia: '', duracion: '' });
    };

    const handleRemoveDetail = (index) => {
        setDetalles(detalles.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const recetaData = {
            idConsulta,
            indicaciones,
            detalles // La lista de medicamentos
        };
        try {
            await recetaService.createReceta(recetaData);
            alert('Receta creada exitosamente');
            navigate('/consultas');
        } catch (error) {
            console.error("Error al crear la receta:", error);
            alert('No se pudo crear la receta.');
        }
    };

    return (
        <div className="container mx-auto p-4 max-w-4xl">
            <h1 className="text-3xl font-bold mb-6">Crear Nueva Receta</h1>
            <p className="mb-4">Para la Consulta ID: {idConsulta}</p>
            
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-6">
                {/* Indicaciones Generales */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Indicaciones Generales</label>
                    <textarea value={indicaciones} onChange={(e) => setIndicaciones(e.target.value)} rows="3" className="mt-1 block w-full px-3 py-2 border rounded-md"></textarea>
                </div>

                {/* Formulario para añadir medicamentos */}
                <div className="border-t pt-6">
                    <h2 className="text-xl font-semibold mb-4">Añadir Medicamento</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <input type="text" name="medicamento" placeholder="Medicamento" value={detalleActual.medicamento} onChange={handleDetailChange} className="md:col-span-1 block w-full px-3 py-2 border rounded-md" />
                        <input type="text" name="dosis" placeholder="Dosis" value={detalleActual.dosis} onChange={handleDetailChange} className="block w-full px-3 py-2 border rounded-md" />
                        <input type="text" name="frecuencia" placeholder="Frecuencia" value={detalleActual.frecuencia} onChange={handleDetailChange} className="block w-full px-3 py-2 border rounded-md" />
                        <input type="text" name="duracion" placeholder="Duración" value={detalleActual.duracion} onChange={handleDetailChange} className="block w-full px-3 py-2 border rounded-md" />
                    </div>
                    <button type="button" onClick={handleAddDetail} className="mt-4 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded">
                        + Añadir a la Receta
                    </button>
                </div>

                {/* Lista de medicamentos añadidos */}
                {detalles.length > 0 && (
                    <div className="border-t pt-6">
                        <h2 className="text-xl font-semibold mb-4">Medicamentos en la Receta</h2>
                        <ul className="space-y-2">
                            {detalles.map((detalle, index) => (
                                <li key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded">
                                    <span><strong>{detalle.medicamento}</strong> ({detalle.dosis}, {detalle.frecuencia}, por {detalle.duracion})</span>
                                    <button type="button" onClick={() => handleRemoveDetail(index)} className="text-red-500 hover:text-red-700">Quitar</button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Botón de envío final */}
                <div className="pt-6">
                    <button type="submit" className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Guardar Receta Completa
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddRecetaPage;