import React from 'react';

const MessageBubble = ({ role, content, createdAt }) => {
  const isUser = role === 'user';
  const formattedTime = new Date(createdAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      className={`flex ${
        isUser ? 'justify-end' : 'justify-start'
      } mb-4 animate-fade-in`}
    >
      <div
        className={`message-bubble ${
          isUser
            ? 'bg-blue-600 text-white rounded-3xl rounded-tr-lg'
            : 'bg-white text-gray-900 border border-gray-200 rounded-3xl rounded-tl-lg'
        }`}
      >
        <p className="whitespace-pre-wrap text-sm md:text-base leading-relaxed">
          {content}
        </p>
        <p
          className={`text-xs mt-2 ${
            isUser ? 'text-blue-100' : 'text-gray-500'
          }`}
        >
          {formattedTime}
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;
