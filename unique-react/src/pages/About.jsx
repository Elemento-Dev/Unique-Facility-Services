import PageHero from '../components/PageHero';
import AnimatedSection from '../components/AnimatedSection';
import './About.css';

function About() {
    const team = [
        {
            name: 'Anushka Silva',
            role: 'Founder & Operations Lead',
            image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400',
            bio: 'Anushka built PureCare on a promise to deliver dependable cleaning services with transparent pricing and security-first practices.'
        },
        {
            name: 'Nadeesha Perera',
            role: 'Quality Assurance Manager',
            image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
            bio: 'Nadeesha ensures every job is completed to the highest standard using eco-conscious products and verified checklists.'
        },
        {
            name: 'Lahiru Fernando',
            role: 'Team Supervisor',
            image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
            bio: 'Lahiru leads on-site teams through systematic cleaning workflows to make every space hygienic and polished.'
        },
    ];

    const milestones = [
        { year: '2021', event: 'UniqueFS Founded', description: 'Launched with a focus on secure, reliable residential cleaning services.' },
        { year: '2022', event: 'Commercial Services Added', description: 'Expanded to office and retail cleaning with professional auditing.' },
        { year: '2023', event: 'Certified Teams', description: 'Introduced training, background checks, and hygiene protocols for all staff.' },
        { year: '2024', event: 'Eco Safe Clean', description: 'Rolled out certified green cleaning products for sensitive spaces.' },
        { year: '2025', event: 'Trusted by Businesses', description: 'Now serving multiple enterprises with recurring facility care plans.' },
    ];

    return (
        <div className="about-page">
            <PageHero
                title="About UniqueFS"
                subtitle="Secure cleaning solutions for homes and businesses"
                backgroundImage="https://images.unsplash.com/photo-1560185127-6ace81cc2c87?w=1600"
            />

            <section className="about-story">
                <AnimatedSection animation="fade-up">
                    <div className="story-content">
                        <h2>Clean. Safe. Confident.</h2>
                        <p>
                            UniqueFS was founded to offer premium cleaning services built around trust and safety.
                            Every appointment is scheduled securely, staffed by experienced professionals, and backed by our satisfaction guarantee.
                        </p>
                        <p>
                            We work closely with homeowners and facility managers to deliver custom cleaning plans,
                            using eco-friendly products and thorough quality checks for every visit.
                        </p>
                        <p>
                            Whether it is a one-time deep clean or ongoing facility maintenance, our goal is to make every space refreshed,
                            healthy, and ready for the people who use it.
                        </p>
                    </div>
                </AnimatedSection>
            </section>

            <section className="about-mission">
                <div className="mission-grid">
                    <AnimatedSection animation="fade-up" delay={0}>
                        <div className="mission-card">
                            <h3>Our Mission</h3>
                            <p>
                                To provide secure, professional cleaning services that feel effortless for every client.
                            </p>
                        </div>
                    </AnimatedSection>
                    <AnimatedSection animation="fade-up" delay={150}>
                        <div className="mission-card">
                            <h3>Our Values</h3>
                            <ul>
                                <li>Security you can trust</li>
                                <li>Consistent service quality</li>
                                <li>Eco-friendly products</li>
                                <li>Transparent pricing</li>
                                <li>Customer-first responsiveness</li>
                            </ul>
                        </div>
                    </AnimatedSection>
                    <AnimatedSection animation="fade-up" delay={300}>
                        <div className="mission-card">
                            <h3>Our Promise</h3>
                            <p>
                                Every clean is verified by a final review, and our team only leaves when your space meets our high standards.
                            </p>
                        </div>
                    </AnimatedSection>
                </div>
            </section>

            <section className="about-team">
                <AnimatedSection animation="fade-up">
                    <h2>Meet the Team</h2>
                </AnimatedSection>
                <AnimatedSection animation="fade-up">
                    <div className="chefs-grid">
                        {team.map((member, index) => (
                            <div key={index} className="chef-card">
                                <div className="chef-image" style={{ backgroundImage: `url(${member.image})` }}></div>
                                <h3>{member.name}</h3>
                                <p className="chef-role">{member.role}</p>
                                <p className="chef-bio">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </AnimatedSection>
            </section>

            <section className="about-timeline">
                <AnimatedSection animation="fade-up">
                    <h2>Our Journey</h2>
                </AnimatedSection>
                <div className="timeline">
                    {milestones.map((milestone, index) => (
                        <AnimatedSection key={index} animation="slide-left" delay={index * 100}>
                            <div className="timeline-item">
                                <div className="timeline-year">{milestone.year}</div>
                                <div className="timeline-content">
                                    <h3>{milestone.event}</h3>
                                    <p>{milestone.description}</p>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default About;
