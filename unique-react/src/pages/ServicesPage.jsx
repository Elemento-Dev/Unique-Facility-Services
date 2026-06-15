import PageHero from '../components/PageHero';
import AnimatedSection from '../components/AnimatedSection';
import './ServicesPage.css';

const services = [
    {
        title: 'Residential Deep Clean',
        description: 'Deep cleaning designed for homes, apartments, and rental properties with attention to every surface and corner.',
        features: ['Kitchen sanitization', 'Bathroom disinfecting', 'Floor and surface polishing', 'Dust removal', 'Safe eco-friendly solutions'],
        packages: [
            { name: 'Standard', price: 'From $98', guests: '2-3 rooms' },
            { name: 'Deluxe', price: 'From $158', guests: '4-6 rooms' },
        ]
    },
    {
        title: 'Commercial Facility Cleaning',
        description: 'Secure cleaning for offices, retail spaces, and workplaces with premium workflows and repeat plans.',
        features: ['Workspace sanitation', 'Breakroom deep clean', 'Restroom hygiene', 'Window polishing', 'Daily / weekly plans'],
        packages: [
            { name: 'Starter', price: 'From $180', guests: 'Up to 2000 sqft' },
            { name: 'Enterprise', price: 'From $320', guests: 'Up to 5000 sqft' },
        ]
    },
    {
        title: 'Move-In / Move-Out Service',
        description: 'A complete move-ready clean that helps renters and property managers prepare spaces quickly and safely.',
        features: ['Cabinet interior cleaning', 'Appliance detailing', 'Carpet and floor refresh', 'Wall spot cleaning', 'Secure final inspection'],
        packages: [
            { name: 'Move-In', price: 'From $140', guests: 'Small home' },
            { name: 'Move-Out', price: 'From $190', guests: 'Large home' },
        ]
    }
];

function ServicesPage() {
    return (
        <div className="services-page">
            <PageHero
                title="Services"
                subtitle="Tailored cleaning solutions for every space"
                backgroundImage="https://images.unsplash.com/photo-1581578012514-17b94d5a6afc?w=1600"
            />

            <section className="services-detail">
                {services.map((service, index) => (
                    <AnimatedSection key={index} animation="fade-up" delay={index * 100}>
                        <div className="service-detail-card">
                            <h2>{service.title}</h2>
                            <p className="service-intro">{service.description}</p>

                            <div className="service-features">
                                <h3>What’s Included</h3>
                                <ul>
                                    {service.features.map((feature, idx) => (
                                        <li key={idx}>{feature}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="service-packages">
                                <h3>Packages</h3>
                                <div className="packages-grid">
                                    {service.packages.map((pkg, idx) => (
                                        <div key={idx} className="package-card">
                                            <h4>{pkg.name}</h4>
                                            <p className="package-price">{pkg.price}</p>
                                            <p className="package-guests">{pkg.guests}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <a href="/reservation" className="btn btn-primary">Book Now</a>
                        </div>
                    </AnimatedSection>
                ))}
            </section>

            <section className="services-cta">
                <AnimatedSection animation="scale-up">
                    <h2>Need a custom cleaning plan?</h2>
                    <p>Contact our team to design a schedule that fits your home or business requirements.</p>
                    <a href="/reservation" className="btn btn-primary">Direct Booking</a>
                </AnimatedSection>
            </section>
        </div>
    );
}

export default ServicesPage;
