import AnimatedSection from './AnimatedSection';
import './OrderOnline.css';

const OrderOnline = () => {
    return (
        <section className="order-online">
            <div className="container">
                <AnimatedSection animation="fade-up">
                    <h2>Book Your Cleaning</h2>
                    <p>Fast, secure scheduling with certified teams and a satisfaction guarantee.</p>
                    <a href="/reservation" className="btn btn-primary">Book Now</a>
                </AnimatedSection>
            </div>
        </section>
    );
}

export default OrderOnline;
