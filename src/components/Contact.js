import React, { useState } from 'react';

function Contact({ data }) {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const mailtoLink = `mailto:${data.email}?subject=Message from ${formData.name}&body=Name: ${formData.name}%0AEmail: ${formData.email}%0A%0AMessage:%0A${formData.message}`;
        window.location.href = mailtoLink;
        setFormData({ name: '', email: '', message: '' });
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <section id="contact" className="contact">
            <div className="container">
                <div className="contact-wrapper">
                    <h2>Get In Touch</h2>
                    <p>Feel free to reach out for collaborations or just a friendly chat!</p>
                    
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <textarea
                                name="message"
                                placeholder="Your Message"
                                rows="2"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <button type="submit" className="submit-btn">Send Message</button>
                        {submitted && <p className="success-message">Message sent! Check your email client.</p>}
                    </form>

                    <div className="contact-links">
                        <a href={`mailto:${data.email}`}>Email</a>
                        <a href={data.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                        <a href={data.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a href={data.twitter} target="_blank" rel="noopener noreferrer">Twitter</a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
