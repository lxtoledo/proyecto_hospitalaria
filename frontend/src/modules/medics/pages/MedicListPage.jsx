import React, { useState, useEffect } from 'react';
import { getAllMedics, deleteMedic } from '../services/medicService';
import { Link } from 'react-router-dom';
import { FiUserPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import styles from '../../../styles/list.module.css';
import DataTable from '../../../components/DataTable';
import { MEDIC_ROUTES } from '../../../utils/routePaths';

const MedicListPage = () => {
    const [medics, setMedics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchMedics = async () => {
            try {
                const response = await getAllMedics();
                setMedics(response.data);
            } catch (err) {
                console.error('Error al cargar los médicos:', err);
                setError('No se pudieron cargar los médicos');
            } finally {
                setLoading(false);
            }
        };
        fetchMedics();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de que deseas eliminar este médico?')) {
            try {
                await deleteMedic(id);
                setMedics(medics.filter(m => m.idMedico !== id));
            } catch (err) {
                console.error('Error al eliminar el médico:', err);
                setError('No se pudo eliminar el médico');
            }
        }
    };

    const filteredMedics = medics.filter(medic => 
        medic.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medic.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medic.colegiatura.includes(searchTerm) ||
        medic.telefono.includes(searchTerm)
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
                <h1 className={styles.title}>Lista de Médicos</h1>
                <Link to={MEDIC_ROUTES.ADD} className={styles.addButton}>
                    <FiUserPlus />
                    <span>Agregar Médico</span>
                </Link>
            </div>

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <FiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Buscar por nombre, colegiatura o teléfono..."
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
                        render: (_, medic) => `${medic.nombres} ${medic.apellidos}`
                    },
                    { field: 'colegiatura', header: 'Colegiatura' },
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
                data={filteredMedics}
                loading={loading}
                error={error}
                actions={(medic) => (
                    <>
                        <Link
                            to={MEDIC_ROUTES.EDIT(medic.idMedico)}
                            className={styles.actionButton}
                            title="Editar médico"
                        >
                            <FiEdit2 />
                        </Link>
                        <button
                            onClick={() => handleDelete(medic.idMedico)}
                            className={`${styles.actionButton} ${styles.deleteButton}`}
                            title="Eliminar médico"
                        >
                            <FiTrash2 />
                        </button>
                    </>
                )}
            />
        </div>
    );
};

export default MedicListPage;