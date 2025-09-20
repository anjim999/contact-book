import React from 'react';

const ContactList = ({ contacts, onDeleteContact, onEditContact }) => {
    if (!contacts || !Array.isArray(contacts)) {
        return <p>No contacts to display.</p>;
    }
    
    return (
        <div className="contact-list-container">
            <h2 className='contact-list-main-heading'>Contact List</h2>
            <div className="contact-grid">
                {contacts.length > 0 ? (
                    contacts.map(contact => (
                        <div key={contact._id} className="contact-card">
                            <div className="contact-details">
                                <p><strong>Name:</strong> {contact.name}</p>
                                <p><strong>Email:</strong> <a>{contact.email}</a></p>
                                <p><strong>Phone:</strong> {contact.phone}</p>
                            </div>
                            <div className="contact-actions">
                                <button onClick={() => onEditContact(contact)} className="edit-btn">
                                    Edit
                                </button>
                                <button onClick={() => onDeleteContact(contact._id)} className="delete-btn">
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No contacts to display.</p>
                )}
            </div>
        </div>
    );
};

export default ContactList;