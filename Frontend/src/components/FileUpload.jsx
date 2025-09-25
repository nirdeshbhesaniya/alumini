import React, { useState, useRef } from 'react';

// Upload Icon SVG
const UploadIcon = () => (
  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
    <path
      d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Image Icon SVG
const ImageIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

// X Close Icon SVG
const XIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const FileUpload = ({
  onFileSelect,
  currentFile = null,
  type = "image",
  maxSize = 5, // MB
  className = "",
  variant = "default" // "default", "profile", "compact"
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [preview, setPreview] = useState(currentFile);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const allowedTypes = {
    image: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    document: ['application/pdf', '.doc', '.docx', '.txt'],
    any: null
  };

  const validateFile = (file) => {
    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      setError(`File size must be less than ${maxSize}MB`);
      return false;
    }

    // Check file type
    if (allowedTypes[type] && !allowedTypes[type].includes(file.type)) {
      setError(`Please select a valid ${type} file`);
      return false;
    }

    setError('');
    return true;
  };

  const handleFile = (file) => {
    if (!validateFile(file)) return;

    // Create preview for images
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }

    onFileSelect?.(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const removeFile = () => {
    setPreview(null);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onFileSelect?.(null);
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  // Profile variant (circular preview for profile pictures)
  if (variant === "profile") {
    return (
      <div className={`relative ${className}`}>
        <div className="flex items-center space-x-4">
          <div className="relative group">
            {preview ? (
              <img
                src={preview}
                alt="Profile preview"
                className="w-20 h-20 rounded-full object-cover border-4 border-gray-200 shadow-lg"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-gray-200 border-4 border-gray-300 flex items-center justify-center">
                <ImageIcon />
              </div>
            )}

            {/* Overlay on hover */}
            <div
              onClick={openFileDialog}
              className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>

          <div className="flex-1">
            <button
              type="button"
              onClick={openFileDialog}
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transform hover:-translate-y-0.5 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Change Photo
            </button>
            {preview && (
              <button
                type="button"
                onClick={removeFile}
                className="ml-2 px-4 py-2 bg-red-100 text-red-600 rounded-lg font-medium hover:bg-red-200 transition-colors duration-200"
              >
                Remove
              </button>
            )}
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
        />

        {error && (
          <p className="mt-2 text-sm text-red-600 bg-red-50 px-3 py-1 rounded-lg">
            {error}
          </p>
        )}
      </div>
    );
  }

  // Compact variant
  if (variant === "compact") {
    return (
      <div className={`${className}`}>
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={openFileDialog}
            className="flex items-center space-x-2 px-4 py-2 bg-white border-2 border-gray-300 border-dashed rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors duration-200 group"
          >
            <ImageIcon />
            <span className="text-sm font-medium text-gray-600 group-hover:text-blue-600">
              {preview ? 'Change Image' : 'Add Image'}
            </span>
          </button>

          {preview && (
            <div className="relative">
              <img
                src={preview}
                alt="Preview"
                className="w-12 h-12 rounded-lg object-cover border border-gray-200"
              />
              <button
                onClick={removeFile}
                className="absolute -top-1 -right-1 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow-lg transition-colors duration-200"
              >
                <XIcon />
              </button>
            </div>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
        />

        {error && (
          <p className="mt-1 text-xs text-red-600">{error}</p>
        )}
      </div>
    );
  }

  // Default variant (drag-and-drop area)
  return (
    <div className={`${className}`}>
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={openFileDialog}
        className={`
          relative border-2 border-dashed rounded-xl p-6 cursor-pointer transition-all duration-200 min-h-[200px] flex flex-col items-center justify-center
          ${isDragOver
            ? 'border-blue-400 bg-blue-50 scale-105'
            : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
          }
          ${error ? 'border-red-300 bg-red-50' : ''}
        `}
      >
        {preview ? (
          <div className="relative w-full">
            <img
              src={preview}
              alt="Preview"
              className="max-w-full max-h-48 mx-auto rounded-lg shadow-lg object-contain"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeFile();
              }}
              className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg transition-colors duration-200 transform hover:scale-110"
            >
              <XIcon />
            </button>
            <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
              Click to change
            </div>
          </div>
        ) : (
          <>
            <UploadIcon />
            <div className="text-center mt-4">
              <p className="text-lg font-semibold text-gray-700 mb-2">
                {isDragOver ? 'Drop file here' : 'Upload file'}
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Drag and drop your file here, or click to browse
              </p>
              <div className="flex flex-wrap justify-center gap-2 text-xs text-gray-400">
                <span>Max size: {maxSize}MB</span>
                {allowedTypes[type] && (
                  <span>• {allowedTypes[type].map(t => t.replace('image/', '').replace('application/', '')).join(', ')}</span>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept={allowedTypes[type]?.join(',') || '*'}
        onChange={handleFileInput}
        className="hidden"
      />

      {error && (
        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600 font-medium">{error}</p>
        </div>
      )}
    </div>
  );
};

export default FileUpload;