import { useState } from 'react'

function Footer() {
    const [message, setMessage] = useState('')

    function handleSubscribe(e) {
        e.preventDefault()
        const form = e.currentTarget
        const email = document.getElementById('newsletter').value

        if (!email.trim()) {
            setMessage('Please enter your email.')
            return
        }

        setMessage('Thanks for your interest! Newsletter is a demo.')
        form.reset()
    }

    return (
        <footer className="footer">
            <div className="container">
                <a className="brand footer-brand" href="#home">
                    <img className="footer-logo" src="./assets/hero-logo.png" alt="Knight Studios" />
                    <span>Knight Studios</span>
                </a>
                <p>Fresh perspectives for a better tomorrow.</p>
                <form className="newsletter" onSubmit={handleSubscribe}>
                    <p>Studio updates</p>
                    <div className="subscribe-row">
                        <input type="email" name="email" id="newsletter" placeholder="Your email address" />
                        <button className="button" type="submit">Subscribe</button>
                    </div>
                </form>
                {message && <p className="newsletter-message">{message}</p>}
                <div className="footer-links">
                    <a href="#about">About</a>
                    <a href="#services">Services</a>
                    <a href="#team">Team</a>
                    <a href="#contact">Contact</a>
                </div>
                <p className="copyright">© 2026 Knight Studios. All rights reserved.</p>
            </div>
        </footer>
    )
}

export default Footer
