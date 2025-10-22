import React from 'react';
import styles from '../styles/list.module.css';

const DataTable = ({ 
    columns, 
    data, 
    loading, 
    error,
    emptyMessage = 'No hay datos disponibles',
    loadingMessage = 'Cargando...',
    actions
}) => {
    if (loading) {
        return <div className={styles.loading}>{loadingMessage}</div>;
    }

    if (error) {
        return <div className={styles.error}>{error}</div>;
    }

    if (!data || data.length === 0) {
        return <div className={styles.empty}>{emptyMessage}</div>;
    }

    return (
        <div className={styles.tableContainer}>
            <table className={styles.table}>
                <thead className={styles.tableHeader}>
                    <tr>
                        {columns.map((column, index) => (
                            <th key={index}>{column.header}</th>
                        ))}
                        {actions && <th>Acciones</th>}
                    </tr>
                </thead>
                <tbody className={styles.tableBody}>
                    {data.map((item, rowIndex) => (
                        <tr key={rowIndex} className={styles.tableRow}>
                            {columns.map((column, colIndex) => (
                                <td key={colIndex}>
                                    {column.render 
                                        ? column.render(item[column.field], item)
                                        : item[column.field]}
                                </td>
                            ))}
                            {actions && (
                                <td>
                                    <div className={styles.actions}>
                                        {actions(item)}
                                    </div>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default DataTable;