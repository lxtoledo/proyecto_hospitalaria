import React, { useState, useEffect } from 'react';
import { facturaService } from '../services/facturaService';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiEye, FiSearch } from 'react-icons/fi';
import styles from '../../../styles/list.module.css';
import { FACTURACION_ROUTES } from '../../../utils/routePaths';
import DataTable from '../../../components/DataTable';

const FacturaListPage = () => {
    const [facturas, setFacturas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        setLoading(true);
        facturaService.getAllFacturas()
            .then(res => {
                if (Array.isArray(res.data)) {
                    setFacturas(res.data);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Error al cargar facturas:", err);
                setError('Error al cargar las facturas');
                setFacturas([]);
                setLoading(false);
            });
    }, []);

    const getStatusClass = (estado) => {
        switch (estado.toLowerCase()) {
            case 'pagado':
                return styles.statusCompleted;
            case 'pendiente':
                return styles.statusPending;
            default:
                return styles.statusCancelled;
        }
    };

    if (loading) {
        return <div className={styles.listContainer}>Cargando facturas...</div>;
    }

    if (error) {
        return <div className={styles.listContainer}>{error}</div>;
    }

    const filteredFacturas = facturas.filter(factura => 
        factura.paciente?.nombres?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        factura.paciente?.apellidos?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        factura.estado?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        factura.idFactura?.toString().includes(searchTerm)
    );

    return (
        <div className={styles.listContainer}>
            <div className={styles.header}>
                <h1 className={styles.title}>Gestión de Facturas</h1>
                <Link to={FACTURACION_ROUTES.ADD} className={styles.addButton}>
                    <FiPlus />
                    <span>Crear Factura</span>
                </Link>
            </div>

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <FiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Buscar por paciente, ID o estado..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
            </div>

            <DataTable 
                columns={[
                    { field: 'idFactura', header: 'ID' },
                    { 
                        field: 'paciente', 
                        header: 'Paciente',
                        render: (_, factura) => `${factura.paciente?.nombres} ${factura.paciente?.apellidos}`
                    },
                    { 
                        field: 'fechaEmision', 
                        header: 'Fecha Emisión',
                        render: (fecha) => new Date(fecha).toLocaleDateString()
                    },
                    { 
                        field: 'total', 
                        header: 'Total',
                        render: (total) => `S/ ${total.toFixed(2)}`
                    },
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
                data={filteredFacturas}
                loading={loading}
                error={error}
                actions={(factura) => (
                    <Link 
                        to={`${FACTURACION_ROUTES.LIST}/${factura.idFactura}`}
                        className={styles.actionButton}
                        title="Ver detalle"
                    >
                        <FiEye />
                    </Link>
                )}
            />
        </div>
    );
};

export default FacturaListPage;