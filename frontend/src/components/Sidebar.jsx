import React, { useState } from 'react';
import { Plus, Menu, X, LogOut, Trash2 } from 'lucide-react';
import { useAuth } from '../utils/AuthContext';

const Sidebar = ({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  const handleNewChat = () => {
    onNewChat();
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-40 p-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed md:relative h-screen w-64 bg-gray-900 text-white flex flex-col transition-transform duration-300 z-30 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-700">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            MediConsult
          </h1>
          <p className="text-xs text-gray-400 mt-1">AI Medical Counsellor</p>
        </div>

        {/* New Chat Button */}
        <button
          onClick={handleNewChat}
          className="btn-primary m-4 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full py-2"
        >
          <Plus size={20} />
          <span>New Chat</span>
        </button>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto px-4 py-2">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">
            Conversations
          </p>
          {conversations.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-4">
              No conversations yet. Start a new chat!
            </p>
          ) : (
            <div className="space-y-2">
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  className={`group p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                    activeConversationId === conv.id
                      ? 'bg-blue-600 text-white'
                      : 'hover:bg-gray-800 text-gray-300'
                  }`}
                  onClick={() => {
                    onSelectConversation(conv.id);
                    setIsOpen(false);
                  }}
                >
                  <p className="text-sm font-medium truncate">
                    {conv.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(conv.updated_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-gray-700">
          {user && (
            <div className="mb-4">
              <p className="text-sm font-medium truncate">{user.full_name}</p>
              <p className="text-xs text-gray-400 truncate">{user.email}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all duration-200 text-sm font-medium"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed md:hidden inset-0 bg-black bg-opacity-50 z-20"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
