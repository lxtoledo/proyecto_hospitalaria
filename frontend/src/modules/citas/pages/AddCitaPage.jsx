import React, { useState, useEffect } from 'react';
import { citaService } from '../services/citaService';
import { useNavigate } from 'react-router-dom';
import { FiSave, FiX } from 'react-icons/fi';
import styles from '../../../styles/form.module.css'; // ajusta la ruta si es necesario

const AddCitaPage = () => {
    const navigate = useNavigate();
    const [pacientes, setPacientes] = useState([]);
    const [medicos, setMedicos] = useState([]);
    const [formData, setFormData] = useState({
        idPaciente: '',
        idMedico: '',
        fecha: '',
        hora: '',
        motivo: '',
        estado: 'programada'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                // Cambio aquí: llamar a fetchRequiredDataForForm
                const [pacientesResponse, medicosResponse] = await citaService.fetchRequiredDataForForm();
                setPacientes(pacientesResponse.data);
                setMedicos(medicosResponse.data);
            } catch (err) {
                console.error("Error al cargar datos para el formulario:", err);
                setError('Error al cargar datos para el formulario.');
            }
        };
        loadInitialData();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.idPaciente || !formData.idMedico) {
            setError("Por favor, seleccione un paciente y un médico.");
            return;
        }
        setLoading(true);
        setError('');
        try {
            await citaService.createCita(formData);
            navigate('/citas');
        } catch (err) {
            console.error('Error al agendar la cita:', err);
            setError('No se pudo agendar la cita. Intente nuevamente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.formContainer}>
            <div className={styles.formHeader}>
                <h1 className={styles.formTitle}>Agendar Nueva Cita</h1>
                <p className={styles.formSubtitle}>Complete los datos de la cita</p>
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                        <label htmlFor="idPaciente" className={`${styles.label} ${styles.required}`}>
                            Paciente
                        </label>
                        <select
                            id="idPaciente"
                            name="idPaciente"
                            value={formData.idPaciente}
                            onChange={handleChange}
                            className={styles.select}
                            required
                        >
                            <option value="">Seleccione un paciente</option>
                            {pacientes.map(p => (
                                <option key={p.idPaciente} value={p.idPaciente}>
                                    {p.nombres} {p.apellidos}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="idMedico" className={`${styles.label} ${styles.required}`}>
                            Médico
                        </label>
                        <select
                            id="idMedico"
                            name="idMedico"
                            value={formData.idMedico}
                            onChange={handleChange}
                            className={styles.select}
                            required
                        >
                            <option value="">Seleccione un médico</option>
                            {medicos.map(m => (
                                <option key={m.idMedico} value={m.idMedico}>
                                    {m.nombres} {m.apellidos}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="fecha" className={`${styles.label} ${styles.required}`}>
                            Fecha
                        </label>
                        <input
                            type="date"
                            id="fecha"
                            name="fecha"
                            value={formData.fecha}
                            onChange={handleChange}
                            className={styles.input}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="hora" className={`${styles.label} ${styles.required}`}>
                            Hora
                        </label>
                        <input
                            type="time"
                            id="hora"
                            name="hora"
                            value={formData.hora}
                            onChange={handleChange}
                            className={styles.input}
                            required
                        />
                    </div>

                    <div className={styles.formGroup} style={{ gridColumn: 'span 2' }}>
                        <label htmlFor="motivo" className={styles.label}>
                            Motivo
                        </label>
                        <textarea
                            id="motivo"
                            name="motivo"
                            value={formData.motivo}
                            onChange={handleChange}
                            rows="3"
                            className={styles.textarea}
                        />
                    </div>
                </div>

                <div className={styles.buttonGroup}>
                    <button
                        type="button"
                        onClick={() => navigate('/citas')}
                        className={styles.buttonSecondary}
                        disabled={loading}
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
                                Agendar Cita
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddCitaPage;
