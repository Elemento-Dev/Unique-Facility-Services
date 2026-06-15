import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background"></div>
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <span className="eyebrow">Professional Cleaning</span>
                <h1>Shine Beyond Expectation</h1>
                <p>Trusted residential and commercial cleaning services with certified staff and secure booking.</p>
                <div className="hero-actions">
                    <a href="/reservation" className="btn btn-primary">Book a Cleaning</a>
                    <a href="/services" className="btn btn-outline">Explore Services</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
