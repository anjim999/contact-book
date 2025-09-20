import React, { useState, useEffect } from 'react';


const ContactEditPopup = ({ contact, onUpdateContact, onCancel }) => {
    const [name, setName] = useState(contact.name);
    const [email, setEmail] = useState(contact.email);
    const [phone, setPhone] = useState(contact.phone);

    useEffect(() => {
        setName(contact.name);
        setEmail(contact.email);
        setPhone(contact.phone);
    }, [contact]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdateContact(contact._id, { name, email, phone });
    };

    return (
        <div className="popup-overlay">
            <div className="popup-content">
                <h2>Edit Contact</h2>
                <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-group">
                        <label htmlFor="edit-name">Name</label>
                        <input
                            type="text"
                            id="edit-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="edit-email">Email</label>
                        <input
                            type="email"
                            id="edit-email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="edit-phone">Phone</label>
                        <input
                            type="tel"
                            id="edit-phone"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-actions edit-form-buttons">
                        <button type="submit" className="submit-btn">Update</button>
                        <button type="button" onClick={onCancel} className="cancel-btn">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ContactEditPopup;