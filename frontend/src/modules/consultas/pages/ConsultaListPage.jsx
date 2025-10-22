import React, { useState, useEffect } from 'react';
import { consultaService } from '../services/consultaService';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiEye, FiFileText, FiClipboard } from 'react-icons/fi';
import styles from '../../../styles/list.module.css';
import DataTable from '../../../components/DataTable';
import { CONSULTA_ROUTES } from '../../../utils/routePaths';

const ConsultaListPage = () => {
    const [consultas, setConsultas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchConsultas = async () => {
            try {
                const res = await consultaService.getAllConsultas();
                setConsultas(res.data);
            } catch (err) {
                console.error("Error al cargar las consultas:", err);
                setError('No se pudieron cargar las consultas');
            } finally {
                setLoading(false);
            }
        };
        fetchConsultas();
    }, []);

    const handleRowClick = (id) => {
        if (id) {
            navigate(`${CONSULTA_ROUTES.LIST}/${id}`);
        }
    };

    const filteredConsultas = consultas.filter(consulta => 
        consulta.paciente?.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
        consulta.paciente?.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
        consulta.medico?.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
        consulta.medico?.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
        consulta.fecha.includes(searchTerm)
    );

    return (
        <div className={styles.listContainer}>
            <div className={styles.header}>
                <h1 className={styles.title}>Historial de Consultas</h1>
            </div>

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <FiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Buscar por paciente, médico o fecha..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
            </div>

            <DataTable
                columns={[
                    { 
                        field: 'paciente',
                        header: 'Paciente',
                        render: (_, consulta) => `${consulta.paciente?.nombres} ${consulta.paciente?.apellidos}`
                    },
                    { 
                        field: 'medico',
                        header: 'Médico',
                        render: (_, consulta) => `${consulta.medico?.nombres} ${consulta.medico?.apellidos}`
                    },
                    { field: 'fecha', header: 'Fecha' }
                ]}
                data={filteredConsultas}
                loading={loading}
                error={error}
                onRowClick={(consulta) => handleRowClick(consulta.idConsulta)}
                rowClassName={styles.clickableRow}
                actions={(consulta) => (
                    <>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleRowClick(consulta.idConsulta);
                            }}
                            className={styles.actionButton}
                            title="Ver detalles"
                        >
                            <FiEye />
                        </button>
                        <Link
                            to={`/diagnosticos/add?consultaId=${consulta.idConsulta}`}
                            onClick={(e) => e.stopPropagation()}
                            className={styles.actionButton}
                            title="Añadir diagnóstico"
                        >
                            <FiClipboard />
                        </Link>
                        <Link
                            to={`/recetas/add?consultaId=${consulta.idConsulta}`}
                            onClick={(e) => e.stopPropagation()}
                            className={styles.actionButton}
                            title="Crear receta"
                        >
                            <FiFileText />
                        </Link>
                    </>
                )}
            />
        </div>
    );
};

export default ConsultaListPage;