import React from 'react';

function Blog() {
    return (
        <div className="page blog blog-bg">
            <div className="content-box">
                <h2>Eco Insights Blog</h2>
                <p>Stay updated with the latest news, discoveries, and stories in the world of sustainability.</p>
                <div className="blog-posts" style={{ textAlign: 'left', marginTop: '2rem' }}>
                    <article style={{ marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '1rem' }}>
                        <h3>The Future of Biodegradable Plastics</h3>
                        <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>December 20, 2025</span>
                        <p>Exploring how new materials are changing the packaging industry...</p>
                    </article>
                    <article style={{ marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '1rem' }}>
                        <h3>How to Start Your Zero-Waste Journey</h3>
                        <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>December 15, 2025</span>
                        <p>Practical tips for beginners looking to reduce their daily waste...</p>
                    </article>
                    <article>
                        <h3>Renewable Energy Trends to Watch in 2026</h3>
                        <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>December 10, 2025</span>
                        <p>From offshore wind to tidal energy, what's next for the power grid...</p>
                    </article>
                </div>
            </div>
        </div>
    );
}

export default Blog;
