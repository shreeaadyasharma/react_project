function Navbar() {
    return (
        <nav className="navbar">
            <div className="container nav-content">
                <a className="brand" href="#home">
                 <img src="./assets/logo.png" alt="Logo" />
                </a>
                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#services">Services</a>
                    <a href="#portfolio">Portfolio</a>
                    <a href="#team">Team</a>
                    <a href="#contact">Contact</a>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
