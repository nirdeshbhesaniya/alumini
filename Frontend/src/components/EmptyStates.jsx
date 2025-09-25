import React from 'react';
import {
  UsersIcon,
  CalendarIcon,
  DocumentTextIcon,
  HeartIcon,
  PhotoIcon,
  ChatBubbleLeftRightIcon,
  MagnifyingGlassIcon,
  ExclamationCircleIcon
} from '@heroicons/react/24/outline';

const EmptyState = ({
  icon: IconComponent = ExclamationCircleIcon,
  title,
  description,
  actionButton,
  className = ""
}) => (
  <div className={`flex flex-col items-center justify-center py-12 px-6 text-center ${className}`}>
    <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
      <IconComponent className="w-8 h-8 text-gray-400 dark:text-gray-500" />
    </div>
    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
      {title}
    </h3>
    <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md leading-relaxed">
      {description}
    </p>
    {actionButton && (
      <div className="mt-2">
        {actionButton}
      </div>
    )}
  </div>
);

export const NoAlumniFound = ({ onCreateNew }) => (
  <EmptyState
    icon={UsersIcon}
    title="No Alumni Found"
    description="There are no alumni members in your network yet. Start building connections by inviting alumni to join the platform."
    actionButton={onCreateNew && (
      <button
        onClick={onCreateNew}
        className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        <UsersIcon className="w-4 h-4 mr-2" />
        Invite Alumni
      </button>
    )}
  />
);

export const NoEventsFound = ({ onCreateNew }) => (
  <EmptyState
    icon={CalendarIcon}
    title="No Events Yet"
    description="No events have been created yet. Be the first to organize an event and bring the community together."
    actionButton={onCreateNew && (
      <button
        onClick={onCreateNew}
        className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
      >
        <CalendarIcon className="w-4 h-4 mr-2" />
        Create Event
      </button>
    )}
  />
);

export const NoPostsFound = ({ onCreateNew }) => (
  <EmptyState
    icon={DocumentTextIcon}
    title="No Posts Yet"
    description="The feed is empty. Share your thoughts, experiences, or updates to get the conversation started."
    actionButton={onCreateNew && (
      <button
        onClick={onCreateNew}
        className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        <DocumentTextIcon className="w-4 h-4 mr-2" />
        Create Post
      </button>
    )}
  />
);

export const NoDonationsFound = ({ onCreateNew }) => (
  <EmptyState
    icon={HeartIcon}
    title="No Donations Yet"
    description="No donations have been made yet. Your contribution can make a difference in supporting our institution's growth."
    actionButton={onCreateNew && (
      <button
        onClick={onCreateNew}
        className="inline-flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
      >
        <HeartIcon className="w-4 h-4 mr-2" />
        Make Donation
      </button>
    )}
  />
);

export const NoPhotosFound = ({ onUpload }) => (
  <EmptyState
    icon={PhotoIcon}
    title="No Photos Yet"
    description="No photos have been uploaded. Share memories from events, campus life, or achievements with the community."
    actionButton={onUpload && (
      <button
        onClick={onUpload}
        className="inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
      >
        <PhotoIcon className="w-4 h-4 mr-2" />
        Upload Photos
      </button>
    )}
  />
);

export const NoMessagesFound = ({ onStartChat }) => (
  <EmptyState
    icon={ChatBubbleLeftRightIcon}
    title="No Messages"
    description="Your inbox is empty. Start a conversation with fellow alumni to expand your network and share experiences."
    actionButton={onStartChat && (
      <button
        onClick={onStartChat}
        className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        <ChatBubbleLeftRightIcon className="w-4 h-4 mr-2" />
        Start Chat
      </button>
    )}
  />
);

export const NoSearchResults = ({ query, onClear }) => (
  <EmptyState
    icon={MagnifyingGlassIcon}
    title="No Results Found"
    description={`We couldn't find any results for "${query}". Try adjusting your search terms or filters.`}
    actionButton={onClear && (
      <button
        onClick={onClear}
        className="inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
      >
        Clear Search
      </button>
    )}
  />
);

export const ServerError = ({ onRetry }) => (
  <EmptyState
    icon={ExclamationCircleIcon}
    title="Something Went Wrong"
    description="We're having trouble loading this content right now. Please try again or contact support if the problem persists."
    actionButton={onRetry && (
      <button
        onClick={onRetry}
        className="inline-flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
      >
        Try Again
      </button>
    )}
  />
);

export const NoConnectionsFound = ({ onExplore }) => (
  <EmptyState
    icon={UsersIcon}
    title="No Connections Yet"
    description="You haven't connected with any alumni yet. Explore profiles and start building your professional network."
    actionButton={onExplore && (
      <button
        onClick={onExplore}
        className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        <UsersIcon className="w-4 h-4 mr-2" />
        Explore Alumni
      </button>
    )}
  />
);

export const NoNotificationsFound = () => (
  <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
    <div className="flex items-center justify-center w-12 h-12 mx-auto bg-gray-100 dark:bg-gray-800 rounded-full mb-3">
      <ExclamationCircleIcon className="w-6 h-6 text-gray-400 dark:text-gray-500" />
    </div>
    <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
      All caught up!
    </p>
    <p className="text-xs text-gray-500 dark:text-gray-400">
      No new notifications
    </p>
  </div>
);

export default EmptyState;