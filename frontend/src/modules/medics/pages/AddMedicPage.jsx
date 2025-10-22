import React, { useState } from 'react';
import { createMedic } from '../services/medicService';
import { useNavigate } from 'react-router-dom';
import { FiSave } from 'react-icons/fi';
import styles from '../../../styles/form.module.css'; // Ajusta ruta según estructura
import { MEDIC_ROUTES } from '../../../utils/routePaths'; // Define si tienes rutas centralizadas

const AddMedicPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    colegiatura: '',
    telefono: '',
    correo: '',
    estado: 'activo',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await createMedic(formData);
      navigate(MEDIC_ROUTES.LIST || '/medics');
    } catch (err) {
      setError(err.message || 'Error al crear el médico');
      console.error('Error al crear el médico:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <h1 className={styles.formTitle}>Agregar Nuevo Médico</h1>
        <p className={styles.formSubtitle}>Complete el formulario para agregar un médico</p>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label htmlFor="nombres" className={`${styles.label} ${styles.required}`}>
              Nombres
            </label>
            <input
              id="nombres"
              name="nombres"
              type="text"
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
              id="apellidos"
              name="apellidos"
              type="text"
              value={formData.apellidos}
              onChange={handleChange}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="colegiatura" className={`${styles.label} ${styles.required}`}>
              Colegiatura
            </label>
            <input
              id="colegiatura"
              name="colegiatura"
              type="text"
              value={formData.colegiatura}
              onChange={handleChange}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="telefono" className={styles.label}>
              Teléfono
            </label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              value={formData.telefono}
              onChange={handleChange}
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="correo" className={styles.label}>
              Correo Electrónico
            </label>
            <input
              id="correo"
              name="correo"
              type="email"
              value={formData.correo}
              onChange={handleChange}
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.buttonGroup}>
          <button type="submit" disabled={loading} className={styles.buttonPrimary}>
            {loading ? 'Guardando...' : <><FiSave /> Guardar Médico</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddMedicPage;
