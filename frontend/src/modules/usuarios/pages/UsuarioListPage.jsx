import React, { useState, useEffect } from 'react';
import { usuarioService } from '../services/usuarioService';
import { Link } from 'react-router-dom';
import { FiUserPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import styles from '../../../styles/list.module.css';
import DataTable from '../../../components/DataTable';
import { USUARIO_ROUTES } from '../../../utils/routePaths';  // Importa rutas

const UsuarioListPage = () => {
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchUsuarios = async () => {
            try {
                const response = await usuarioService.getAllUsuarios();
                setUsuarios(response.data);
            } catch (error) {
                console.error("Error al cargar usuarios:", error);
                setError("No se pudieron cargar los usuarios");
            } finally {
                setLoading(false);
            }
        };

        fetchUsuarios();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('¿Confirmas la eliminación de este usuario?')) {
            try {
                await usuarioService.deleteUsuario(id);
                setUsuarios(usuarios.filter(u => u.idUsuario !== id));
            } catch (error) {
                console.error('Error al eliminar el usuario:', error);
                setError('No se pudo eliminar el usuario');
            }
        }
    };

    const filteredUsuarios = usuarios.filter(usuario =>
        usuario.nombreUsuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
        usuario.rol.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={styles.listContainer}>
            <div className={styles.header}>
                <h1 className={styles.title}>Lista de Usuarios</h1>
                <Link to={USUARIO_ROUTES.ADD} className={styles.addButton}> {/* Usar ruta correcta */}
                    <FiUserPlus />
                    <span>Crear Usuario</span>
                </Link>
            </div>

            <div className={styles.searchContainer}>
                <div className={styles.searchWrapper}>
                    <FiSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Buscar por nombre o rol..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
            </div>

            <DataTable
                columns={[
                    { field: 'nombreUsuario', header: 'Nombre de Usuario' },
                    { field: 'rol', header: 'Rol' }
                ]}
                data={filteredUsuarios}
                loading={loading}
                error={error}
                actions={(usuario) => (
                    <>
                        <Link
                            to={USUARIO_ROUTES.EDIT(usuario.idUsuario)} // Usar ruta correcta para editar
                            className={styles.actionButton}
                            title="Editar usuario"
                        >
                            <FiEdit2 />
                        </Link>
                        <button
                            onClick={() => handleDelete(usuario.idUsuario)}
                            className={`${styles.actionButton} ${styles.deleteButton}`}
                            title="Eliminar usuario"
                        >
                            <FiTrash2 />
                        </button>
                    </>
                )}
            />
        </div>
    );
};

export default UsuarioListPage;
