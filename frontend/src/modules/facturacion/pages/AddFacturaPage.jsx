import React, { useState, useEffect } from 'react';
import { facturaService } from '../services/facturaService';
import { useNavigate } from 'react-router-dom';

const AddFacturaPage = () => {
    const navigate = useNavigate(); // Todavía lo dejamos por si lo usas en otro lado
    const [pacientes, setPacientes] = useState([]);
    
    // Estado principal de la factura
    const [facturaData, setFacturaData] = useState({
        idPaciente: '',
        fechaEmision: new Date().toISOString().slice(0, 16),
        estado: 'pendiente',
    });
    
    // Estados para el detalle
    const [detalles, setDetalles] = useState([]);
    const [detalleActual, setDetalleActual] = useState({ concepto: '', monto: '' });

    useEffect(() => {
        facturaService.fetchRequiredDataForForm()
            .then(res => setPacientes(res.data))
            .catch(err => console.error("Error al cargar pacientes:", err));
    }, []);

    const handleMainChange = (e) => {
        const { name, value } = e.target;
        setFacturaData(prev => ({ ...prev, [name]: value }));
    };

    const handleDetailChange = (e) => {
        const { name, value } = e.target;
        setDetalleActual(prev => ({ ...prev, [name]: value }));
    };

    const handleAddDetail = () => {
        if (!detalleActual.concepto || !detalleActual.monto) {
            alert('El concepto y el monto son obligatorios.');
            return;
        }
        setDetalles([...detalles, detalleActual]);
        setDetalleActual({ concepto: '', monto: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const total = detalles.reduce((sum, item) => sum + parseFloat(item.monto), 0);
        const finalFacturaData = { ...facturaData, detalles, total };
        
        try {
            await facturaService.createFactura(finalFacturaData);
            alert('Factura creada exitosamente');
            // V ↓↓↓ ESTA ES LA LÍNEA MODIFICADA ↓↓↓ V
            window.location.href = '/facturas'; // Fuerza la recarga de la página de la lista
        } catch (error) {
            console.error("Error al crear la factura:", error);
            alert("No se pudo crear la factura.");
        }
    };

    return (
        <div className="container mx-auto p-4 max-w-4xl">
            <h1 className="text-3xl font-bold mb-6">Crear Nueva Factura</h1>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-6">
                {/* Datos de la Factura */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Paciente</label>
                        <select name="idPaciente" value={facturaData.idPaciente} onChange={handleMainChange} required className="mt-1 block w-full px-3 py-2 border rounded-md">
                            <option value="">Seleccione un paciente</option>
                            {pacientes.map(p => (
                                <option key={p.idPaciente} value={p.idPaciente}>{p.nombres} {p.apellidos}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Fecha de Emisión</label>
                        <input type="datetime-local" name="fechaEmision" value={facturaData.fechaEmision} onChange={handleMainChange} required className="mt-1 block w-full px-3 py-2 border rounded-md" />
                    </div>
                </div>

                {/* Formulario para añadir detalles */}
                <div className="border-t pt-6">
                    <h2 className="text-xl font-semibold mb-4">Añadir Concepto a la Factura</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        <input type="text" name="concepto" placeholder="Concepto (ej. Consulta)" value={detalleActual.concepto} onChange={handleDetailChange} className="md:col-span-2 block w-full px-3 py-2 border rounded-md" />
                        <input type="number" name="monto" placeholder="Monto (ej. 150.00)" value={detalleActual.monto} onChange={handleDetailChange} className="block w-full px-3 py-2 border rounded-md" />
                    </div>
                    <button type="button" onClick={handleAddDetail} className="mt-4 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded">
                        + Añadir Concepto
                    </button>
                </div>

                {/* Lista de detalles añadidos */}
                {detalles.length > 0 && (
                    <div className="border-t pt-6">
                        <h2 className="text-xl font-semibold mb-4">Detalles de la Factura</h2>
                        <ul className="space-y-2">
                            {detalles.map((detalle, index) => (
                                <li key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded">
                                    <span>{detalle.concepto}</span>
                                    <span className="font-semibold">S/ {parseFloat(detalle.monto).toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                
                {/* Botón de envío final */}
                <div className="pt-6">
                    <button type="submit" className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Guardar Factura
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddFacturaPage;