import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { facturaService } from '../services/facturaService';
import { FiArrowLeft, FiPrinter } from 'react-icons/fi';
import styles from '../../../styles/list.module.css';
import { FACTURACION_ROUTES } from '../../../utils/routePaths';

const FacturaDetailPage = () => {
    const { id } = useParams();
    const [factura, setFactura] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchFactura = async () => {
            try {
                const res = await facturaService.getFacturaById(id);
                setFactura(res.data);
            } catch (err) {
                console.error('Error al cargar la factura:', err);
                setError('No se pudo cargar la información de la factura');
            } finally {
                setLoading(false);
            }
        };
        
        fetchFactura();
    }, [id]);

    if (loading) {
        return <div className={styles.listContainer}>Cargando factura...</div>;
    }

    if (error) {
        return (
            <div className={styles.listContainer}>
                <div className={styles.error}>{error}</div>
                <Link to={FACTURACION_ROUTES.LIST} className={styles.backButton}>
                    <FiArrowLeft />
                    <span>Volver a la lista</span>
                </Link>
            </div>
        );
    }

    if (!factura) {
        return (
            <div className={styles.listContainer}>
                <div className={styles.error}>Factura no encontrada</div>
                <Link to={FACTURACION_ROUTES.LIST} className={styles.backButton}>
                    <FiArrowLeft />
                    <span>Volver a la lista</span>
                </Link>
            </div>
        );
    }

    return (
        <div className={styles.listContainer}>
            <div className={styles.header}>
                <Link to={FACTURACION_ROUTES.LIST} className={styles.backButton}>
                    <FiArrowLeft />
                    <span>Volver</span>
                </Link>
                <h1 className={styles.title}>Factura #{factura.idFactura}</h1>
                <button className={styles.actionButton} onClick={() => window.print()}>
                    <FiPrinter />
                    <span>Imprimir</span>
                </button>
            </div>

            <div className={styles.detailCard}>
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Información General</h2>
                    <div className={styles.grid}>
                        <div className={styles.field}>
                            <label>Fecha de Emisión:</label>
                            <span>{new Date(factura.fechaEmision).toLocaleDateString()}</span>
                        </div>
                        <div className={styles.field}>
                            <label>Estado:</label>
                            <span className={`${styles.status} ${styles[`status${factura.estado}`]}`}>
                                {factura.estado}
                            </span>
                        </div>
                        <div className={styles.field}>
                            <label>Paciente:</label>
                            <span>{factura.paciente?.nombres} {factura.paciente?.apellidos}</span>
                        </div>
                    </div>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Detalle de Servicios</h2>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Descripción</th>
                                <th>Cantidad</th>
                                <th>Precio Unitario</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {factura.detalles?.map((detalle, index) => (
                                <tr key={index}>
                                    <td>{detalle.descripcion}</td>
                                    <td>{detalle.cantidad}</td>
                                    <td>S/ {detalle.precioUnitario.toFixed(2)}</td>
                                    <td>S/ {(detalle.cantidad * detalle.precioUnitario).toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan="3" className={styles.totalLabel}>Subtotal</td>
                                <td>S/ {factura.subtotal?.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td colSpan="3" className={styles.totalLabel}>IGV (18%)</td>
                                <td>S/ {factura.igv?.toFixed(2)}</td>
                            </tr>
                            <tr>
                                <td colSpan="3" className={styles.totalLabel}>Total</td>
                                <td className={styles.grandTotal}>S/ {factura.total?.toFixed(2)}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default FacturaDetailPage;