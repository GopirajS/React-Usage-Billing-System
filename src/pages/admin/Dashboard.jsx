import React from 'react'
import _navbar from '_navbar'
const Dashboard = () => {
    return (
        <>
            <div className="container-scroller">
             
                <_navbar></_navbar>
                
                <div className="container-fluid page-body-wrapper">
                    <nav className="sidebar sidebar-offcanvas" id="sidebar">
                        <ul className="nav">
                            <li className="nav-item nav-profile">
                                <a href="#" className="nav-link">
                                    <div className="nav-profile-image">
                                        <img src="assets/images/faces/face1.jpg" alt="profile" />
                                        <span className="login-status online"></span>
                                    </div>
                                    <div className="nav-profile-text d-flex flex-column">
                                        <span className="font-weight-bold mb-2">David Grey. H</span>
                                        <span className="text-secondary text-small">Project Manager</span>
                                    </div>
                                    <i className="mdi mdi-bookmark-check text-success nav-profile-badge"></i>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="index.html">
                                    <span className="menu-title">Dashboard</span>
                                    <i className="mdi mdi-home menu-icon"></i>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" data-bs-toggle="collapse" href="#ui-basic" aria-expanded="false" aria-controls="ui-basic">
                                    <span className="menu-title">Basic UI Elements</span>
                                    <i className="menu-arrow"></i>
                                    <i className="mdi mdi-crosshairs-gps menu-icon"></i>
                                </a>
                                <div className="collapse" id="ui-basic">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item">
                                            <a className="nav-link" href="pages/ui-features/buttons.html">Buttons</a>
                                        </li>
                                        <li className="nav-item">
                                            <a className="nav-link" href="pages/ui-features/dropdowns.html">Dropdowns</a>
                                        </li>
                                        <li className="nav-item">
                                            <a className="nav-link" href="pages/ui-features/typography.html">Typography</a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" data-bs-toggle="collapse" href="#icons" aria-expanded="false" aria-controls="icons">
                                    <span className="menu-title">Icons</span>
                                    <i className="mdi mdi-contacts menu-icon"></i>
                                </a>
                                <div className="collapse" id="icons">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item">
                                            <a className="nav-link" href="pages/icons/font-awesome.html">Font Awesome</a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" data-bs-toggle="collapse" href="#forms" aria-expanded="false" aria-controls="forms">
                                    <span className="menu-title">Forms</span>
                                    <i className="mdi mdi-format-list-bulleted menu-icon"></i>
                                </a>
                                <div className="collapse" id="forms">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item">
                                            <a className="nav-link" href="pages/forms/basic_elements.html">Form Elements</a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" data-bs-toggle="collapse" href="#charts" aria-expanded="false" aria-controls="charts">
                                    <span className="menu-title">Charts</span>
                                    <i className="mdi mdi-chart-bar menu-icon"></i>
                                </a>
                                <div className="collapse" id="charts">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item">
                                            <a className="nav-link" href="pages/charts/chartjs.html">ChartJs</a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" data-bs-toggle="collapse" href="#tables" aria-expanded="false" aria-controls="tables">
                                    <span className="menu-title">Tables</span>
                                    <i className="mdi mdi-table-large menu-icon"></i>
                                </a>
                                <div className="collapse" id="tables">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item">
                                            <a className="nav-link" href="pages/tables/basic-table.html">Basic table</a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" data-bs-toggle="collapse" href="#auth" aria-expanded="false" aria-controls="auth">
                                    <span className="menu-title">User Pages</span>
                                    <i className="menu-arrow"></i>
                                    <i className="mdi mdi-lock menu-icon"></i>
                                </a>
                                <div className="collapse" id="auth">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item">
                                            <a className="nav-link" href="pages/samples/blank-page.html"> Blank Page </a>
                                        </li>
                                        <li className="nav-item">
                                            <a className="nav-link" href="pages/samples/login.html"> Login </a>
                                        </li>
                                        <li className="nav-item">
                                            <a className="nav-link" href="pages/samples/register.html"> Register </a>
                                        </li>
                                        <li className="nav-item">
                                            <a className="nav-link" href="pages/samples/error-404.html"> 404 </a>
                                        </li>
                                        <li className="nav-item">
                                            <a className="nav-link" href="pages/samples/error-500.html"> 500 </a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="docs/documentation.html" target="_blank">
                                    <span className="menu-title">Documentation</span>
                                    <i className="mdi mdi-file-document-box menu-icon"></i>
                                </a>
                            </li>
                        </ul>
                    </nav>
                    <div className="main-panel">
                        <div className="content-wrapper">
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
                                            <h4 className="font-weight-normal mb-3">Weekly Sales <i className="mdi mdi-chart-line mdi-24px float-end"></i>
                                            </h4>
                                            <h2 className="mb-5">$ 15,0000</h2>
                                            <h6 className="card-text">Increased by 60%</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4 stretch-card grid-margin">
                                    <div className="card bg-gradient-info card-img-holder text-white">
                                        <div className="card-body">
                                            <img src="assets/images/dashboard/circle.svg" className="card-img-absolute" alt="circle-image" />
                                            <h4 className="font-weight-normal mb-3">Weekly Orders <i className="mdi mdi-bookmark-outline mdi-24px float-end"></i>
                                            </h4>
                                            <h2 className="mb-5">45,6334</h2>
                                            <h6 className="card-text">Decreased by 10%</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4 stretch-card grid-margin">
                                    <div className="card bg-gradient-success card-img-holder text-white">
                                        <div className="card-body">
                                            <img src="assets/images/dashboard/circle.svg" className="card-img-absolute" alt="circle-image" />
                                            <h4 className="font-weight-normal mb-3">Visitors Online <i className="mdi mdi-diamond mdi-24px float-end"></i>
                                            </h4>
                                            <h2 className="mb-5">95,5741</h2>
                                            <h6 className="card-text">Increased by 5%</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-7 grid-margin stretch-card">
                                    <div className="card">
                                        <div className="card-body">
                                            <div className="clearfix">
                                                <h4 className="card-title float-start">Visit And Sales Statistics</h4>
                                                <div id="visit-sale-chart-legend" className="rounded-legend legend-horizontal legend-top-right float-end"></div>
                                            </div>
                                            <canvas id="visit-sale-chart" className="mt-4"></canvas>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-5 grid-margin stretch-card">
                                    <div className="card">
                                        <div className="card-body">
                                            <h4 className="card-title">Traffic Sources</h4>
                                            <div className="doughnutjs-wrapper d-flex justify-content-center">
                                                <canvas id="traffic-chart"></canvas>
                                            </div>
                                            <div id="traffic-chart-legend" className="rounded-legend legend-vertical legend-bottom-left pt-4"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-12 grid-margin">
                                    <div className="card">
                                        <div className="card-body">
                                            <h4 className="card-title">Recent Tickets</h4>
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th> Assignee </th>
                                                            <th> Subject </th>
                                                            <th> Status </th>
                                                            <th> Last Update </th>
                                                            <th> Tracking ID </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            <td>
                                                                <img src="assets/images/faces/face1.jpg" className="me-2" alt="image" /> David Grey
                                                            </td>
                                                            <td> Fund is not recieved </td>
                                                            <td>
                                                                <label className="badge badge-gradient-success">DONE</label>
                                                            </td>
                                                            <td> Dec 5, 2017 </td>
                                                            <td> WD-12345 </td>
                                                        </tr>
                                                        <tr>
                                                            <td>
                                                                <img src="assets/images/faces/face2.jpg" className="me-2" alt="image" /> Stella Johnson
                                                            </td>
                                                            <td> High loading time </td>
                                                            <td>
                                                                <label className="badge badge-gradient-warning">PROGRESS</label>
                                                            </td>
                                                            <td> Dec 12, 2017 </td>
                                                            <td> WD-12346 </td>
                                                        </tr>
                                                        <tr>
                                                            <td>
                                                                <img src="assets/images/faces/face3.jpg" className="me-2" alt="image" /> Marina Michel
                                                            </td>
                                                            <td> Website down for one week </td>
                                                            <td>
                                                                <label className="badge badge-gradient-info">ON HOLD</label>
                                                            </td>
                                                            <td> Dec 16, 2017 </td>
                                                            <td> WD-12347 </td>
                                                        </tr>
                                                        <tr>
                                                            <td>
                                                                <img src="assets/images/faces/face4.jpg" className="me-2" alt="image" /> John Doe
                                                            </td>
                                                            <td> Loosing control on server </td>
                                                            <td>
                                                                <label className="badge badge-gradient-danger">REJECTED</label>
                                                            </td>
                                                            <td> Dec 3, 2017 </td>
                                                            <td> WD-12348 </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <footer className="footer">
                            <div className="d-sm-flex justify-content-center justify-content-sm-between">
                                <span className="text-muted text-center text-sm-left d-block d-sm-inline-block">Copyright © 2023 <a href="https://www.bootstrapdash.com/" target="_blank">BootstrapDash</a>. All rights reserved.</span>
                                <span className="float-none float-sm-right d-block mt-1 mt-sm-0 text-center">Hand-crafted & made with <i className="mdi mdi-heart text-danger"></i></span>
                            </div>
                        </footer>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Dashboard
