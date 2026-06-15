import PageHero from '../components/PageHero';
import AnimatedSection from '../components/AnimatedSection';
import './Reservation.css';

const email = 'hello@uniquefs.lk';
const mailtoSubject = encodeURIComponent('Cleaning Booking Request');
const mailtoBody = encodeURIComponent(
  'Hello UniqueFS team,%0D%0A%0D%0AI would like to request a cleaning booking for the following:%0D%0A%0D%0A- Service Type:%0D%0A- Location:%0D%0A- Preferred Date(s):%0D%0A- Best Time:%0D%0A- Notes:%0D%0A%0D%0APlease contact me at:%0D%0A%0D%0AThank you,%0D%0A'
);

function Reservation() {
    return (
        <div className="reservation-page">
            <PageHero
                title="Book a Cleaning"
                subtitle="Send your booking request directly by email for priority scheduling."
                backgroundImage="https://images.unsplash.com/photo-1594145326523-66fb0f4e3c3d?w=1600"
            />

            <section className="reservation-content">
                <AnimatedSection animation="fade-up">
                    <div className="reservation-intro">
                        <h2>Reserve Your Cleaning Service</h2>
                        <p>
                            UniqueFS handles every booking through email so your request goes straight to our scheduling team.
                            This keeps the process secure, fast, and easy for both residential and commercial clients.
                        </p>
                    </div>
                </AnimatedSection>

                <div className="reservation-grid">
                    <AnimatedSection animation="slide-right" delay={100}>
                        <div className="reservation-card">
                            <h3>How to Book</h3>
                            <ul>
                                <li>Choose the service you need.</li>
                                <li>Send your details with location and preferred date.</li>
                                <li>We confirm availability and send a quote by email.</li>
                            </ul>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection animation="slide-left" delay={200}>
                        <div className="reservation-card reservation-card-highlight">
                            <h3>Send Your Booking Now</h3>
                            <p>Reply directly to our scheduling team and get same-business-day confirmation for most requests.</p>
                            <a
                                className="btn btn-primary"
                                href={`mailto:${email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                            >
                                Email Booking Request
                            </a>
                            <p className="booking-note">Preferred email: <strong>{email}</strong></p>
                        </div>
                    </AnimatedSection>
                </div>

                <AnimatedSection animation="fade-up" delay={300}>
                    <div className="reservation-details">
                        <div className="detail-block">
                            <h3>What We Need</h3>
                            <p>Share your property type, square footage, number of rooms, and the service level you want. We’ll follow up with a confirmation message and work window.</p>
                        </div>
                        <div className="detail-block">
                            <h3>Ideal For</h3>
                            <ul>
                                <li>Residential deep cleans</li>
                                <li>Commercial facility service</li>
                                <li>Move-in / move-out cleans</li>
                                <li>Recurring maintenance plans</li>
                            </ul>
                        </div>
                    </div>
                </AnimatedSection>
            </section>
        </div>
    );
}

export default Reservation;
