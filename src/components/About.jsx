function About() {
    return (
        <section id="about" className="section about">
            <div className="container">
                <div className="section-heading">
                    <h2>About Us</h2>
                    <p>Independent thinkers. Thoughtful makers.</p>
                </div>
                <div className="two-columns">
                    <img className="wide-image" src="./assets/about.jpg" alt="Creative team discussing designs at their studio" />
                    <div className="section-copy">
                        <h3>Good design starts with a good conversation.</h3>
                        <p>We are a small creative studio that brings strategy, design and technology together. Our aim is simple: to turn meaningful ideas into work that people remember.</p>
                        <p>We work closely with each client, from the first sketch to the final experience.</p>
                        <ul className="about-list">
                            <li>Thoughtful design with a clear purpose</li>
                            <li>Collaborative and honest communication</li>
                            <li>Attention to every small detail</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
