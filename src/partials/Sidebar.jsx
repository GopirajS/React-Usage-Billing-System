import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Sidebar = () => {
    const location = useLocation()
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const isActive = (path) => {
        return location.pathname === path ? 'active' : ''
    }


    return (
        <>
            <nav className="sidebar sidebar-offcanvas" id="sidebar">
                <ul className="nav">
                    <li className="nav-item nav-profile">
                        <a href="#" className="nav-link">
                            <div className="nav-profile-image">
                                <img src="assets/images/faces/face1.jpg" alt="profile" />
                                <span className="login-status online"></span>
                            </div>
                            <div className="nav-profile-text d-flex flex-column">
                                <span className="font-weight-bold mb-2">{user?.role || 'Role'}</span>
                                <span className="text-secondary text-small">{user?.email || 'User'}</span>
                            </div>
                            <i className="mdi mdi-bookmark-check text-success nav-profile-badge"></i>
                        </a>
                    </li>
                    <li className={`nav-item ${isActive('/')}`}>
                        <Link className="nav-link" to="/">
                            <span className="menu-title">Dashboard</span>
                            <i className="mdi mdi-home menu-icon"></i>
                        </Link>
                    </li>
                    <li className={`nav-item ${isActive('/users')}`}>
                        <Link className="nav-link" to="/users">
                            <span className="menu-title">Users</span>
                            <i className="mdi mdi-account menu-icon"></i>
                        </Link>
                    </li>
                    <li className={`nav-item ${isActive('/plans')}`}>
                        <Link className="nav-link" to="/plans">
                            <span className="menu-title">Plans</span>
                            <i className="mdi mdi-credit-card menu-icon"></i>
                        </Link>
                    </li>
                    <li className={`nav-item ${isActive('/subscription')}`}>
                        <Link className="nav-link" to="/subscription">
                            <span className="menu-title">Subscription</span>
                            <i className="mdi mdi-credit-card menu-icon"></i>
                        </Link>
                    </li>
                   
                </ul>
            </nav>
        </>
    )
}

export default Sidebar
