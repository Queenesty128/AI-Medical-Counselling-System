import React from 'react';
import { useAuth } from '../utils/AuthContext';

const TopBar = ({ conversationTitle }) => {
  const { user } = useAuth();

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-4 md:px-6 md:py-5">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="md:hidden">
          <h1 className="text-lg font-semibold text-gray-900">
            {conversationTitle || 'New Conversation'}
          </h1>
        </div>
        <div className="hidden md:block">
          <h1 className="text-2xl font-bold text-gray-900">
            {conversationTitle || 'Medical Counselling'}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium text-gray-900">{user?.full_name}</p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
            {user?.full_name?.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
