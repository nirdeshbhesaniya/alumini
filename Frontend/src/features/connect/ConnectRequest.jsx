import React, { useState } from 'react';

const ConnectRequest = ({ recipient, onSend, onCancel }) => {
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSend({
            recipientId: recipient.id,
            message: message
        });
        setMessage('');
    };

    return (
        <div className="connect-request">
            <div className="recipient-info">
                <h3>Send Connection Request</h3>
                <p>To: {recipient?.name}</p>
                <p>{recipient?.field} • Class of {recipient?.graduationYear}</p>
            </div>

            <form onSubmit={handleSubmit}>
                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Add a personal message (optional)"
                    rows="4"
                />

                <div className="form-actions">
                    <button type="button" onClick={onCancel}>Cancel</button>
                    <button type="submit">Send Request</button>
                </div>
            </form>
        </div>
    );
};

export default ConnectRequest;