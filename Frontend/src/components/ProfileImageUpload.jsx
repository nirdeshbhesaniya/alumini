import React, { useState } from 'react';
import FileUpload from './FileUpload';

const ProfileImageUpload = ({ currentImage, onImageUpdate, userRole = "alumni" }) => {
  const [isUploading, setIsUploading] = useState(false);

  const roleColors = {
    admin: 'from-purple-500 to-pink-600',
    alumni: 'from-blue-500 to-indigo-600',
    student: 'from-green-500 to-emerald-600'
  };

  const handleFileSelect = async (file) => {
    if (!file) {
      onImageUpdate?.(null);
      return;
    }

    setIsUploading(true);

    try {
      // In a real app, you'd upload to a server here
      // For now, we'll just create a local URL
      const imageUrl = URL.createObjectURL(file);

      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      onImageUpdate?.(imageUrl);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${roleColors[userRole]} flex items-center justify-center`}>
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Profile Picture</h3>
          <p className="text-sm text-gray-500">Update your profile image</p>
        </div>
      </div>

      {/* Upload Component */}
      <div className="relative">
        <FileUpload
          onFileSelect={handleFileSelect}
          currentFile={currentImage}
          type="image"
          maxSize={5}
          variant="profile"
          className="w-full"
        />

        {/* Upload Progress Overlay */}
        {isUploading && (
          <div className="absolute inset-0 bg-white bg-opacity-90 rounded-xl flex items-center justify-center">
            <div className="flex flex-col items-center space-y-3">
              <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              <p className="text-sm font-medium text-gray-600">Uploading...</p>
            </div>
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
        <h4 className="text-sm font-semibold text-gray-800 mb-2">Tips for a great profile picture:</h4>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• Use a high-quality, recent photo</li>
          <li>• Make sure your face is clearly visible</li>
          <li>• Square aspect ratio works best</li>
          <li>• Keep the file size under 5MB</li>
        </ul>
      </div>
    </div>
  );
};

export default ProfileImageUpload;