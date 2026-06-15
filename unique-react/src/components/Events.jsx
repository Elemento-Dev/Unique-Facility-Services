import './Events.css';

const Events = () => {
    return (
        <section className="events" id="process">
            <div className="split-section">
                <div className="half-img-wrapper">
                    <img
                        src="https://images.unsplash.com/photo-1581578012514-17b94d5a6afc?w=1200"
                        alt="Inspection and planning"
                        loading="lazy"
                    />
                </div>
                <div className="half-text">
                    <h2>Inspection & Planning</h2>
                    <p>
                        Every cleaning begins with a secure walkthrough and customized plan, ensuring the right equipment and products for your space.
                    </p>
                    <a href="/reservation" className="btn">
                        Request Consultation
                    </a>
                </div>
            </div>

            <div className="split-section reverse">
                <div className="half-img-wrapper">
                    <img
                        src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=1200"
                        alt="Certified cleaning team"
                        loading="lazy"
                    />
                </div>
                <div className="half-text dark">
                    <h2>Certified Teams</h2>
                    <p>
                        Our trained specialists follow strict hygiene protocols, using protected equipment and verified cleaning methods.
                    </p>
                    <a href="/about" className="btn" style={{ color: '#48c5b3', borderColor: '#48c5b3' }}>
                        Meet the Team
                    </a>
                </div>
            </div>

            <div className="split-section">
                <div className="half-img-wrapper">
                    <img
                        src="https://images.unsplash.com/photo-1582661700701-982f5b500289?w=1200"
                        alt="Final inspection and handoff"
                        loading="lazy"
                    />
                </div>
                <div className="half-text">
                    <h2>Final Quality Check</h2>
                    <p>
                        The job is only complete after a thorough handoff review and satisfaction guarantee for every client.
                    </p>
                    <a href="/reservation" className="btn">
                        Get Started
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Events;
