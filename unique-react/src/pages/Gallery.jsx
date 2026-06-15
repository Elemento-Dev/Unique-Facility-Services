import PageHero from '../components/PageHero';
import AnimatedSection from '../components/AnimatedSection';
import './Gallery.css';
import { useState } from 'react';

function Gallery() {
    const [activeFilter, setActiveFilter] = useState('all');

    const categories = [
        { id: 'all', name: 'All Photos' },
        { id: 'residential', name: 'Residential' },
        { id: 'commercial', name: 'Commercial' },
        { id: 'before-after', name: 'Before & After' },
        { id: 'deep-clean', name: 'Deep Clean' },
    ];

    const images = [
        { url: 'https://images.unsplash.com/photo-1581578012514-17b94d5a6afc?w=800', title: 'Home Refresh', category: 'residential' },
        { url: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800', title: 'Office Care', category: 'commercial' },
        { url: 'https://images.unsplash.com/photo-1600180758895-4aeb8f8087c0?w=800', title: 'After Deep Clean', category: 'before-after' },
        { url: 'https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?w=800', title: 'Sanitized Surfaces', category: 'deep-clean' },
        { url: 'https://images.unsplash.com/photo-1556909114-d58846f13faa?w=800', title: 'Retail Space Ready', category: 'commercial' },
        { url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800', title: 'Kitchen Detail', category: 'residential' },
    ];

    const filteredImages = activeFilter === 'all'
        ? images
        : images.filter(img => img.category === activeFilter);

    return (
        <div className="gallery-page">
            <PageHero
                title="Portfolio"
                subtitle="See our premium cleaning results in action"
                backgroundImage="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600"
            />

            <section className="gallery-content">
                <AnimatedSection animation="fade-in">
                    <div className="gallery-filters">
                        {categories.map(category => (
                            <button
                                key={category.id}
                                className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
                                onClick={() => setActiveFilter(category.id)}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </AnimatedSection>

                <AnimatedSection animation="fade-in">
                    <div className="gallery-grid">
                        {filteredImages.map((image, index) => (
                            <div key={index} className="gallery-item">
                                <img src={image.url} alt={image.title} loading="lazy" />
                                <div className="gallery-overlay">
                                    <h3>{image.title}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </AnimatedSection>
            </section>
        </div>
    );
}

export default Gallery;
