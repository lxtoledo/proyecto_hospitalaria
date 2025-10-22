import React, { useState, useEffect } from 'react';
import { especialidadService } from '../services/especialidadService';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import styles from '../../../styles/list.module.css';
import DataTable from '../../../components/DataTable';
import { ESPECIALIDAD_ROUTES } from '../../../utils/routePaths';

const EspecialidadListPage = () => {
    const [especialidades, setEspecialidades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadEspecialidades();
    }, []);

    const loadEspecialidades = async () => {
        try {
            const res = await especialidadService.getAll();
            setEspecialidades(res.data);
        } catch (err) {
            console.error("Error al cargar especialidades:", err);
            setError('Error al cargar las especialidades');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Confirmas la eliminación?')) {
            try {
                await especialidadService.delete(id);
                await loadEspecialidades();
            } catch (err) {
                console.error("Error al eliminar la especialidad:", err);
                setError('Error al eliminar la especialidad');
            }
        }
    };

    const filteredEspecialidades = especialidades.filter(esp => 
        esp.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        esp.descripcion?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className={styles.listContainer}>Cargando especialidades...</div>;
    }

    if (error) {
        return <div className={styles.listContainer}>{error}</div>;
    }

    return (
        <div className={styles.listContainer}>
            <div className={styles.header}>
                <h1 className={styles.title}>Especialidades Médicas</h1>
                <Link to={ESPECIALIDAD_ROUTES.ADD} className={styles.addButton}>
                    <FiPlus />
                    <span>Añadir Especialidad</span>
                </Link>
            </div>

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <FiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Buscar por nombre o descripción..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
            </div>

            <DataTable 
                columns={[
                    { field: 'nombre', header: 'Nombre' },
                    { field: 'descripcion', header: 'Descripción' }
                ]}
                data={filteredEspecialidades}
                loading={loading}
                error={error}
                actions={(esp) => (
                    <>
                        <Link
                            to={ESPECIALIDAD_ROUTES.EDIT(esp.idEspecialidad)}
                            className={styles.actionButton}
                            title="Editar especialidad"
                        >
                            <FiEdit2 />
                        </Link>
                        <button
                            onClick={() => handleDelete(esp.idEspecialidad)}
                            className={styles.actionButton}
                            title="Eliminar especialidad"
                        >
                            <FiTrash2 />
                        </button>
                    </>
                )}
            />
        </div>
    );
};

export default EspecialidadListPage;