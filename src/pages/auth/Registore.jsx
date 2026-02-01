import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { createApiUrl } from '../../config/api'

const Registore = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        // Validate passwords match
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(createApiUrl('/api/auth/register'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess('Registration successful! Redirecting to login...');
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                setError(data.message || 'Registration failed');
            }
        } catch (error) {
            setError('Network error. Please try again.');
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
                                        <img src="assets/images/logo.svg"/>
                                    </div>
                                    <h4>New here?</h4>
                                    <h6 class="font-weight-light">Signing up is easy. It only takes a few steps</h6>
                                    <form class="pt-3" onSubmit={handleSubmit}>
                                        {error && (
                                            <div class="alert alert-danger mb-3">
                                                {error}
                                            </div>
                                        )}
                                        {success && (
                                            <div class="alert alert-success mb-3">
                                                {success}
                                            </div>
                                        )}
                                        <div class="form-group">
                                            <input 
                                                type="text" 
                                                class="form-control form-control-lg" 
                                                id="exampleInputUsername1" 
                                                placeholder="Username"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                required
                                            />
                                        </div>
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
                                                minLength={6}
                                            />
                                        </div>
                                        <div class="form-group">
                                            <input 
                                                type="password" 
                                                class="form-control form-control-lg" 
                                                id="exampleInputConfirmPassword1" 
                                                placeholder="Confirm Password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div class="mb-4">
                                            <div class="form-check">
                                                <label class="form-check-label text-muted">
                                                    <input type="checkbox" class="form-check-input" required/> I agree to all Terms & Conditions </label>
                                            </div>
                                        </div>
                                        <div class="mt-3 d-grid gap-2">
                                            <button 
                                                type="submit" 
                                                class="btn btn-block btn-gradient-primary btn-lg font-weight-medium auth-form-btn"
                                                disabled={loading}
                                            >
                                                {loading ? 'Signing up...' : 'SIGN UP'}
                                            </button>
                                        </div>
                                        <div class="text-center mt-4 font-weight-light"> Already have an account? <Link to="/login" class="text-primary">Login</Link>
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

export default Registore
