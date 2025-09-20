import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import ContactForm from './components/ContactForm.jsx';
import ContactList from './components/ContactList.jsx';
import Pagination from './components/Pagination.jsx';
import ContactEditPopup from './components/ContactEditPopup.jsx';
import './App.css';

function App() {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const [contacts, setContacts] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [editingContact, setEditingContact] = useState(null);
    const limit = 4;

    const fetchContacts = async (pageNumber) => {
        setIsLoading(true);
        setError('');
        try {
            const res = await axios.get(`${backendUrl}/api/contacts?page=${pageNumber}&limit=${limit}`);
            setContacts(res.data.contacts);
            setTotalPages(res.data.totalPages);
            setPage(res.data.currentPage);
        } catch (err) {
            setError('Failed to fetch contacts. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts(page);
    }, [page]);

    const handleAddContact = async (contact) => {
        try {
            await axios.post(`${backendUrl}/api/contacts`, contact);
            toast.success('Contact added successfully!');
            await fetchContacts(page);
        } catch (err) {
            toast.error(err.response?.data?.error || 'Failed to add contact.');
        }
    };

    const handleUpdateContact = async (id, updatedContact) => {
        try {
            await axios.put(`${backendUrl}/api/contacts/${id}`, updatedContact);
            setEditingContact(null);
            toast.success('Contact updated successfully!');
            await fetchContacts(page);
        } catch (err) {
            toast.error(err.response?.data?.error || 'Failed to update contact.');
        }
    };

    const handleDeleteContact = async (id) => {
        try {
            await axios.delete(`${backendUrl}/api/contacts/${id}`);
            toast.success('Contact deleted successfully!');
            await fetchContacts(page);
        } catch (err) {
            toast.error(err.response?.data?.error || 'Failed to delete contact.');
        }
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };

    return (
        <div className="App">
            <ToastContainer />
            <h1 className='contact-main-heaidng'>Contact Book App</h1>
            <ContactForm onAddContact={handleAddContact} />
            <hr />
            {error && <div className="alert-error">{error}</div>}
            {isLoading ? (
                <div className="loader">Loading...</div>
            ) : (
                <>
                    <ContactList 
                        contacts={contacts} 
                        onDeleteContact={handleDeleteContact} 
                        onEditContact={setEditingContact}
                    />
                    {totalPages > 1 && (
                        <Pagination
                            totalPages={totalPages}
                            currentPage={page}
                            onPageChange={handlePageChange}
                        />
                    )}
                </>
            )}
            {editingContact && (
                <ContactEditPopup
                    contact={editingContact}
                    onUpdateContact={handleUpdateContact}
                    onCancel={() => setEditingContact(null)}
                />
            )}
        </div>
    );
}

export default App;