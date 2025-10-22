import React, { useState, useEffect } from 'react';
import { getAllPatients, deletePatient } from '../services/patientService';
import { Link } from 'react-router-dom';
import { PATIENT_ROUTES } from '../../../utils/routePaths';
import { FiUserPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import styles from '../../../styles/list.module.css';
import DataTable from '../../../components/DataTable';

const PatientListPage = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const response = await getAllPatients();
                setPatients(response.data);
            } catch (err) {
                setError('No se pudieron cargar los pacientes');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchPatients();
    }, []);
    
    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de que deseas eliminar este paciente?')) {
            try {
                await deletePatient(id);
                setPatients(patients.filter(p => p.idPaciente !== id));
            } catch (error) {
                console.error('Error al eliminar el paciente:', error);
                setError('No se pudo eliminar el paciente');
            }
        }
    };

    const filteredPatients = patients.filter(patient => 
        patient.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.dni.includes(searchTerm)
    );

    const getStatusClass = (estado) => {
        switch (estado.toLowerCase()) {
            case 'activo':
                return styles.statusCompleted;
            case 'inactivo':
                return styles.statusCancelled;
            default:
                return styles.statusPending;
        }
    };

    return (
        <div className={styles.listContainer}>
            <div className={styles.header}>
                <h1 className={styles.title}>Lista de Pacientes</h1>
                <Link to={PATIENT_ROUTES.ADD} className={styles.addButton}>
                    <FiUserPlus />
                    <span>Agregar Paciente</span>
                </Link>
            </div>

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <FiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Buscar por nombre o DNI..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
            </div>

            <DataTable
                columns={[
                    { 
                        field: 'nombres',
                        header: 'Nombre Completo',
                        render: (_, patient) => `${patient.nombres} ${patient.apellidos}`
                    },
                    { field: 'dni', header: 'DNI' },
                    { field: 'telefono', header: 'Teléfono' },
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
                data={filteredPatients}
                loading={loading}
                error={error}
                actions={(patient) => (
                    <>
                        <Link
                            to={PATIENT_ROUTES.EDIT(patient.idPaciente)}
                            className={styles.actionButton}
                            title="Editar paciente"
                        >
                            <FiEdit2 />
                        </Link>
                        <button
                            onClick={() => handleDelete(patient.idPaciente)}
                            className={`${styles.actionButton} ${styles.deleteButton}`}
                            title="Eliminar paciente"
                        >
                            <FiTrash2 />
                        </button>
                    </>
                )}
            />
        </div>
    );
};

export default PatientListPage;