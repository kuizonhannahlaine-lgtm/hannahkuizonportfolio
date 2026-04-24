import React from "react";
import "../style/Home.css";
import profilePic from "../assets/portfolio.jpg";

function Contact() {
    return (
        <section id="contact" className="contact-section">
            <div className="contact-container">

                {/* Heading area */}
                <div className="contact-heading">
                    <h2>Let's Connect</h2>
                    <p>Got a question, a project idea, or just want to say hello? I'd love to hear from you!</p>
                </div>

                <div className="contact-layout">

                    {/* Profile confirmation */}
                    <div className="contact-profile-card">
                        <div className="contact-profile-glow"></div>
                        <img src={profilePic} alt="Hannah Laine Kuizon" className="contact-profile-img" />
                        <h3>Hannah Laine Kuizon</h3>
                        <p className="contact-role">BS Computer Engineering</p>
                        <p className="contact-school">FAITH Colleges</p>
                        <div className="contact-divider"></div>
                        <p className="contact-quote">"Always eager to learn and build something meaningful."</p>
                    </div>

                    {/* Contact cards */}
                    <div className="contact-details">

                        <a href="mailto:kuizonhannahlaine@gmail.com" className="contact-card">
                            <div className="contact-icon-circle">
                                <span>📧</span>
                            </div>
                            <div className="contact-card-text">
                                <h4>Email Me</h4>
                                <p>kuizonhannahlaine@gmail.com</p>
                            </div>
                            <div className="contact-arrow">→</div>
                        </a>

                        <a href="https://www.facebook.com/hannahlaine.kuizon" target="_blank" rel="noopener noreferrer" className="contact-card">
                            <div className="contact-icon-circle facebook">
                                <span>📘</span>
                            </div>
                            <div className="contact-card-text">
                                <h4>Facebook</h4>
                                <p>Hannah Laine Kuizon</p>
                            </div>
                            <div className="contact-arrow">→</div>
                        </a>

                        <a href="https://www.linkedin.com/in/hannah-laine-kuizon-707950321/" target="_blank" rel="noopener noreferrer" className="contact-card">
                            <div className="contact-icon-circle linkedin">
                                <span>🔗</span>
                            </div>
                            <div className="contact-card-text">
                                <h4>LinkedIn</h4>
                                <p>Hannah Laine Kuizon</p>
                            </div>
                            <div className="contact-arrow">→</div>
                        </a>

                    </div>

                </div>

                {/* Footer */}
                <div className="contact-footer">
                    <p>© 2026 Hannah Laine Kuizon — Built with React</p>
                </div>

            </div>
        </section>
    );
}

export default Contact;