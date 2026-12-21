import { useState } from 'react'

function Contact() {
    const [message, setMessage] = useState('')

    function handleSubmit(e) {
        e.preventDefault()
        const form = e.currentTarget
        const name = document.getElementById('name').value
        const email = document.getElementById('email').value
        const subject = document.getElementById('subject').value
        const text = document.getElementById('message').value

        if (!name.trim() || !email.trim() || !subject.trim() || !text.trim()) {
            setMessage('Pleasefill ields.')
            return
        }

        setMessage('Thank you! abhi itna hi aar hai')
        form.reset()
    }

    return (
        <section id="contact" className="section contact">
            <div className="container">
                <div className="section-heading">
                    <h2>Contact</h2>
                    <p>IDEA TELL ?.</p>
                </div>
                <div className="contact-content">
                    <div className="contact-info">
                        <div>
                            <h3>Our studio</h3>
                            <p>New Delhi, India</p>
                        </div>
                        <div>
                            <h3>Email</h3>
                            <p>hello@knight.example</p>
                        </div>
                        <div>
                            <h3>Studio hours</h3>
                            <p>Monday – Friday<br />10:00 AM – 6:00 PM</p>
                        </div>
                    </div>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="field">
                                <label>Your name<input type="text" id="name" name="name" placeholder="Enter your name" /></label>
                            </div>
                            <div className="field">
                                <label>Your email<input type="email" id="email" name="email" placeholder="Enter your email" /></label>
                            </div>
                        </div>
                        <div className="field">
                            <label>Subject<input type="text" name="subject" id="subject" placeholder="What is your project about?" /></label>
                        </div>
                        <div className="field">
                            <label>Message<input type="text" className="message-input" name="message" id="message" placeholder="Tell us about your idea" /></label>
                        </div>
                        <button className="button" type="submit">Send message</button>
                        {message && <p className="form-message">{message}</p>}
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact
