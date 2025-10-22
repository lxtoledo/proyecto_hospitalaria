import React, { useState, useEffect } from 'react';
import { hospitalizacionService } from '../services/hospitalizacionService';
import { Link } from 'react-router-dom';
import { FiPlus, FiSearch } from 'react-icons/fi';
import styles from '../../../styles/list.module.css';
import DataTable from '../../../components/DataTable';
import { HOSPITALIZACION_ROUTES } from '../../../utils/routePaths';

const HospitalizacionListPage = () => {
    const [hospitalizaciones, setHospitalizaciones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await hospitalizacionService.getAllHospitalizaciones();
                setHospitalizaciones(response.data);
            } catch (error) {
                console.error('Error al cargar las hospitalizaciones:', error);
                setError('Error al cargar las hospitalizaciones');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const getStatusClass = (estado) => {
        switch (estado.toLowerCase()) {
            case 'activo':
                return styles.statusActive;
            case 'alta':
                return styles.statusCompleted;
            default:
                return styles.statusPending;
        }
    };

    const filteredHospitalizaciones = hospitalizaciones.filter(h => 
        h.paciente?.nombres?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.paciente?.apellidos?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.habitacion?.numero?.toString().includes(searchTerm) ||
        h.diagnosticoIngreso?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.estado?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className={styles.listContainer}>Cargando hospitalizaciones...</div>;
    }

    if (error) {
        return <div className={styles.listContainer}>{error}</div>;
    }

    return (
        <div className={styles.listContainer}>
            <div className={styles.header}>
                <h1 className={styles.title}>Pacientes Hospitalizados</h1>
                <Link to={HOSPITALIZACION_ROUTES.ADD} className={styles.addButton}>
                    <FiPlus />
                    <span>Registrar Ingreso</span>
                </Link>
            </div>

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <FiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Buscar por paciente, habitación o diagnóstico..."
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
                        render: (_, h) => `${h.paciente?.nombres} ${h.paciente?.apellidos}`
                    },
                    { 
                        field: 'habitacion', 
                        header: 'Habitación',
                        render: (_, h) => `N° ${h.habitacion?.numero} (${h.habitacion?.tipo})`
                    },
                    { 
                        field: 'fechaIngreso', 
                        header: 'Fecha de Ingreso',
                        render: (fechaIngreso) => new Date(fechaIngreso).toLocaleString()
                    },
                    { field: 'diagnosticoIngreso', header: 'Diagnóstico de Ingreso' },
                    { 
                        field: 'estado', 
                        header: 'Estado',
                        render: (estado) => (
                            <span className={`${styles.status} ${getStatusClass(estado)}`}>
                                {estado}
                            </span>
                        )
                    }
                ]}
                data={filteredHospitalizaciones}
                loading={loading}
                error={error}
            />
        </div>
    );
};

export default HospitalizacionListPage;