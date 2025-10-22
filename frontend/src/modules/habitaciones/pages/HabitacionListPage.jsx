import React, { useState, useEffect } from 'react';
import { habitacionService } from '../services/habitacionService';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import styles from '../../../styles/list.module.css';
import DataTable from '../../../components/DataTable';

const HabitacionListPage = () => {
    const [habitaciones, setHabitaciones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchHabitaciones = async () => {
            try {
                const response = await habitacionService.getAllHabitaciones();
                setHabitaciones(response.data);
            } catch (error) {
                console.error("Error al cargar habitaciones:", error);
                setError("No se pudieron cargar las habitaciones");
            } finally {
                setLoading(false);
            }
        };

        fetchHabitaciones();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar esta habitación?')) {
            try {
                await habitacionService.delete(id);
                setHabitaciones(habitaciones.filter(h => h.idHabitacion !== id));
            } catch (error) {
                console.error("Error al eliminar la habitación:", error);
                setError("No se pudo eliminar la habitación");
            }
        }
    };

    const filteredHabitaciones = habitaciones.filter(habitacion =>
        habitacion.numero.toString().includes(searchTerm) ||
        habitacion.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        habitacion.estado.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={styles.listContainer}>
            <div className={styles.header}>
                <h1 className={styles.title}>Lista de Habitaciones</h1>
                <Link to="/habitaciones/add" className={styles.addButton}>
                    <FiPlus />
                    <span>Añadir Habitación</span>
                </Link>
            </div>

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <FiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Buscar por número, tipo o estado..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
            </div>

            <DataTable
                columns={[
                    { field: 'numero', header: 'Número' },
                    { field: 'tipo', header: 'Tipo' },
                    { field: 'estado', header: 'Estado' }
                ]}
                data={filteredHabitaciones}
                loading={loading}
                error={error}
                actions={(habitacion) => (
                    <>
                        <Link
                            to={`/habitaciones/edit/${habitacion.idHabitacion}`}
                            className={styles.actionButton}
                            title="Editar habitación"
                        >
                            <FiEdit2 />
                        </Link>
                        <button
                            onClick={() => handleDelete(habitacion.idHabitacion)}
                            className={`${styles.actionButton} ${styles.deleteButton}`}
                            title="Eliminar habitación"
                        >
                            <FiTrash2 />
                        </button>
                    </>
                )}
            />
        </div>
    );
};

export default HabitacionListPage;
