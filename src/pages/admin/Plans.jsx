import React, { useState, useEffect } from 'react'
import { createApiUrl } from '../../config/api'

const Plans = () => {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await fetch(createApiUrl('/api/plans'), {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        const result = await response.json()

        if (result.success) {
          setPlans(result.data)
        } else {
          setError('Failed to load plans')
        }
      } catch (err) {
        setError('Network error. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchPlans()
  }, [])

  const getCardColor = (index) => {
    const colors = ['bg-gradient-danger', 'bg-gradient-info', 'bg-gradient-success']
    return colors[index % colors.length]
  }

  const getButtonClass = (index) => {
    const classes = ['btn-gradient-danger', 'btn-gradient-info', 'btn-gradient-success']
    return classes[index % classes.length]
  }

  return (
    <>
      <div className="page-header">
        <h3 className="page-title">
          <span className="page-title-icon bg-gradient-primary text-white me-2">
            <i className="mdi mdi-credit-card"></i>
          </span> Subscription Plans
        </h3>
      </div>
      {loading && <p>Loading plans...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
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
                  <button className={`btn btn-white mt-3`}>View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default Plans
