import React from 'react'

const Header = () => {
    return (
        <nav className="navbar navbar-expand-lg fixed-top">
            <div className="container">
                <a className="navbar-brand" href="/">
                    Phil Tech
                </a>
                <button
                    className="navbar-toggler bg-light"
                    data-bs-toggle="collapse"
                    data-bs-target="#nav"
                >
                    ☰
                </button>
                <div className="collapse navbar-collapse" id="nav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <a className="nav-link" href="/">
                                Home
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="/">
                                Shop
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="/">
                                Deals
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="/">
                                Categories
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="/">
                                Contact
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>

    )
}

export default Header