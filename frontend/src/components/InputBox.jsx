import React, { useState } from 'react';
import { Send } from 'lucide-react';

const InputBox = ({ onSendMessage, isLoading = false }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="sticky bottom-0 left-0 right-0 bg-gradient-to-t from-white to-transparent pt-4 px-4 pb-4"
    >
      <div className="flex gap-3 max-w-4xl mx-auto">
        <div className="flex-1 relative">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Tell me about your health concern..."
            disabled={isLoading}
            className="input-field rounded-full bg-white placeholder-gray-500 text-base transition-all duration-200"
          />
        </div>
        <button
          type="submit"
          disabled={!message.trim() || isLoading}
          className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 disabled:bg-gray-400 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center"
        >
          <Send size={20} />
        </button>
      </div>
      <p className="text-center text-xs text-gray-500 mt-3">
        ⚠️ This is not medical advice. Always consult a healthcare professional.
      </p>
    </form>
  );
};

export default InputBox;
