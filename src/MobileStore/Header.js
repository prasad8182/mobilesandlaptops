import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <header className='container-fluid p-0'>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container">
                    <Link className="navbar-brand" to="/" style={{fontSize:"34px"}}><strong>NS Mobile<span className='text-danger'>Store</span></strong></Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mobilenav" aria-controls="mobilenav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="mobilenav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="/" style={{fontSize:"24px"}}>Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/about" style={{fontSize:"24px"}}>About</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/mobiles" style={{fontSize:"24px"}}>Mobiles</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contact" style={{fontSize:"24px"}}>Contact</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/laptops" style={{fontSize:"24px"}}>Laptops</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/admin"><i className="bi bi-person-fill text-dark" style={{fontSize:"24px"}}></i></Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header