import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { createApiUrl } from '../../config/api'

const UsageLogs = () => {
  const { subId } = useParams()
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await fetch(createApiUrl(`/api/usage-logs/${subId}`), {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        const result = await response.json()

        if (result.success) {
          setLogs(result.data)
        } else {
          setError('Failed to load usage logs')
        }
      } catch (err) {
        setError('Network error. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    if (subId) {
      fetchLogs()
    }
  }, [subId])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatJson = (json) => {
    if (!json) return '-'
    return (
      <pre className="mb-0" style={{ fontSize: '12px', maxHeight: '150px', overflow: 'auto' }}>
        {JSON.stringify(json, null, 2)}
      </pre>
    )
  }

  return (
    <>
      <div className="page-header">
        <h3 className="page-title">
          <span className="page-title-icon bg-gradient-primary text-white me-2">
            <i className="mdi mdi-history"></i>
          </span> Usage Logs
        </h3>
        <nav aria-label="breadcrumb">
          <ul className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/subscription">Subscriptions</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Logs
            </li>
          </ul>
        </nav>
      </div>
      <div className="row">
        <div className="col-12 grid-margin">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">Usage Logs (Subscription: {subId?.slice(-6)})</h4>
              {loading && <p>Loading usage logs...</p>}
              {error && <div className="alert alert-danger">{error}</div>}
              {!loading && !error && logs.length === 0 && (
                <p>No usage logs found.</p>
              )}
              {!loading && !error && logs.length > 0 && (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Date & Time</th>
                        <th>Location</th>
                        <th>Remaining Credits</th>
                        <th>Units Used</th>
                        <th>Request Payload</th>
                        <th>Response Data</th>
                      </tr>
                    </thead>
                    <tbody>
                      {logs.map((log, index) => (
                        <tr key={index}>
                          <td>{formatDate(log.createdAt || log.date)}</td>
                          <td>{log.location || '-'}</td>
                          <td>{log.remaining_credits?.[0] || '-'}</td>
                          <td>{log.units_used || '-'}</td>
                          <td>{formatJson(log.request_payload)}</td>
                          <td>{formatJson(log.response_data)}</td>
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

export default UsageLogs
