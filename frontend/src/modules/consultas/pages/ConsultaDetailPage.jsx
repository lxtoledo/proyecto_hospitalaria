import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { consultaService } from '../services/consultaService';

const ConsultaDetailPage = () => {
    const { id } = useParams();
    const [consulta, setConsulta] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchConsulta = async () => {
            try {
                const response = await consultaService.getConsultaById(id);
                setConsulta(response.data);
            } catch (error) {
                console.error("Error al cargar la consulta:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchConsulta();
    }, [id]);

    if (loading) return <div className="text-center mt-10 text-gray-600">Cargando detalles de la consulta...</div>;
    if (!consulta) return <div className="text-center mt-10 text-red-500">No se encontró la consulta.</div>;

    return (
        <div className="container mx-auto p-6 max-w-4xl">
            <Link to="/consultas" className="text-blue-600 hover:underline mb-6 inline-block">&larr; Volver a la lista de consultas</Link>
            <h1 className="text-4xl font-extrabold mb-8 text-gray-900">Detalle de la Consulta</h1>

            {/* Datos Generales */}
            <section className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold border-b pb-3 mb-6 text-gray-800">Datos Generales</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
                    <p><strong>Paciente:</strong> {consulta.paciente?.nombres} {consulta.paciente?.apellidos}</p>
                    <p><strong>Médico:</strong> {consulta.medico?.nombres} {consulta.medico?.apellidos}</p>
                    <p><strong>Fecha:</strong> {new Date(consulta.fecha).toLocaleDateString()}</p>
                    <p><strong>Hora:</strong> {consulta.hora}</p>
                    <p className="md:col-span-2"><strong>Motivo:</strong> {consulta.motivoConsulta}</p>
                    <p className="md:col-span-2"><strong>Observaciones:</strong> {consulta.observaciones}</p>
                </div>
            </section>

            {/* Diagnósticos */}
            <section className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-semibold border-b pb-3 mb-6 text-gray-800">Diagnósticos Registrados</h2>
                {consulta.diagnosticos && consulta.diagnosticos.length > 0 ? (
                    <ul className="list-disc list-inside space-y-3 text-gray-700">
                        {consulta.diagnosticos.map(diag => (
                            <li key={diag.idDiagnostico}>
                                <span className="font-semibold capitalize">{diag.tipo}:</span> {diag.descripcion}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-gray-500">No hay diagnósticos registrados para esta consulta.</p>
                )}
            </section>

            {/* Receta Médica */}
            <section className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold border-b pb-3 mb-6 text-gray-800">Receta Médica</h2>
                {consulta.receta ? (
                    <>
                        <p className="mb-4 text-gray-700"><strong>Indicaciones:</strong> {consulta.receta.indicaciones}</p>
                        <h3 className="font-semibold mb-3 text-gray-800">Medicamentos:</h3>
                        <ul className="divide-y divide-gray-200 text-gray-700">
                            {consulta.receta.detalles.map(det => (
                                <li key={det.idDetalleReceta} className="py-3">
                                    <strong>{det.medicamento}</strong> - {det.dosis}, {det.frecuencia} por {det.duracion}
                                </li>
                            ))}
                        </ul>
                    </>
                ) : (
                    <p className="text-gray-500">No hay una receta registrada para esta consulta.</p>
                )}
            </section>
        </div>
    );
};

export default ConsultaDetailPage;
