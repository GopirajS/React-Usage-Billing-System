import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { createApiUrl } from '../../config/api'

const ClientDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [plans, setPlans] = useState([]);
    const [subscription, setSubscription] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [subscribing, setSubscribing] = useState(null);

    // Geocoding state
    const [locationInput, setLocationInput] = useState('Chennai');
    const [locationData, setLocationData] = useState(null);
    const [geocodingLoading, setGeocodingLoading] = useState(false);
    const [geocodingError, setGeocodingError] = useState('');

    // Credits state
    const [credits, setCredits] = useState({
        credits_count: 0,
        used_credit: 0,
        remaining_credits: 0
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch subscription status
                const subResponse = await fetch(createApiUrl('/api/plans/subscriptions'), {
                    method: 'GET',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const subData = await subResponse.json();
                if (subData.success && Array.isArray(subData.data) && subData.data.length > 0) {
                    setSubscription(subData.data[0]);
                }

                // Fetch available plans
                const plansResponse = await fetch(createApiUrl('/api/plans'), {
                    method: 'GET',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const plansResult = await plansResponse.json();
                if (plansResult.success) {
                    setPlans(plansResult.data);
                }
            } catch (err) {
                setError('Network error. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const fetchGeocoding = async () => {
        if (!locationInput.trim()) {
            setGeocodingError('Please enter a location');
            return;
        }

        setGeocodingLoading(true);
        setGeocodingError('');

        try {
            const response = await fetch(createApiUrl('/api/geocoding'), {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ location: locationInput }),
            });

            const data = await response.json();

            if (data.success) {
                setLocationData(data.data);
                // Update credits info
                setCredits({
                    credits_count: data.credits_count,
                    used_credit: data.used_credit,
                    remaining_credits: data.remaining_credits
                });
            } else {
                setGeocodingError(data.message || 'Failed to fetch location data');
            }
        } catch (err) {
            setGeocodingError('Network error. Please try again.');
        } finally {
            setGeocodingLoading(false);
        }
    };

    const getCardColor = (index) => {
        const colors = ['bg-gradient-danger', 'bg-gradient-info', 'bg-gradient-success'];
        return colors[index % colors.length];
    };

    const handleSubscribe = async (planId) => {
        setSubscribing(planId);
        setError('');
        setSuccess('');

        const startDate = new Date().toISOString().split('T')[0];

        try {
            const response = await fetch(createApiUrl('/api/plans/subscribe'), {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ plan_id: planId, start_date: startDate }),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess('Subscription created successfully!');
                // Refresh subscription data
                const subResponse = await fetch(createApiUrl('/api/plans/subscriptions'), {
                    method: 'GET',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const subData = await subResponse.json();
                if (subData.success && Array.isArray(subData.data) && subData.data.length > 0) {
                    setSubscription(subData.data[0]);
                }
            } else {
                setError(data.message || 'Subscription failed');
            }
        } catch (err) {
            setError('Network error. Please try again.');
        } finally {
            setSubscribing(null);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (loading) {
        return (
            <div className="content-wrapper d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="content-wrapper">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h5 className="mb-0">Welcome, {user?.name || user?.username || 'User'}</h5>
                    <p className="text-muted mb-0">{user?.email}</p>
                </div>
                <div className="d-flex align-items-center gap-2">
                    <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                        <i className="mdi mdi-logout me-1"></i>
                        Logout
                    </button>
                </div>
            </div>

            {error && (
                <div className="alert alert-danger mb-3">
                    {error}
                </div>
            )}

            {success && (
                <div className="alert alert-success mb-3">
                    {success}
                </div>
            )}

            {/* Active Subscription Section */}
            {subscription && (
                <div className="row mb-4">
                    <div className="col-12">
                        <div className="card">
                            <div className="card-body">
                                <h4 className="card-title mb-4">
                                    <i className="mdi mdi-check-circle text-success me-2"></i>
                                    Your Active Subscription
                                </h4>
                                <div className="row">
                                    <div className="col-md-3">
                                        <div className="card bg-gradient-success text-white">
                                            <div className="card-body text-center">
                                                <h5 className="mb-2">{subscription.plan?.name}</h5>
                                                <h3 className="mb-0">${subscription.plan_price}</h3>
                                                <small>/month</small>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-9">
                                        <div className="table-responsive">
                                            <table className="table table-borderless">
                                                <tbody>
                                                    <tr>
                                                        <td><strong>Status:</strong> <span className="badge badge-success">{subscription.status?.toUpperCase()}</span></td>
                                                    </tr>
                                                    <tr>
                                                        <td><strong>Start Date:</strong> {formatDate(subscription.start_date)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td><strong>End Date:</strong> {formatDate(subscription.end_date)}</td>
                                                    </tr>
                                                    <tr>
                                                        <td><strong>Total Units:</strong> {credits.credits_count || subscription.plan_units}</td>
                                                    </tr>
                                                    <tr>
                                                        <td><strong>Units Used:</strong> {credits.used_credit || subscription.units_used}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Geocoding Section */}
            <div className="row mb-4">
                <div className="col-12">
                    <div className="card">
                        <div className="card-body">
                            <h4 className="card-title mb-4">
                                <i className="mdi mdi-map-marker text-primary me-2"></i>
                                Location Search
                            </h4>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="input-group">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter location (e.g., Chennai)"
                                            value={locationInput}
                                            onChange={(e) => setLocationInput(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && fetchGeocoding()}
                                        />
                                        <button
                                            className="btn btn-primary"
                                            type="button"
                                            onClick={fetchGeocoding}
                                            disabled={geocodingLoading}
                                        >
                                            {geocodingLoading ? (
                                                <span className="spinner-border spinner-border-sm"></span>
                                            ) : (
                                                <i className="mdi mdi-magnify"></i>
                                            )}
                                        </button>
                                    </div>
                                    {geocodingError && (
                                        <div className="text-danger mt-2">{geocodingError}</div>
                                    )}
                                </div>
                            </div>

                            {locationData && locationData.results && locationData.results.length > 0 && (
                                <div className="row mt-4">
                                    <div className="col-md-12">
                                        <div className="table-responsive">
                                            <table className="table table-bordered">
                                                <thead>
                                                    <tr>
                                                        <th>Location</th>
                                                        <th>Country</th>
                                                        <th>Admin Region</th>
                                                        <th>Latitude</th>
                                                        <th>Longitude</th>
                                                        <th>Timezone</th>
                                                        <th>Population</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {locationData.results.map((result) => (
                                                        <tr key={result.id}>
                                                            <td><strong>{result.name}</strong></td>
                                                            <td>{result.country} ({result.country_code})</td>
                                                            <td>{result.admin1}, {result.admin2}</td>
                                                            <td>{result.latitude}</td>
                                                            <td>{result.longitude}</td>
                                                            <td>{result.timezone}</td>
                                                            <td>{result.population?.toLocaleString()}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="page-header">
                <h3 className="page-title">
                    <span className="page-title-icon bg-gradient-primary text-white me-2">
                        <i className="mdi mdi-credit-card"></i>
                    </span> Subscription Plans
                </h3>
            </div>

            {!loading && !error && (
                <div className="row">
                    {plans.map((plan, index) => (
                        <div key={plan._id} className="col-md-4 stretch-card grid-margin">
                            <div className="card">
                                <div className={`card-body ${getCardColor(index)} text-white`}>
                                    <h4 className="card-title">{plan.name}</h4>
                                    <h2 className="mb-4">
                                        {plan.price === 0 ? 'Free' : `$${plan.price}`}
                                        <span className="text-white-50 font-weight-normal">/mo</span>
                                    </h2>
                                    <ul className="list-star">
                                        <li>{plan.units} Units</li>
                                    </ul>
                                    <button
                                        className={`btn btn-white mt-3`}
                                        onClick={() => handleSubscribe(plan._id)}
                                        disabled={subscribing === plan._id || subscription}
                                    >
                                        {subscribing === plan._id ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Subscribing...
                                            </>
                                        ) : subscription ? (
                                            'Subscribed'
                                        ) : (
                                            'Subscribe'
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {plans.length === 0 && !error && (
                <div className="text-center py-5">
                    <i className="mdi mdi-tag-off mdi-48px text-muted mb-3"></i>
                    <p className="text-muted">No plans available at the moment.</p>
                </div>
            )}
        </div>
    )
}

export default ClientDashboard
