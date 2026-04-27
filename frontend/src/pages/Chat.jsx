import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import InputBox from '../components/InputBox';
import TopBar from '../components/TopBar';
import { chatService } from '../utils/api';

const ChatApp = () => {
  const { conversationId } = useParams();
  const navigate = useNavigate();

  const [conversations, setConversations] = useState([]);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  // Load conversations on mount
  useEffect(() => {
    loadConversations();
  }, []);

  // Load specific conversation when conversationId changes
  useEffect(() => {
    if (conversationId) {
      loadConversation(conversationId);
    } else {
      setCurrentConversation(null);
      setMessages([]);
    }
  }, [conversationId]);

  const loadConversations = async () => {
    try {
      setIsFetching(true);
      const data = await chatService.getConversations();
      setConversations(data);
    } catch (error) {
      console.error('Error loading conversations:', error);
    } finally {
      setIsFetching(false);
    }
  };

  const loadConversation = async (id) => {
    try {
      setIsFetching(true);
      const data = await chatService.getConversation(id);
      setCurrentConversation(data);
      setMessages(data.messages);
    } catch (error) {
      console.error('Error loading conversation:', error);
      navigate('/chat');
    } finally {
      setIsFetching(false);
    }
  };

  const handleSendMessage = async (messageText) => {
    setIsLoading(true);
    try {
      const response = await chatService.sendMessage(
        currentConversation?.id || null,
        messageText
      );

      // Update current conversation
      setCurrentConversation(prev => ({
        ...prev,
        id: response.conversation_id,
        title: prev?.title || messageText.substring(0, 50),
      }));

      // Add messages to display
      setMessages(prev => [
        ...prev,
        response.user_message,
        response.ai_response,
      ]);

      // Update conversations list
      if (!conversationId || conversationId !== response.conversation_id) {
        navigate(`/chat/${response.conversation_id}`);
        await loadConversations();
      } else {
        await loadConversations();
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setCurrentConversation(null);
    setMessages([]);
    navigate('/chat');
  };

  const handleSelectConversation = (id) => {
    navigate(`/chat/${id}`);
  };

  const handleDeleteConversation = async (id) => {
    try {
      await chatService.deleteConversation(id);
      await loadConversations();
      if (conversationId === id) {
        navigate('/chat');
      }
    } catch (error) {
      console.error('Error deleting conversation:', error);
    }
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        conversations={conversations}
        activeConversationId={parseInt(conversationId) || null}
        onSelectConversation={handleSelectConversation}
        onNewChat={handleNewChat}
        onDeleteConversation={handleDeleteConversation}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <TopBar conversationTitle={currentConversation?.title} />

        {/* Chat Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <ChatWindow
            messages={messages}
            isLoading={isLoading}
          />

          {/* Input Box */}
          <InputBox onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default ChatApp;
