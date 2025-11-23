import React from 'react';
import './Offers.css';

function Offers() {
  // Mock data for Swiggy-style offers
  const offers = [
    {
      id: 1,
      title: 'Flat 50% Off',
      description: 'On all orders above ₹199. Use code SWIGGY50',
      couponCode: 'SWIGGY50',
      image: 'https://via.placeholder.com/60/FF6F61/FFFFFF?text=50%OFF',
    },
    {
      id: 2,
      title: 'Buy 1 Get 1 Free',
      description: 'On selected pizzas. Use code PIZZA2',
      couponCode: 'PIZZA2',
      image: 'https://via.placeholder.com/60/FFD700/FFFFFF?text=BOGO',
    },
    {
      id: 3,
      title: 'Free Delivery',
      description: 'On all orders above ₹299. Use code FREESHIP',
      couponCode: 'FREESHIP',
      image: 'https://via.placeholder.com/60/32CD32/FFFFFF?text=FREE',
    },
    {
      id: 4,
      title: 'Extra 10% Off',
      description: 'On all orders with HDFC cards. Use code HDFC10',
      couponCode: 'HDFC10',
      image: 'https://via.placeholder.com/60/4169E1/FFFFFF?text=HDFC',
    },
    {
      id: 5,
      title: 'First Order Discount',
      description: 'Get ₹100 off on your first order. Use code WELCOME',
      couponCode: 'WELCOME',
      image: 'https://via.placeholder.com/60/FF69B4/FFFFFF?text=NEW',
    },
  ];

  return (
    <div className="offers-page">
      <h2 className="offers-title">Offers For You</h2>
      <div className="offers-list">
        {offers.map((offer) => (
          <div key={offer.id} className="offer-card">
            <div className="offer-header">
              <img src={offer.image} alt={offer.title} className="offer-image" />
              <div>
                <h3 className="offer-name">{offer.title}</h3>
                <p className="offer-description">{offer.description}</p>
              </div>
            </div>
            <div className="coupon-row">
              <span className="coupon-code">{offer.couponCode}</span>
              <button className="apply-btn">Apply</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Offers;
  