import React, { useState, useEffect } from 'react';
import { bitacoraService } from '../services/bitacoraService';
import { FiSearch } from 'react-icons/fi';
import styles from '../../../styles/list.module.css';
import DataTable from '../../../components/DataTable';

const BitacoraListPage = () => {
    const [registros, setRegistros] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        setLoading(true);
        bitacoraService.getAll()
            .then(res => {
                setRegistros(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error al cargar bitácora:", err);
                setError('Error al cargar la bitácora del sistema');
                setLoading(false);
            });
    }, []);

    const filteredRegistros = registros.filter(reg => 
        reg.usuario?.nombreUsuario?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.accion?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        new Date(reg.fechaHora).toLocaleString().toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className={styles.listContainer}>Cargando registros...</div>;
    }

    if (error) {
        return <div className={styles.listContainer}>{error}</div>;
    }

    return (
        <div className={styles.listContainer}>
            <div className={styles.header}>
                <h1 className={styles.title}>Bitácora del Sistema</h1>
            </div>

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <FiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Buscar por usuario, acción o fecha..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
            </div>

            <DataTable 
                columns={[
                    { 
                        field: 'fechaHora', 
                        header: 'Fecha y Hora',
                        render: (fechaHora) => new Date(fechaHora).toLocaleString()
                    },
                    { 
                        field: 'usuario', 
                        header: 'Usuario',
                        render: (_, reg) => reg.usuario?.nombreUsuario || 'SISTEMA'
                    },
                    { field: 'accion', header: 'Acción' }
                ]}
                data={filteredRegistros}
                loading={loading}
                error={error}
            />
        </div>
    );
};

export default BitacoraListPage;