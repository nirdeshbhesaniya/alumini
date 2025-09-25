import React, { useState } from 'react';

const DonationModal = ({ isOpen, onClose, onSubmit, campaign }) => {
    const [amount, setAmount] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ amount: parseFloat(amount), message, campaignId: campaign?.id });
        setAmount('');
        setMessage('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>Make a Donation</h2>
                <p>Supporting: {campaign?.title}</p>
                <form onSubmit={handleSubmit}>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Donation Amount ($)"
                        min="1"
                        required
                    />
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Optional message"
                    />
                    <div className="modal-actions">
                        <button type="button" onClick={onClose}>Cancel</button>
                        <button type="submit">Donate</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DonationModal;