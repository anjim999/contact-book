import React, { useState } from 'react';

const ContactForm = ({ onAddContact }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [errors, setErrors] = useState({});

    const validate = () => {
        let tempErrors = {};
        let isValid = true;
        if (!name.trim()) {
            tempErrors.name = "Name is required.";
            isValid = false;
        }
        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!email.trim() || !emailRegex.test(email)) {
            tempErrors.email = "Valid email is required.";
            isValid = false;
        }
        const phoneRegex = /^\d{10}$/;
        if (!phone.trim() || !phoneRegex.test(phone)) {
            tempErrors.phone = "Phone number must be 10 digits.";
            isValid = false;
        }
        setErrors(tempErrors);
        return isValid;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onAddContact({ name, email, phone });
            setName('');
            setEmail('');
            setPhone('');
            setErrors({});
        }
    };

    return (
        <form onSubmit={handleSubmit} className="contact-form">
            <h2>Add New Contact</h2>
            <div className="form-group">
                <label>Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={errors.name ? 'input-error' : ''}
                />
                {errors.name && <div className="error-message">{errors.name}</div>}
            </div>
            <div className="form-group">
                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={errors.email ? 'input-error' : ''}
                />
                {errors.email && <div className="error-message">{errors.email}</div>}
            </div>
            <div className="form-group">
                <label>Phone</label>
                <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={errors.phone ? 'input-error' : ''}
                />
                {errors.phone && <div className="error-message">{errors.phone}</div>}
            </div>
            <button type="submit" className="submit-btn">Add Contact</button>
        </form>
    );
};

export default ContactForm;