import React from 'react'

const Subscription = () => {
  return (
    <>
      <div className="page-header">
        <h3 className="page-title">
          <span className="page-title-icon bg-gradient-primary text-white me-2">
            <i className="mdi mdi-credit-card"></i>
          </span> Subscription
        </h3>
      </div>
      <div className="row">
        <div className="col-md-4 stretch-card grid-margin">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">Basic Plan</h4>
              <h2 className="mb-4">$9.99<span className="text-muted font-weight-normal">/mo</span></h2>
              <ul className="list-star">
                <li>5 Projects</li>
                <li>10 GB Storage</li>
                <li>Email Support</li>
              </ul>
              <button className="btn btn-gradient-primary mt-3">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="col-md-4 stretch-card grid-margin">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">Pro Plan</h4>
              <h2 className="mb-4">$19.99<span className="text-muted font-weight-normal">/mo</span></h2>
              <ul className="list-star">
                <li>20 Projects</li>
                <li>50 GB Storage</li>
                <li>Priority Support</li>
              </ul>
              <button className="btn btn-gradient-primary mt-3">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="col-md-4 stretch-card grid-margin">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">Enterprise Plan</h4>
              <h2 className="mb-4">$49.99<span className="text-muted font-weight-normal">/mo</span></h2>
              <ul className="list-star">
                <li>Unlimited Projects</li>
                <li>Unlimited Storage</li>
                <li>24/7 Support</li>
              </ul>
              <button className="btn btn-gradient-primary mt-3">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Subscription
