import React, { useState, useEffect } from 'react';
import { citaService } from '../services/citaService';
import { useNavigate, useParams } from 'react-router-dom';
import styles from '../../../styles/list.module.css';

const EditCitaPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [pacientes, setPacientes] = useState([]);
    const [medicos, setMedicos] = useState([]);
    const [formData, setFormData] = useState({
        idPaciente: '',
        idMedico: '',
        fecha: '',
        hora: '',
        motivo: '',
        estado: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            setError(null);
            try {
                // Cargamos cita, pacientes y médicos a la vez
                const [citaResponse, pacientesResponse, medicosResponse] = await Promise.all([
                    citaService.getCitaById(id),
                    citaService.fetchRequiredDataForForm().then(res => res[0]),
                    citaService.fetchRequiredDataForForm().then(res => res[1]),
                ]);

                const citaData = citaResponse.data;
                setFormData({
                    idPaciente: citaData.paciente.idPaciente,
                    idMedico: citaData.medico.idMedico,
                    fecha: citaData.fecha,
                    hora: citaData.hora,
                    motivo: citaData.motivo,
                    estado: citaData.estado
                });
                setPacientes(pacientesResponse.data);
                setMedicos(medicosResponse.data);
            } catch (err) {
                console.error("Error al cargar los datos para editar:", err);
                setError("No se pudieron cargar los datos de la cita.");
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
        if (error) setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        try {
            await citaService.updateCita(id, formData);
            navigate('/citas');
        } catch (err) {
            console.error('Error al actualizar la cita:', err);
            setError("No se pudo actualizar la cita.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className={styles.loading}>Cargando datos...</div>;
    }

    return (
        <div className={styles.formContainer}>
            <div className={styles.formHeader}>
                <h1 className={styles.formTitle}>Editar Cita</h1>
                <p className={styles.formSubtitle}>Modifica los detalles de la cita</p>
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <form onSubmit={handleSubmit} className={styles.formGrid}>
                <div className={styles.formGroup}>
                    <label htmlFor="idPaciente" className={styles.label}>Paciente</label>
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
                    <label htmlFor="idMedico" className={styles.label}>Médico</label>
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
                    <label htmlFor="fecha" className={styles.label}>Fecha</label>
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
                    <label htmlFor="hora" className={styles.label}>Hora</label>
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
                    <label htmlFor="motivo" className={styles.label}>Motivo</label>
                    <textarea
                        id="motivo"
                        name="motivo"
                        value={formData.motivo}
                        onChange={handleChange}
                        className={styles.textarea}
                        rows="3"
                    />
                </div>

                <div className={styles.formGroup} style={{ gridColumn: 'span 2' }}>
                    <label htmlFor="estado" className={styles.label}>Estado</label>
                    <select
                        id="estado"
                        name="estado"
                        value={formData.estado}
                        onChange={handleChange}
                        className={styles.select}
                        required
                    >
                        <option value="programada">Programada</option>
                        <option value="atendida">Atendida</option>
                        <option value="cancelada">Cancelada</option>
                    </select>
                </div>

                <div className={styles.buttonGroup} style={{ gridColumn: 'span 2' }}>
                    <button
                        type="submit"
                        className={styles.buttonPrimary}
                        disabled={saving}
                    >
                        {saving ? 'Guardando...' : 'Actualizar Cita'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditCitaPage;
