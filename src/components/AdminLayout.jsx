import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../partials/Navbar'
import Sidebar from '../partials/Sidebar'

const AdminLayout = () => {
  return (
    <div className="container-scroller">
      <Navbar />
      <div className="container-fluid page-body-wrapper">
        <Sidebar />
        <div className="main-panel">
          <div className="content-wrapper">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminLayout
