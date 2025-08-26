import React, { useState } from 'react';
import './pro.css';

const UserPage = () => {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    adults: 1,
    children: 0,
    roomType: 'standard',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.checkIn) newErrors.checkIn = 'Check-in date is required';
    if (!formData.checkOut) newErrors.checkOut = 'Check-out date is required';
    if (formData.checkIn && formData.checkOut && new Date(formData.checkIn) >= new Date(formData.checkOut)) {
      newErrors.checkOut = 'Check-out date must be after check-in date';
    }
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone) newErrors.phone = 'Phone number is required';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validateForm();

    if (Object.keys(formErrors).length === 0) {
      console.log('Form submitted:', formData);
      setIsSubmitted(true);
      // Here you would typically send the data to your backend
    } else {
      setErrors(formErrors);
    }
  };

  const roomTypes = [
    { value: 'standard', label: 'Standard Room', price: '$129' },
    { value: 'deluxe', label: 'Deluxe Room', price: '$199' },
    { value: 'suite', label: 'Executive Suite', price: '$299' },
    { value: 'presidential', label: 'Presidential Suite', price: '$499' }
  ];

  if (isSubmitted) {
    return (
      <div className="booking-success" aria-live="polite">
        <div className="success-content">
          <div className="success-icon">✓</div>
          <h2>Booking Confirmed!</h2>
          <p>Thank you for your reservation. We've sent a confirmation email to {formData.email}</p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="btn-primary"
          >
            Book Another Stay
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="hotel-booking-container">

      <div className="booking-content" >
        <div style={{width:"50%" , }}>
          <div style={{ height:"500px",width:"100%",overflow:"hidden"}}>
            <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/fabaed3d-5814-4763-ae75-64c81e763543.png"
              alt="Luxury hotel room"
              className="hotel-image"
              height={"100px"}
              width={"100px"}
            />
          </div>
          <div className="image-side">
            {/* <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/fabaed3d-5814-4763-ae75-64c81e763543.png"
              alt="Luxury hotel room"
              className="hotel-image"
            /> */}
            <div className="image-overlay">
              <h2 className="hotel-name">Grand Luxury Hotel</h2>
              <p className="hotel-description">
                Experience unparalleled luxury with stunning city views, premium amenities,
                and exceptional service in the heart of the metropolis.
              </p>
            </div>
          </div>
        </div>

        <div className="form-side">
          <div className="form-header">
            <h1>Book Your Stay</h1>
            <p>Complete the form below to reserve your perfect getaway</p>
          </div>

          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="checkIn">Check-in Date</label>
                <input
                  type="date"
                  id="checkIn"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleChange}
                  className={errors.checkIn ? 'error' : ''}
                  aria-invalid={errors.checkIn ? 'true' : 'false'}
                />
                {errors.checkIn && <span className="error-text">{errors.checkIn}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="checkOut">Check-out Date</label>
                <input
                  type="date"
                  id="checkOut"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleChange}
                  className={errors.checkOut ? 'error' : ''}
                  aria-invalid={errors.checkOut ? 'true' : 'false'}
                />
                {errors.checkOut && <span className="error-text">{errors.checkOut}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="adults">Adults</label>
                <select
                  id="adults"
                  name="adults"
                  value={formData.adults}
                  onChange={handleChange}
                >
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="children">Children</label>
                <select
                  id="children"
                  name="children"
                  value={formData.children}
                  onChange={handleChange}
                >
                  {[0, 1, 2, 3, 4].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="roomType">Room Type</label>
              <select
                id="roomType"
                name="roomType"
                value={formData.roomType}
                onChange={handleChange}
              >
                {roomTypes.map(room => (
                  <option key={room.value} value={room.value}>
                    {room.label} - {room.price}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={errors.firstName ? 'error' : ''}
                  placeholder="Enter your first name"
                  aria-invalid={errors.firstName ? 'true' : 'false'}
                />
                {errors.firstName && <span className="error-text">{errors.firstName}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={errors.lastName ? 'error' : ''}
                  placeholder="Enter your last name"
                  aria-invalid={errors.lastName ? 'true' : 'false'}
                />
                {errors.lastName && <span className="error-text">{errors.lastName}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  placeholder="your.email@example.com"
                  aria-invalid={errors.email ? 'true' : 'false'}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'error' : ''}
                  placeholder="+1 (555) 123-4567"
                  aria-invalid={errors.phone ? 'true' : 'false'}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="specialRequests">Special Requests</label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows="3"
                placeholder="Any special requirements or preferences..."
              />
            </div>

            <button type="submit" className="btn-primary">
              Complete Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserPage;
