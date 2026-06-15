import './Services.css';

const Services = () => {
    return (
        <section className="services" id="services">
            <div className="split-section reverse">
                <div className="half-img-wrapper">
                    <img
                        src="https://images.unsplash.com/photo-1581578012514-17b94d5a6afc?w=1200"
                        alt="Commercial cleaning team"
                        loading="lazy"
                    />
                </div>
                <div className="half-text dark">
                    <h3>Commercial Cleaning</h3>
                    <p>
                        Professional facility cleaning for offices, retail spaces, and work environments.
                        We use eco-friendly products and a secure cleaning process for every client.
                    </p>
                </div>
            </div>

            <div className="split-section">
                <div className="half-img-wrapper">
                    <img
                        src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=1200"
                        alt="Residential cleaning service"
                        loading="lazy"
                    />
                </div>
                <div className="half-text">
                    <h3>Residential Deep Clean</h3>
                    <p>
                        Keep your home immaculate with our trusted deep clean packages.
                        From kitchens to bedrooms, every surface is sanitized with care.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Services;
