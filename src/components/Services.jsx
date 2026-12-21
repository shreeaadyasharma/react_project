function Services() {
    const services = [
        { id: 1, title: 'Brand identity', description: 'Distinctive logos, colors and visual systems that express who you are.' },
        { id: 2, title: 'Web design', description: 'Clean, responsive websites that make every visit feel effortless.' },
        { id: 3, title: 'Digital experiences', description: 'Intuitive interfaces built around real people and their needs.' },
        { id: 4, title: 'Creative direction', description: 'Consistent visual storytelling for campaigns and digital content.' }
    ]

    return (
        <section id="services" className="section services">
            <div className="container">
                <div className="section-heading">
                    <h2>Services</h2>
                    <p>Designed to make a meaningful difference.</p>
                </div>
                <div className="two-columns services-content">
                    <div className="service-list">
                        {services.map(function (service) {
                            return (
                                <div className="service-item" key={service.id}>
                                    <span className="service-icon">◆</span>
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                </div>
                            )
                        })}
                    </div>
                    <img className="wide-image" src="./assets/services.jpg" alt="Design desk with color samples, sketches and a laptop" />
                </div>
            </div>
        </section>
    )
}

export default Services
