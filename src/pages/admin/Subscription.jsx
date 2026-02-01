import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { createApiUrl } from '../../config/api'

const Subscription = () => {
  const [subscriptions, setSubscriptions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        const response = await fetch(createApiUrl('/api/plans/subscriptions'), {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        const result = await response.json()

        if (result.success) {
          setSubscriptions(result.data)
        } else {
          setError('Failed to load subscriptions')
        }
      } catch (err) {
        setError('Network error. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchSubscriptions()
  }, [])

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <label className="badge badge-gradient-success">Active</label>
      case 'expired':
        return <label className="badge badge-gradient-danger">Expired</label>
      case 'pending':
        return <label className="badge badge-gradient-warning">Pending</label>
      default:
        return <label className="badge badge-gradient-info">{status}</label>
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <>
      <div className="page-header">
        <h3 className="page-title">
          <span className="page-title-icon bg-gradient-primary text-white me-2">
            <i className="mdi mdi-credit-card"></i>
          </span> Subscriptions
        </h3>
      </div>
      <div className="row">
        <div className="col-12 grid-margin">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">Subscription Management</h4>
              {loading && <p>Loading subscriptions...</p>}
              {error && <div className="alert alert-danger">{error}</div>}
              {!loading && !error && (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>User Email</th>
                        <th>Plan</th>
                        <th>Price</th>
                        <th>Units</th>
                        <th>Units Used</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subscriptions.map((sub) => (
                        <tr key={sub._id}>
                          <td>{sub._id.slice(-6)}</td>
                          <td>{sub.user.email}</td>
                          <td>{sub.plan_name}</td>
                          <td>{sub.plan_price === 0 ? 'Free' : `$${sub.plan_price}`}</td>
                          <td>{sub.plan_units}</td>
                          <td>{sub.units_used}</td>
                          <td>{formatDate(sub.start_date)}</td>
                          <td>{formatDate(sub.end_date)}</td>
                          <td>{getStatusBadge(sub.status)}</td>
                          <td>
                            <Link 
                              to={`/usage-logs/${sub._id}`}
                              className="btn btn-outline-secondary btn-sm"
                            >
                              View Logs
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Subscription
