import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { createApiUrl } from '../../config/api'

const Dashboard = () => {
  const { token } = useAuth()
  const [data, setData] = useState({ users: 0, plans: 0, subscriptions: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch(createApiUrl('/api/dashboard'), {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        const result = await response.json()

        if (result.success) {
          setData(result.data)
        } else {
          setError('Failed to load dashboard data')
        }
      } catch (err) {
        setError('Network error. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [token])

  if (loading) {
    return <div>Loading dashboard...</div>
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>
  }

  return (
    <>
      <div className="page-header">
        <h3 className="page-title">
          <span className="page-title-icon bg-gradient-primary text-white me-2">
            <i className="mdi mdi-home"></i>
          </span> Dashboard
        </h3>
        <nav aria-label="breadcrumb">
          <ul className="breadcrumb">
            <li className="breadcrumb-item active" aria-current="page">
              <span></span>Overview <i className="mdi mdi-alert-circle-outline icon-sm text-primary align-middle"></i>
            </li>
          </ul>
        </nav>
      </div>
      <div className="row">
        <div className="col-md-4 stretch-card grid-margin">
          <div className="card bg-gradient-danger card-img-holder text-white">
            <div className="card-body">
              <img src="assets/images/dashboard/circle.svg" className="card-img-absolute" alt="circle-image" />
              <h4 className="font-weight-normal mb-3">Users <i className="mdi mdi-account-group mdi-24px float-end"></i>
              </h4>
              <h2 className="mb-5">{data.users}</h2>
              <h6 className="card-text">Total Users</h6>
            </div>
          </div>
        </div>
        <div className="col-md-4 stretch-card grid-margin">
          <div className="card bg-gradient-info card-img-holder text-white">
            <div className="card-body">
              <img src="assets/images/dashboard/circle.svg" className="card-img-absolute" alt="circle-image" />
              <h4 className="font-weight-normal mb-3">Plans <i className="mdi mdi-credit-card mdi-24px float-end"></i>
              </h4>
              <h2 className="mb-5">{data.plans}</h2>
              <h6 className="card-text">Total Plans</h6>
            </div>
          </div>
        </div>
        <div className="col-md-4 stretch-card grid-margin">
          <div className="card bg-gradient-success card-img-holder text-white">
            <div className="card-body">
              <img src="assets/images/dashboard/circle.svg" className="card-img-absolute" alt="circle-image" />
              <h4 className="font-weight-normal mb-3">Subscriptions <i className="mdi mdi'abonnement mdi-24px float-end"></i>
              </h4>
              <h2 className="mb-5">{data.subscriptions}</h2>
              <h6 className="card-text">Total Subscriptions</h6>
            </div>
          </div>
        </div>
      </div>
    
    </>
  )
}

export default Dashboard
