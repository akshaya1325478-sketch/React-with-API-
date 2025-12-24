import React, { useState } from 'react';

function Campaigns() {
    const [registeredCampaigns, setRegisteredCampaigns] = useState([]);
    const [selectedCampaign, setSelectedCampaign] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        contactNo: '',
        address: '',
        emergencyContact: '',
        numberOfMembers: 1
    });

    const campaigns = [
        {
            id: 1,
            name: '🌳 Plant A Tree Drive',
            description: 'Join us in planting 5,000 native trees to restore the local forest ecosystem.',
            date: '15 January 2026',
            location: 'Cubbon Park, Bangalore',
            price: 299,
            maxMembers: 150,
            currentMembers: 87,
            image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
            status: 'ongoing',
            welcomeKit: ['Eco-friendly T-shirt', 'Reusable Water Bottle', 'Gardening Gloves', 'Tree Sapling']
        },
        {
            id: 2,
            name: '🌊 Beach Cleanup Marathon',
            description: 'Weekly beach cleanup initiative to remove plastic waste and protect marine life.',
            date: '22 January 2026',
            location: 'Marina Beach, Chennai',
            price: 199,
            maxMembers: 200,
            currentMembers: 143,
            image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=600&q=80',
            status: 'ongoing',
            welcomeKit: ['Beach Cleanup Kit', 'Reusable Bag', 'Sun Hat', 'Eco T-shirt']
        },
        {
            id: 3,
            name: '☀️ Solar Energy Workshop',
            description: 'Learn about solar panel installation and renewable energy solutions for homes.',
            date: '28 January 2026',
            location: 'IIT Delhi Campus, New Delhi',
            price: 499,
            maxMembers: 100,
            currentMembers: 62,
            image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80',
            status: 'ongoing',
            welcomeKit: ['Workshop Manual', 'Solar Calculator', 'Certificate', 'Lunch & Refreshments']
        },
        {
            id: 4,
            name: '♻️ Zero Waste Living Seminar',
            description: 'Practical workshop on reducing household waste and adopting sustainable practices.',
            date: '5 February 2026',
            location: 'Eco Hub, Pune',
            price: 349,
            maxMembers: 80,
            currentMembers: 45,
            image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80',
            status: 'ongoing',
            welcomeKit: ['Bamboo Utensil Set', 'Cloth Bags', 'Composting Guide', 'Eco Starter Kit']
        },
        {
            id: 5,
            name: '🌿 Urban Gardening Initiative',
            description: 'Transform rooftops and balconies into green spaces with organic gardening techniques.',
            date: '12 February 2026',
            location: 'Community Center, Mumbai',
            price: 399,
            maxMembers: 120,
            currentMembers: 78,
            image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=600&q=80',
            status: 'ongoing',
            welcomeKit: ['Seed Packets', 'Gardening Tools', 'Organic Fertilizer', 'Planting Guide']
        },
        {
            id: 6,
            name: '🚴 Cycle to Work Campaign',
            description: 'Promote cycling as eco-friendly transportation with group rides and awareness drives.',
            date: '18 February 2026',
            location: 'Necklace Road, Hyderabad',
            price: 149,
            maxMembers: 250,
            currentMembers: 189,
            image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=600&q=80',
            status: 'ongoing',
            welcomeKit: ['Reflective Vest', 'Water Bottle', 'Cycling Cap', 'Route Map']
        }
    ];

    const handleRegisterClick = (campaign) => {
        setSelectedCampaign(campaign);
        setFormData({
            name: '',
            email: '',
            contactNo: '',
            address: '',
            emergencyContact: '',
            numberOfMembers: 1
        });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setRegisteredCampaigns([...registeredCampaigns, selectedCampaign.id]);
        alert(`Successfully registered for ${selectedCampaign.name}!\nTotal Amount: ₹${calculateTotal()}\nWelcome kit will be provided on the event day.`);
        setSelectedCampaign(null);
    };

    const calculateTotal = () => {
        if (!selectedCampaign) return 0;
        return selectedCampaign.price * parseInt(formData.numberOfMembers || 1);
    };

    return (
        <div className="page campaigns campaigns-bg">
            <div className="content-box">
                <h2>Live Environmental Campaigns</h2>
                <p>
                    Join our active campaigns to drive real change. Register now for upcoming events and be part of the solution!
                </p>

                <div className="campaigns-grid">
                    {campaigns.map(campaign => (
                        <div key={campaign.id} className="campaign-card">
                            <div className="campaign-image-container">
                                <img src={campaign.image} alt={campaign.name} />
                                <span className="campaign-status-badge">{campaign.status}</span>
                            </div>

                            <div className="campaign-content">
                                <h3>{campaign.name}</h3>
                                <p className="campaign-description">{campaign.description}</p>

                                <div className="campaign-details">
                                    <div className="detail-item">
                                        <span className="detail-icon">📅</span>
                                        <span>{campaign.date}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-icon">📍</span>
                                        <span>{campaign.location}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-icon">💰</span>
                                        <span>₹{campaign.price} per person</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-icon">👥</span>
                                        <span>{campaign.currentMembers}/{campaign.maxMembers} members</span>
                                    </div>
                                </div>

                                <div className="campaign-progress">
                                    <div className="progress-bar">
                                        <div
                                            className="progress-fill"
                                            style={{ width: `${(campaign.currentMembers / campaign.maxMembers) * 100}%` }}
                                        ></div>
                                    </div>
                                    <span className="progress-text">
                                        {Math.round((campaign.currentMembers / campaign.maxMembers) * 100)}% filled
                                    </span>
                                </div>

                                <button
                                    className={`register-btn ${registeredCampaigns.includes(campaign.id) ? 'registered' : ''}`}
                                    onClick={() => handleRegisterClick(campaign)}
                                    disabled={campaign.currentMembers >= campaign.maxMembers || registeredCampaigns.includes(campaign.id)}
                                >
                                    {registeredCampaigns.includes(campaign.id)
                                        ? '✓ Registered'
                                        : campaign.currentMembers >= campaign.maxMembers
                                            ? 'Full'
                                            : 'Register Now'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedCampaign && (
                <div className="modal-overlay" onClick={() => setSelectedCampaign(null)}>
                    <div className="registration-modal" onClick={e => e.stopPropagation()}>
                        <h2>Register for {selectedCampaign.name}</h2>

                        <form onSubmit={handleSubmit} className="registration-form">
                            <div className="form-group">
                                <label>Full Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Enter your full name"
                                />
                            </div>

                            <div className="form-group">
                                <label>Email ID *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div className="form-group">
                                <label>Contact Number *</label>
                                <input
                                    type="tel"
                                    name="contactNo"
                                    value={formData.contactNo}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="+91 XXXXX XXXXX"
                                    pattern="[0-9+\s-]+"
                                />
                            </div>

                            <div className="form-group">
                                <label>Address *</label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Enter your complete address"
                                    rows="3"
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label>Emergency Contact Number *</label>
                                <input
                                    type="tel"
                                    name="emergencyContact"
                                    value={formData.emergencyContact}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="+91 XXXXX XXXXX"
                                    pattern="[0-9+\s-]+"
                                />
                            </div>

                            <div className="form-group">
                                <label>Number of Members *</label>
                                <input
                                    type="number"
                                    name="numberOfMembers"
                                    value={formData.numberOfMembers}
                                    onChange={handleInputChange}
                                    min="1"
                                    max="10"
                                    required
                                />
                            </div>

                            <div className="registration-summary">
                                <h3>Registration Summary</h3>
                                <div className="summary-item">
                                    <span>📍 Location:</span>
                                    <span>{selectedCampaign.location}</span>
                                </div>
                                <div className="summary-item">
                                    <span>📅 Date:</span>
                                    <span>{selectedCampaign.date}</span>
                                </div>
                                <div className="summary-item">
                                    <span>👥 Members:</span>
                                    <span>{formData.numberOfMembers}</span>
                                </div>
                                <div className="summary-item">
                                    <span>💰 Price per person:</span>
                                    <span>₹{selectedCampaign.price}</span>
                                </div>
                                <div className="summary-item total">
                                    <span><strong>Total Amount:</strong></span>
                                    <span><strong>₹{calculateTotal()}</strong></span>
                                </div>
                            </div>

                            <div className="welcome-kit-section">
                                <h3>🎁 Welcome Kit Includes:</h3>
                                <ul className="welcome-kit-list">
                                    {selectedCampaign.welcomeKit.map((item, index) => (
                                        <li key={index}>✓ {item}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="form-actions">
                                <button type="button" className="cancel-btn" onClick={() => setSelectedCampaign(null)}>
                                    Cancel
                                </button>
                                <button type="submit" className="submit-btn">
                                    Submit Registration
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Campaigns;
