import React, { useState } from 'react';
import { createPatient } from '../services/patientService';
import { useNavigate } from 'react-router-dom';
import { FiSave, FiX } from 'react-icons/fi';
import styles from '../../../styles/form.module.css';
import { PATIENT_ROUTES } from '../../../utils/routePaths';

const AddPatientPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        dni: '',
        nombres: '',
        apellidos: '',
        fechaNacimiento: '',
        sexo: 'M',
        direccion: '',
        telefono: '',
        correo: '',
        estado: 'activo'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            await createPatient(formData);
            navigate(PATIENT_ROUTES.LIST);
        } catch (error) {
            console.error('Error al crear el paciente:', error);
            setError(error.message || 'Hubo un error al crear el paciente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.formContainer}>
            <div className={styles.formHeader}>
                <h1 className={styles.formTitle}>Agregar Nuevo Paciente</h1>
                <p className={styles.formSubtitle}>Complete los datos del paciente</p>
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                        <label htmlFor="nombres" className={`${styles.label} ${styles.required}`}>
                            Nombres
                        </label>
                        <input
                            type="text"
                            id="nombres"
                            name="nombres"
                            value={formData.nombres}
                            onChange={handleChange}
                            className={styles.input}
                            required
                            autoFocus
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="apellidos" className={`${styles.label} ${styles.required}`}>
                            Apellidos
                        </label>
                        <input
                            type="text"
                            id="apellidos"
                            name="apellidos"
                            value={formData.apellidos}
                            onChange={handleChange}
                            className={styles.input}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="dni" className={`${styles.label} ${styles.required}`}>
                            DNI
                        </label>
                        <input
                            type="text"
                            id="dni"
                            name="dni"
                            value={formData.dni}
                            onChange={handleChange}
                            className={styles.input}
                            required
                            maxLength="8"
                            pattern="[0-9]{8}"
                            title="El DNI debe tener 8 dígitos"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="fechaNacimiento" className={styles.label}>
                            Fecha de Nacimiento
                        </label>
                        <input
                            type="date"
                            id="fechaNacimiento"
                            name="fechaNacimiento"
                            value={formData.fechaNacimiento}
                            onChange={handleChange}
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="sexo" className={styles.label}>
                            Sexo
                        </label>
                        <select
                            id="sexo"
                            name="sexo"
                            value={formData.sexo}
                            onChange={handleChange}
                            className={styles.select}
                        >
                            <option value="M">Masculino</option>
                            <option value="F">Femenino</option>
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="telefono" className={styles.label}>
                            Teléfono
                        </label>
                        <input
                            type="tel"
                            id="telefono"
                            name="telefono"
                            value={formData.telefono}
                            onChange={handleChange}
                            className={styles.input}
                            pattern="[0-9]{9}"
                            title="El teléfono debe tener 9 dígitos"
                        />
                    </div>

                    <div className={styles.formGroup} style={{ gridColumn: 'span 2' }}>
                        <label htmlFor="direccion" className={styles.label}>
                            Dirección
                        </label>
                        <input
                            type="text"
                            id="direccion"
                            name="direccion"
                            value={formData.direccion}
                            onChange={handleChange}
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="correo" className={styles.label}>
                            Correo Electrónico
                        </label>
                        <input
                            type="email"
                            id="correo"
                            name="correo"
                            value={formData.correo}
                            onChange={handleChange}
                            className={styles.input}
                        />
                    </div>
                </div>

                <div className={styles.buttonGroup}>
                    <button
                        type="button"
                        onClick={() => navigate(PATIENT_ROUTES.LIST)}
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
                                Guardar Paciente
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddPatientPage;