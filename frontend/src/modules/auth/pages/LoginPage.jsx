import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { authService } from '../services/authService';
import styles from './LoginPage.module.css';

const LoginPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.username.trim() || !formData.password.trim()) {
            setError('Por favor complete todos los campos');
            return;
        }

        setError('');
        setIsLoading(true);

        try {
            const result = await authService.login(formData.username, formData.password);
            
            if (result?.token) {
                const storedToken = localStorage.getItem('token');
                const storedUser = localStorage.getItem('user');
                
                if (!storedToken || !storedUser) {
                    throw new Error('Error al iniciar sesión: Fallo en el almacenamiento de datos');
                }

                navigate('/', { replace: true });
            } else {
                throw new Error('Error al iniciar sesión: Respuesta inválida del servidor');
            }
        } catch (err) {
            console.error('Error de autenticación:', err);
            setError(err.message || 'Usuario o contraseña incorrectos');
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={styles.loginContainer}>
            <div className={styles.loginBackground} />
            
            <div className={styles.loginCard}>
                <div className={styles.loginHeader}>
                    <div className={styles.logo}>
                        <span>GH</span>
                    </div>
                    <h1>Sistema de Gestión Hospitalaria</h1>
                    <p>Inicie sesión para continuar</p>
                </div>

                <form onSubmit={handleSubmit} className={styles.loginForm}>
                    <div className={styles.formGroup}>
                        <label htmlFor="username">Usuario</label>
                        <div className={styles.inputWrapper}>
                            <input
                                id="username"
                                type="text"
                                name="username"
                                placeholder="Ingrese su nombre de usuario"
                                value={formData.username}
                                onChange={handleInputChange}
                                className={styles.input}
                                autoComplete="username"
                                autoFocus
                                required
                            />
                            <FiUser className={styles.inputIcon} />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="password">Contraseña</label>
                        <div className={styles.inputWrapper}>
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Ingrese su contraseña"
                                value={formData.password}
                                onChange={handleInputChange}
                                className={styles.input}
                                autoComplete="current-password"
                                required
                            />
                            <FiLock className={styles.inputIcon} />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className={styles.passwordToggle}
                                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                            >
                                {showPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className={styles.errorMessage} role="alert">
                            {error}
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className={styles.submitButton}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                    </button>
                </form>

                <footer className={styles.loginFooter}>
                    <p>© {new Date().getFullYear()} Sistema de Gestión Hospitalaria. Todos los derechos reservados.</p>
                </footer>
            </div>
        </div>
    );
};

export default LoginPage;