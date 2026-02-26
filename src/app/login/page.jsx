'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const MIN_LENGTH = 3;
const MAX_LENGTH = 50;

function validate(username, password) {
    const errors = {};
    if (!username.trim()) {
        errors.username = 'El usuario es requerido.';
    } else if (username.trim().length < MIN_LENGTH) {
        errors.username = `Mínimo ${MIN_LENGTH} caracteres.`;
    } else if (username.trim().length > MAX_LENGTH) {
        errors.username = `Máximo ${MAX_LENGTH} caracteres.`;
    }

    if (!password) {
        errors.password = 'La contraseña es requerida.';
    } else if (password.length < MIN_LENGTH) {
        errors.password = `Mínimo ${MIN_LENGTH} caracteres.`;
    } else if (password.length > MAX_LENGTH) {
        errors.password = `Máximo ${MAX_LENGTH} caracteres.`;
    }
    return errors;
}

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError('');

        const validationErrors = validate(username, password);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        setLoading(true);

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: username.trim(), password }),
            });
            const data = await response.json();
            if (data.success) {
                router.push('/menu');
            } else {
                setServerError('Credenciales inválidas.');
            }
        } catch {
            setServerError('Error de conexión. Intenta nuevamente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="d-flex align-items-center justify-content-center min-vh-100">
            <div style={{ width: "100%", maxWidth: "400px" }}>
                <form onSubmit={handleSubmit} noValidate>
                    {serverError && (
                        <div className="alert alert-danger py-2" role="alert">
                            {serverError}
                        </div>
                    )}
                    <div className="mb-3">
                        <label htmlFor="inputUsuario" className="form-label">Usuario</label>
                        <input
                            type="text"
                            className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                            id="inputUsuario"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            maxLength={MAX_LENGTH}
                            autoComplete="username"
                        />
                        {errors.username && (
                            <div className="invalid-feedback">{errors.username}</div>
                        )}
                    </div>
                    <div className="mb-3">
                        <label htmlFor="inputPassword" className="form-label">Password</label>
                        <input
                            type="password"
                            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                            id="inputPassword"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            maxLength={MAX_LENGTH}
                            autoComplete="current-password"
                        />
                        {errors.password && (
                            <div className="invalid-feedback">{errors.password}</div>
                        )}
                    </div>
                    <div className="mb-3 form-check">
                        <input type="checkbox" className="form-check-input" id="checkRecordar" />
                        <label className="form-check-label" htmlFor="checkRecordar">Recordar usuario</label>
                    </div>
                    <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                        {loading ? 'Ingresando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    );
}
