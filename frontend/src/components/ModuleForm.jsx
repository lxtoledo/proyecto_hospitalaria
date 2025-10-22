import React from 'react';
import { Link } from 'react-router-dom';
import { FiSave, FiX } from 'react-icons/fi';
import '../../../styles/modules.css';

const ModuleForm = ({
    title,
    children,
    onSubmit,
    cancelPath,
    isLoading = false,
    error = null
}) => {
    return (
        <div className="module-container">
            <div className="module-header">
                <h1 className="module-title">{title}</h1>
                <div className="module-actions">
                    <Link to={cancelPath} className="btn btn-secondary">
                        <FiX size={20} />
                        <span>Cancelar</span>
                    </Link>
                </div>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <form onSubmit={onSubmit} className="form-container">
                {children}

                <div className="form-group">
                    <div className="flex justify-end gap-4">
                        <Link to={cancelPath} className="btn btn-secondary">
                            <FiX size={20} />
                            <span>Cancelar</span>
                        </Link>
                        <button 
                            type="submit" 
                            className="btn btn-primary"
                            disabled={isLoading}
                        >
                            <FiSave size={20} />
                            <span>{isLoading ? 'Guardando...' : 'Guardar'}</span>
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export const FormGroup = ({ label, children, error }) => {
    return (
        <div className="form-group">
            <label className="form-label">{label}</label>
            {children}
            {error && <div className="form-error">{error}</div>}
        </div>
    );
};

export const FormInput = ({ type = 'text', ...props }) => {
    return <input type={type} className="form-input" {...props} />;
};

export const FormSelect = ({ options = [], ...props }) => {
    return (
        <select className="form-select" {...props}>
            <option value="">Seleccione una opción</option>
            {options.map((option, index) => (
                <option key={index} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
};

export const FormTextarea = (props) => {
    return <textarea className="form-textarea" {...props} />;
};

export default ModuleForm;