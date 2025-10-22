import React, { useState, useEffect } from 'react';
import { getMedicById, updateMedic } from '../services/medicService';
import { useNavigate, useParams } from 'react-router-dom';
import { FiSave, FiX } from 'react-icons/fi';
import styles from '../../../styles/form.module.css'; // Ajusta ruta
import { MEDIC_ROUTES } from '../../../utils/routePaths';

const EditMedicPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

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
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchMedic = async () => {
      try {
        setFetching(true);
        const response = await getMedicById(id);
        setFormData(response.data);
      } catch (err) {
        console.error('Error al cargar el médico:', err);
        alert('No se pudieron cargar los datos del médico.');
      } finally {
        setFetching(false);
      }
    };
    fetchMedic();
  }, [id]);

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
      await updateMedic(id, formData);
      navigate(MEDIC_ROUTES.LIST || '/medics');
    } catch (err) {
      setError(err.message || 'Error al actualizar el médico');
      console.error('Error al actualizar el médico:', err);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="container mx-auto p-4 max-w-2xl">
        <p>Cargando médico...</p>
      </div>
    );
  }

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <h1 className={styles.formTitle}>Editar Médico</h1>
        <p className={styles.formSubtitle}>Modifique los datos del médico</p>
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
          <button
            type="button"
            onClick={() => navigate(MEDIC_ROUTES.LIST || '/medics')}
            className={styles.buttonSecondary}
          >
            <FiX /> Cancelar
          </button>
          <button type="submit" disabled={loading} className={styles.buttonPrimary}>
            {loading ? 'Actualizando...' : <><FiSave /> Actualizar Médico</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditMedicPage;
