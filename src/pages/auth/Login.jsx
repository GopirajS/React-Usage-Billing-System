import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(email, password);

        if (result.success) {
            navigate('/');
        } else {
            setError(result.message);
        }
        setLoading(false);
    };

    return (
        <>
            <div class="container-scroller">
                <div class="container-fluid page-body-wrapper full-page-wrapper">
                    <div class="content-wrapper d-flex align-items-center auth">
                        <div class="row flex-grow">
                            <div class="col-lg-4 mx-auto">
                                <div class="auth-form-light text-left p-5">
                                    <div class="brand-logo">
                                        <img src="assets/images/logo.svg" />
                                    </div>
                                    <h4>Hello! let's get started</h4>
                                    <h6 class="font-weight-light">Sign in to continue.</h6>
                                    <form class="pt-3" onSubmit={handleSubmit}>
                                        {error && (
                                            <div class="alert alert-danger mb-3">
                                                {error}
                                            </div>
                                        )}
                                        <div class="form-group">
                                            <input 
                                                type="email" 
                                                class="form-control form-control-lg" 
                                                id="exampleInputEmail1" 
                                                placeholder="Email" 
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div class="form-group">
                                            <input 
                                                type="password" 
                                                class="form-control form-control-lg" 
                                                id="exampleInputPassword1" 
                                                placeholder="Password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div class="mt-3 d-grid gap-2">
                                            <button 
                                                type="submit" 
                                                class="btn btn-block btn-gradient-primary btn-lg font-weight-medium auth-form-btn"
                                                disabled={loading}
                                            >
                                                {loading ? 'Signing in...' : 'SIGN IN'}
                                            </button>
                                        </div>
                                        <div class="my-2 d-flex justify-content-between align-items-center">
                                            <div class="form-check">
                                                <label class="form-check-label text-muted">
                                                    <input type="checkbox" class="form-check-input" /> Keep me signed in </label>
                                            </div>
                                            <a href="#" class="auth-link text-primary">Forgot password?</a>
                                        </div>
                                        <div class="mb-2 d-grid gap-2">
                                            <button type="button" class="btn btn-block btn-facebook auth-form-btn">
                                                <i class="mdi mdi-facebook me-2"></i>Connect using facebook </button>
                                        </div>
                                        <div class="text-center mt-4 font-weight-light"> Don't have an account? <Link to="/registor" class="text-primary">Create</Link>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login;
