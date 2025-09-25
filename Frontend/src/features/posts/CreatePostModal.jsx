import React, { useState } from 'react';

const CreatePostModal = ({ isOpen, onClose, onSubmit }) => {
    const [postContent, setPostContent] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(postContent);
        setPostContent('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>Create New Post</h2>
                <form onSubmit={handleSubmit}>
                    <textarea
                        value={postContent}
                        onChange={(e) => setPostContent(e.target.value)}
                        placeholder="What's on your mind?"
                    />
                    <div className="modal-actions">
                        <button type="button" onClick={onClose}>Cancel</button>
                        <button type="submit">Post</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreatePostModal;