import React from 'react'

const Subscription = () => {
  return (
    <>
      <div className="page-header">
        <h3 className="page-title">
          <span className="page-title-icon bg-gradient-primary text-white me-2">
            <i className="mdi mdi-account"></i>
          </span> Users
        </h3>
      </div>
      <div className="row">
        <div className="col-12 grid-margin">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">User Management</h4>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>David Grey</td>
                      <td>david@example.com</td>
                      <td>Admin</td>
                      <td><label className="badge badge-gradient-success">Active</label></td>
                    </tr>
                    <tr>
                      <td>2</td>
                      <td>Stella Johnson</td>
                      <td>stella@example.com</td>
                      <td>User</td>
                      <td><label className="badge badge-gradient-success">Active</label></td>
                    </tr>
                    <tr>
                      <td>3</td>
                      <td>Marina Michel</td>
                      <td>marina@example.com</td>
                      <td>User</td>
                      <td><label className="badge badge-gradient-warning">Pending</label></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Subscription
