import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { diagnosticoService } from '../services/diagnosticoService';
import { FiSave, FiX } from 'react-icons/fi';
import styles from '../../../styles/form.module.css';

const AddDiagnosticoPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const [formData, setFormData] = useState({
        idConsulta: '',
        descripcion: '',
        tipo: 'presuntivo' // Valor por defecto
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const consultaId = searchParams.get('consultaId');
        if (consultaId) {
            setFormData(prev => ({ ...prev, idConsulta: consultaId }));
        }
    }, [searchParams]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const idConsultaNum = Number(formData.idConsulta);
        if (isNaN(idConsultaNum) || idConsultaNum <= 0) {
            setError('ID de consulta inválido');
            setLoading(false);
            return;
        }

        const payload = {
            ...formData,
            idConsulta: idConsultaNum,
        };

        try {
            await diagnosticoService.createDiagnostico(payload);
            alert('Diagnóstico guardado');
            navigate('/consultas'); // Vuelve al listado
        } catch (error) {
            setError(error.response?.data?.message || error.message || 'Hubo un error al guardar el diagnóstico.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.formContainer}>
            <div className={styles.formHeader}>
                <h1 className={styles.formTitle}>Añadir Diagnóstico</h1>
                <p className={styles.formSubtitle}>Para la Consulta ID: {formData.idConsulta}</p>
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className={styles.formGrid}>
                    <div className={styles.formGroup} style={{ gridColumn: 'span 2' }}>
                        <label htmlFor="descripcion" className={`${styles.label} ${styles.required}`}>
                            Descripción
                        </label>
                        <textarea
                            id="descripcion"
                            name="descripcion"
                            value={formData.descripcion}
                            onChange={handleChange}
                            rows="4"
                            className={styles.textarea}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="tipo" className={styles.label}>
                            Tipo de Diagnóstico
                        </label>
                        <select
                            id="tipo"
                            name="tipo"
                            value={formData.tipo}
                            onChange={handleChange}
                            className={styles.select}
                        >
                            <option value="presuntivo">Presuntivo</option>
                            <option value="definitivo">Definitivo</option>
                        </select>
                    </div>
                </div>

                <div className={styles.buttonGroup}>
                    <button
                        type="button"
                        onClick={() => navigate('/consultas')}
                        className={styles.buttonSecondary}
                    >
                        <FiX /> Cancelar
                    </button>
                    <button
                        type="submit"
                        className={styles.buttonPrimary}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <div className={styles.loader} />
                                Guardando...
                            </>
                        ) : (
                            <>
                                <FiSave />
                                Guardar Diagnóstico
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddDiagnosticoPage;
