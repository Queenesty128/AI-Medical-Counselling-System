import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

const ChatWindow = ({ messages, isLoading }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-8 space-y-4 max-w-4xl mx-auto w-full">
      {messages.length === 0 ? (
        <div className="h-full flex items-center justify-center flex-col gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
            <span className="text-3xl">💬</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Welcome to MediConsult</h2>
          <p className="text-gray-600 text-center max-w-md">
            I'm your AI medical counsellor. Share any health concerns and I'll provide supportive guidance.
          </p>
          <div className="mt-4 space-y-2 text-sm text-gray-600">
            <p>• Get general health information</p>
            <p>• Identify when to seek professional help</p>
            <p>• Receive empathetic support</p>
          </div>
        </div>
      ) : (
        <>
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              role={message.role}
              content={message.content}
              createdAt={message.created_at}
            />
          ))}
          {isLoading && (
            <div className="flex justify-start mb-4">
              <div className="message-bubble bg-white border border-gray-200 rounded-3xl rounded-tl-lg">
                <div className="flex gap-2 items-center">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: '0.1s' }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: '0.2s' }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">AI is typing...</p>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </>
      )}
    </div>
  );
};

export default ChatWindow;
