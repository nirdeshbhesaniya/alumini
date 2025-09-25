import React, { useState } from 'react';
import { ThemeProvider, ThemeToggle } from './ThemeProvider';
import { ToastProvider, useToast } from './ToastProvider';
import ConfirmationModal from './ConfirmationModal';
import FormModal from './FormModal';
import FileUpload from './FileUpload';
import ProfileImageUpload from './ProfileImageUpload';
import AlumniSearchFilter from './AlumniSearchFilter';
import EventSearchFilter from './EventSearchFilter';
import DashboardAnalytics from './DashboardAnalytics';
import { CardSkeleton, PostSkeleton, DashboardSkeleton } from './Skeletons';
import { NoAlumniFound, NoEventsFound, NoPostsFound } from './EmptyStates';

const FeatureShowcase = () => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showSkeletons, setShowSkeletons] = useState(false);
  const { success, error, warning, info } = useToast();

  const handleFileUpload = (files) => {
    success('Files uploaded successfully!', `Uploaded ${files.length} file(s)`);
  };

  const handleConfirm = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    setShowConfirmModal(false);
    success('Action completed!', 'Your request has been processed successfully.');
  };

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    setShowFormModal(false);
    success('Form submitted!', 'Your information has been saved.');
    console.log('Form data:', formData);
  };

  const handleSearch = (filters) => {
    info('Search initiated', `Applied ${Object.keys(filters).length} filters`);
    console.log('Search filters:', filters);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Feature Showcase
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Explore all the new components and features
            </p>
          </div>
          <ThemeToggle />
        </div>

        {/* Toast Demo Buttons */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Toast Notifications
          </h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => success('Success!', 'Operation completed successfully')}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              Success Toast
            </button>
            <button
              onClick={() => error('Error!', 'Something went wrong')}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              Error Toast
            </button>
            <button
              onClick={() => warning('Warning!', 'Please check your input')}
              className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors"
            >
              Warning Toast
            </button>
            <button
              onClick={() => info('Info', 'Here is some information')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Info Toast
            </button>
          </div>
        </div>

        {/* Modal Demo Buttons */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Modals & Forms
          </h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowConfirmModal(true)}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              Confirmation Modal
            </button>
            <button
              onClick={() => setShowFormModal(true)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
            >
              Form Modal
            </button>
          </div>
        </div>

        {/* File Upload Demo */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            File Upload Components
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                General File Upload
              </h3>
              <FileUpload
                onFilesSelected={handleFileUpload}
                maxFiles={5}
                acceptedTypes={['image/*', 'application/pdf']}
              />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                Profile Image Upload
              </h3>
              <ProfileImageUpload
                currentImage="/api/placeholder/100/100"
                onImageChange={handleFileUpload}
              />
            </div>
          </div>
        </div>

        {/* Search & Filter Demo */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Search & Filter Components
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                Alumni Search
              </h3>
              <AlumniSearchFilter onSearch={handleSearch} />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                Event Search
              </h3>
              <EventSearchFilter onSearch={handleSearch} />
            </div>
          </div>
        </div>

        {/* Analytics Demo */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Dashboard Analytics
          </h2>
          <DashboardAnalytics />
        </div>

        {/* Skeleton Demo */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Loading Skeletons
          </h2>
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => setShowSkeletons(!showSkeletons)}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
            >
              {showSkeletons ? 'Hide' : 'Show'} Skeletons
            </button>
          </div>

          {showSkeletons && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <CardSkeleton />
                <PostSkeleton />
              </div>
              <DashboardSkeleton />
            </div>
          )}
        </div>

        {/* Empty States Demo */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Empty State Components
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <NoAlumniFound onCreateNew={() => info('Create Alumni', 'Invite feature would open here')} />
            <NoEventsFound onCreateNew={() => info('Create Event', 'Event creation modal would open here')} />
            <NoPostsFound onCreateNew={() => info('Create Post', 'Post creation form would open here')} />
          </div>
        </div>

        {/* Modals */}
        <ConfirmationModal
          isOpen={showConfirmModal}
          onClose={() => setShowConfirmModal(false)}
          onConfirm={handleConfirm}
          title="Delete Item"
          message="Are you sure you want to delete this item? This action cannot be undone."
          confirmText="Delete"
          type="danger"
          loading={loading}
        />

        <FormModal
          isOpen={showFormModal}
          onClose={() => setShowFormModal(false)}
          onSubmit={handleFormSubmit}
          title="Create New Item"
          loading={loading}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description
              </label>
              <textarea
                name="description"
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter description"
              />
            </div>
          </div>
        </FormModal>
      </div>
    </div>
  );
};

const App = () => (
  <ThemeProvider>
    <ToastProvider>
      <FeatureShowcase />
    </ToastProvider>
  </ThemeProvider>
);

export default App;